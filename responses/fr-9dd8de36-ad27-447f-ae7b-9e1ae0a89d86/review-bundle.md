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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000007

- inputSha256: `1ece5e331b90e5777111c6b4d95fe79141157484d721d902618bbe6c0fc687e2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-417b290c31b0b1ec98d3c608 (context), eu-clp-regulation-1272-2008/p-6cea57926a7940808d1a7a9e (cited), eu-clp-regulation-1272-2008/p-632c54df0ae16bd915835b4f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000007","kind":"definition","title":"CLP Annex VI: Ethanol (603-002-00-5)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6cea57926a7940808d1a7a9e","quote":"603-002-00-5 | ethanol; ethylalcohol | 200-578-6 | 64-17-5 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 603-002-00-5 for Ethanol and consider its archived classification column: Flam. Liq. 2. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f

- inputSha256: `516a3cfff2470cb0cc98c028b58dfc8dc7ac4b4cbb15f55f9b423a286c72bb06`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (context), eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (cited), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.1.7: the operating position must be designed and built to avoid any risk from exhaust gases or lack of oxygen","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"De bedienerspost moet zo zijn ontworpen en gebouwd dat ieder risico door uitlaatgassen en/of zuurstofgebrek wordt vermeden."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e1"]},"action":{"text":"Must design and build the operating position so that any risk due to exhaust gases and/or lack of oxygen is avoided.","evidenceIds":["e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e3"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Art. 51(2)) and applies in general from that date; some of its articles apply on other dates (Art. 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in conformity with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Art. 52(1)).","evidenceIds":["e7"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The third paragraph of point 1.1.7 is not extracted as a separate claim: where appropriate, the workstation must have an adequate cabin designed, built and/or equipped to meet the requirements of the point, with an exit that allows rapid evacuation and, where appropriate, an emergency exit in a different direction from the normal exit.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): created as the exhaust-gas and oxygen successor of lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008, which joined two requirements of point 1.1.7 with different triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008","evidenceIds":["e2"],"note":"Successor for the exhaust-gas and oxygen requirement of point 1.1.7."}]}
```

## lk-a83c907e-e25a-4b13-8c40-8df9b31c0007

- inputSha256: `1854553cae4c1c13e9f71c6b2c46e675f3088e5b908ea50cb6bff1ecedb95be5`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (cited), eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a83c907e-e25a-4b13-8c40-8df9b31c0007","kind":"obligation","title":"Daily driving rest window","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Complete a new daily rest within 24 hours of previous daily or weekly rest.","evidenceIds":["e1"]},"timing":[{"text":"Within 24 hours; separate multi-manning and passenger transport derogations require review.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003

- inputSha256: `94a29c2e5dea38d762801951d0991301d75c4b2dda4b0eed6f7f5a4b1a08c958`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (cited), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003","kind":"exception","title":"AETR scope for EU or AETR-party registered company vehicles on international journeys","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-f9c0a2e986dd59ee5e9ad13e","quote":"voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit."}],"actor":{"text":"Transport undertaking or driver operating a vehicle registered in the EU or an AETR contracting party","evidenceIds":["e4"]},"action":{"text":"Article 2(3)(a) of Regulation (EC) No 561/2006 sets out the general AETR whole-journey scope rule for international road transport partly outside the Article 2(2) area when the vehicle is registered in the EU or an AETR contracting party. This is not a complete determination of the applicable regime.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The route is an international road transport operation partly outside the EU, Switzerland and the EEA countries identified in Article 2(2).","evidenceIds":["e1","e2","e3"]},{"text":"The vehicle is registered in the EU or an AETR contracting party.","evidenceIds":["e4"]}],"limitations":["Read Articles 2 and 3 together and verify the current AETR contracting parties, relevant route, vehicle registration, operation and exemptions before assessing applicability. This record identifies the governing regime, not the substantive AETR driving or rest requirements.","Do not apply the general rule automatically to EU–UK goods journeys. Check the EU–UK Trade and Cooperation Agreement, Articles 462 and 465 and Annex 31 Part B, including its scope and derogations, and the UK Drivers’ Hours and Tachographs (Amendment and Modification) Regulations 2025, regulation 2, effective 21 April 2025. EU/UK-registered goods vehicles on journeys exclusively within the EU and UK may fall under that distinct regime. Passenger transport and third-country-registered goods vehicles require separate assessment. External context for review, not archived evidence for this proposition: https://eur-lex.europa.eu/eli/agree_internation/2021/689(1)/2025-01-04/eng ; https://www.legislation.gov.uk/uksi/2025/402/regulation/2/made","The distinct Article 2(3)(b) rule for vehicles registered in a non-AETR third country is outside the scope of this proposition; do not infer whole-journey application for those vehicles.","Version dates are absent in the archived EUR-Lex HTML extraction; they are not legal effective dates. Check the authentic act, later amendments and current treaty applicability. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Proposed research only. No formal independent review or executable compliance rule. Empty arrays do not assert absence of conditions or exceptions."],"priority":{"level":"P3","rationale":"Conditional international transport scope for construction or field-service companies operating vehicles outside the ordinary EU/EEA/Swiss area; not a routine domestic workforce obligation."},"authorityType":"LEGISLATION"}
```

## lk-d85d324a-cd81-47df-b44c-3cca93bb528b

- inputSha256: `b949bc9b83619088fbf33b7255f4597c6abc1464d719d31011baad409eb1cf7a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d85d324a-cd81-47df-b44c-3cca93bb528b","kind":"deadline","title":"CPR Article 94: staged repeal of Regulation 305/2011","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."}],"actor":{"text":"Regulatory applicability assessor","evidenceIds":["e1"]},"action":{"text":"Distinguish general repeal from the retained enumerated provisions and annexes; apply Article 95 transition before determining product obligations.","evidenceIds":["e1"]},"timing":[{"text":"General repeal 8 January 2026; listed exceptions repealed 8 January 2040.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb06

- inputSha256: `bd58d544146c0d9085e1cb224605adeb3d36c84d007cecede4f005f3ff2f755f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a78d7d52d8f27c3080a090d7 (context), eu-reach-regulation-1907-2006/p-f1967d9ff5385049f5cbd53a (cited), eu-reach-regulation-1907-2006/p-32d749ff62005a73ad427020 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb06","kind":"reference","title":"REACH Annex XVII substance identity: Heavy paraffinic unrefined or mildly refined base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"Destillaten (aardolie), zware paraffinehoudende; niet of licht geraffineerde basisolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"649-051-00-6"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"265-052-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"64741-51-1"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-051-00-6, EC 265-052-0, CAS 64741-51-1.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-417b290c31b0b1ec98d3c608 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

```text
602-083-00-4 | difenylether, pentabroomderivaat; pentabroomdifenylether | 251-084-2 | 32534-81-9 | STOT RE 2 * Lact. Aquatic Acute 1 Aquatic Chronic 1 | H373 ** H362 H400 H410 | GHS08 GHS09 Wng | H373 ** H362 H410
602-084-00-X | 1,1-dichloor-1-fluorethaan | 404-080-1 | 1717-00-6 | Aquatic Chronic 3 Ozone 1 | H412 H420 | GHS07 Wng | H412 H420
602-085-00-5 | 2-broompropaan | 200-855-1 | 75-26-3 | Flam. Liq. 2 Repr. 1a STOT RE 2 * | H225 H360F *** H373 ** | GHS02 GHS08 Dgr | H225 H360F *** H373 ** | EUH066
602-086-00-0 | trifluorjoodmethaan; trifluormethyljodide | 219-014-5 | 2314-97-8 | Muta. 2 | H341 | GHS08 Wng | H341
602-087-00-6 | 1,2,4-trichloorbenzeen | 204-428-0 | 120-82-1 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H315 H400 H410 | GHS07 GHS09 Wng | H302 H315 H410
602-088-00-1 | 2,3-dibroompropaan-1-ol; 2,3-dibroom-1-propanol | 202-480-9 | 96-13-9 | Carc. 1B Repr. 2 Acute Tox. 3 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 3 | H350 H361f *** H311 H332 H302 H412 | GHS08 GHS07 Dgr | H350 H361f *** H311 H332 H302 H412
602-089-00-7 | 4-broom-2-chloorfluorbenzeen | 405-580-2 | 60811-21-4 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H315 H400 H410 | GHS07 GHS09 Wng | H302 H315 H410
602-090-00-2 | 1-allyl-3-chloor-4-fluorbenzeen | 406-630-6 | 121626-73-1 | Skin Irrit. 2 Aquatic Chronic 2 | H315 H411 | GHS07 GHS09 Wng | H315 H411
602-091-00-8 | 1,3-dichloor-4-fluorbenzeen | 406-160-1 | 1435-48-9 | Acute Tox. 4 * STOT RE 2 * Skin Irrit. 2 | H302 H373 ** H315 H411 | GHS08 GHS07 Wng | H302 H373 ** H315 H411
602-092-00-3 | 1-broom-3,4,5-trifluorbenzeen | 418-480-9 | 138526-69-9 | Flam. Liq. 3 Carc. 2 Skin Irrit. 2 Eye Dam. 1 Aquatic Chronic 2 | H226 H351 H315 H318 H411 | GHS02 GHS08 GHS05 GHS09 Dgr | H226 H351 H315 H318 H411
602-093-00-9 | α, α,α,4-tetrachloortolueen; p-chloorbenzotrichloride | 226-009-1 | 5216-25-1 | Carc. 1B Repr. 2 STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 | H350 H361f *** H372 ** H312 H302 H335 H315 | GHS08 GHS07 Dgr | H350 H361f *** H372 ** H312 H302 H335 H315
602-094-00-4 | difenylether, octabroomderivaat | 251-087-9 | 32536-52-0 | Repr. 1B | H360Df | GHS08 Dgr | H360Df
602-095-00-X | alkanen, C14-17, chloor; chloorparaffines, C14-17 | 287-477-0 | 85535-85-9 | Lact. Aquatic Acute 1 Aquatic Chronic 1 | H362 H400 H410 | GHS09 Wng | H362 H410 | EUH066
602-096-00-5 | malachietgroen, hydrochloride [1]; malachietgroen, oxalaat [2] | 209-322-8 [1] 219-441-7 [2] | 569-64-2 [1] 2437-29-8 [2] | Repr. 2 Acute Tox. 4 * Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H361d *** H302 H318 H400 H410 | GHS08 GHS05 GHS07 GHS09 Dgr | H361d *** H302 H318 H410
602-097-00-0 | 1-broom-9-(4,4,5,5,5-pentafluorpentylthio)nonaan | 422-850-5 | 148757-89-5 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
602-098-00-6 | 2-(3-broomfenoxy)tetrahydro-2H-pyran | 429-030-6 | 57999-49-2 | Skin Sens. 1 Aquatic Chronic 2 | H317 H411 | GHS07 GHS09 Wng | H317 H411
602-099-00-1 | 3-(4-fluorfenyl)-2-methylpropionylchloride | 426-370-7 | — | Skin Corr. 1A Acute Tox. 4 * Aquatic Chronic 3 | H314 H302 H412 | GHS05 GHS07 Dgr | H314 H302 H412 | EUH014 EUH029
602-100-00-5 | reactiemassa van: (R,R)-1,1,1,2,2,3,4,5,5,5-decafluorpentaan; (S,S)-1,1,1,2,2,3,4,5,5,5-decafluorpentaan | 420-640-8 | — | Aquatic Chronic 3 | H412 | — | H412
602-101-00-0 | 2-chloor-4-fluor-5-nitrofenyl(isobutyl)carbonaat | 427-020-6 | 141772-37-4 | STOT RE 2 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H373** H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H373** H317 H410
602-102-00-6 | 1,1,1,3,3-pentafluorbutaan | 430-250-1 | 406-58-6 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225
```

### eu-clp-regulation-1272-2008 p-6cea57926a7940808d1a7a9e (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

```text
602-103-00-1 | 1-(chloorfenylmethyl)-2-methylbenzeen | 431-450-1 | 41870-52-4 | Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H315 H400 H410 | GHS07 GHS09 Wng | H315 H410
602-104-00-7 | 1,1,2,2,3,3,4-heptafluorcyclopentaan | 430-710-1 | 15290-77-4 | Aquatic Chronic 3 | H412 | — | H412
602-105-00-2 | natrium-1,1,2,2,3,3,4,4,4-nonafluor-1-butaansulfinaat | 422-100-7 | 102061-82-5 | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
602-106-00-8 | 2-broom-4,6-difluoraniline | 429-430-0 | 444-14-4 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
602-107-00-3 | 3,3,4,4-tetrafluor-4-joodbut-1-een | 439-500-2 | 33831-83-3 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Chronic 2 | H302 H315 H411 | GHS07 GHS09 Wng | H302 H315 H411
602-108-00-9 | (2,3,5,6-tetrafluorfenyl)methanol | 443-840-7 | 4084-38-2 | Acute Tox. 4 * Eye Irrit. 2 Skin Sens. 1 | H302 H319 H317 | GHS07 Wng | H302 H319 H317
602-109-00-4 | hexabroomcyclododecaan [1] 1,2,5,6,9,10-hexabroomcyclododecaan [2] | 247-148-4 [1] 221-695-9[2] | 25637-99-4[1] 3194-55-6[2] | Repr. 2 Lact. | H361 H362 | GHS08 Wng | H361 H362
▼M29
602-110-00-X | tetrafluorethyleen | 204-126-9 | 116-14-3 | Carc. 1B | H350 | GHS08 Dgr | H350
▼M16
603-001-00-X | methanol | 200-659-6 | 67-56-1 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT SE 1 | H225 H331 H311 H301 H370 ** | GHS02 GHS06 GHS08 Dgr | H225 H331 H311 H301 H370 ** | | * STOT SE 1; H370: C≥10 % STOT SE 2; H371: 3 % ≤ C<10 %
603-002-00-5 | ethanol; ethylalcohol | 200-578-6 | 64-17-5 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225
603-003-00-0 | propaan-1-ol; n-propanol | 200-746-9 | 71-23-8 | Flam. Liq. 2 Eye Dam. 1 STOT SE 3 | H225 H318 H336 | GHS02 GHS05 GHS07 Dgr | H225 H318 H336
603-004-00-6 | butaan-1-ol; n-butanol | 200-751-6 | 71-36-3 | Flam. Liq. 3 Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 STOT SE 3 | H226 H302 H335 H315 H318 H336 | GHS02 GHS05 GHS07 Dgr | H226 H302 H335 H315 H318 H336
603-005-00-1 | 2-methylpropaan-2-ol; tert-butylalcohol | 200-889-7 | 75-65-0 | Flam. Liq. 2 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 | H225 H332 H319 H335 | GHS02 GHS07 Dgr | H225 H332 H319 H335
603-006-00-7 | pentanolisomeren, tenzij elders in deze bijlage vermeld | 250-378-8 | | Flam. Liq. 3 Acute Tox. 4 * STOT SE 3 | H226 H332 H335 | GHS02 GHS07 Wng | H226 H332 H335 | EUH066 | | C
603-007-00-2 | 2-methylbutaan-2-ol; tert-pentanol | 200-908-9 | 75-85-4 | Flam. Liq. 2 Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 | H225 H332 H335 H315 | GHS02 GHS07 Dgr | H225 H332 H335 H315
603-008-00-8 | 4-methylpentaan-2-ol; methylisobutylcarbinol | 203-551-7 | 108-11-2 | Flam. Liq. 3 STOT SE 3 | H226 H335 | GHS02 GHS07 Wng | H226 H335 | | STOT SE 3; H335: C ≥ 25 %
603-009-00-3 | cyclohexanol | 203-630-6 | 108-93-0 | Acute Tox. 4 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 | H332 H302 H335 H315 | GHS07 Wng | H332 H302 H335 H315
603-010-00-9 | 2-methylcyclohexanol, mengsel van isomeren; [1] cis-2-methylcyclohexanol; [2] trans-2-methylcyclohexanol [3] | 209-512-0 [1] 231-187-9 [2] 231-186-3 [3] | 583-59-5 [1] 7443-70-1 [2] 7443-52-9 [3] | Acute Tox. 4 * | H332 | GHS07 Wng | H332 | | | C
```

### eu-clp-regulation-1272-2008 p-632c54df0ae16bd915835b4f (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

```text
603-011-00-4 | 2-methoxyethanol; ethyleenglycolmonomethylether | 203-713-7 | 109-86-4 | Flam. Liq. 3 Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H226 H360FD H332 H312 H302 | GHS02 GHS08 GHS07 Dgr | H226 H360FD H332 H312 H302
603-012-00-X | 2-ethoxyethanol; ethyleenglycolmonoëthylether | 203-804-1 | 110-80-5 | Flam. Liq. 3 Repr. 1B Acute Tox. 3 Acute Tox. 4 | H226 H360FD H331 H302 | GHS02 GHS08 GHS06 Dgr | H226 H360FD H331 H302
603-013-00-5 | 2-isopropoxyethanol; ethyleenglycolmonoïsopropylether | 203-685-6 | 109-59-1 | Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 | H332 H312 H319 | GHS07 Wng | H332 H312 H319
▼M31
603-014-00-0 | 2-butoxyethanol; ethyleenglycolmonobutylether | 203-905-0 | 111-76-2 | Acute Tox. 3 Acute Tox. 4 Skin Irrit. 2 Eye Irrit. 2 | H331 H302 H315 H319 | GHS06 Dgr | H331 H302 H315 H319 | | inademing: ATE = 3 mg/l (dampen) oraal: ATE = 1 200 mg/kg lg
▼M16
603-015-00-6 | allylalcohol | 203-470-7 | 107-18-6 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H225 H331 H311 H301 H319 H335 H315 H400 | GHS02 GHS06 GHS09 Dgr | H225 H331 H311 H301 H319 H335 H315 H400
603-016-00-1 | 4-hydroxy-4-methylpentaan-2-on; diacetonalcohol | 204-626-7 | 123-42-2 | Eye Irrit. 2 | H319 | GHS07 Wng | H319 | | Eye Irrit. 2; H319: C≥ 10 %
603-018-00-2 | furfurylalcohol | 202-626-1 | 98-00-0 | Carc. 2 Acute Tox. 3 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 STOT SE 3 | H351 H331 H312 H302 H373** H319 H335 | GHS06 GHS08 Dgr | H351 H331 H312 H302 H373** H319 H335
603-019-00-8 | dimethylether | 204-065-8 | 115-10-6 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
603-020-00-3 | ethylmethylether | — | 540-67-0 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
603-021-00-9 | methylvinylether | 203-475-4 | 107-25-5 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | D U
603-022-00-4 | diëthylether; ether | 200-467-2 | 60-29-7 | Flam. Liq. 1 Acute Tox. 4 * STOT SE 3 | H224 H302 H336 | GHS02 GHS07 Dgr | H224 H302 H336 | EUH019 EUH066
▼M22
603-023-00-X | ethyleenoxide; oxiraan | 200-849-9 | 75-21-8 | Flam. Gas 1 Press. Gas Carc. 1B Muta. 1B Repr. 1B Acute Tox. 3 Acute Tox. 3 STOT SE 3 STOT SE 3 STOT RE 1 Skin Corr. 1 Eye Dam. 1 | H220 H350 H340 H360Fd H331 H301 H335 H336 H372 (zenuwstelsel) H314 H318 | GHS02 GHS08 GHS06 GHS05 Dgr | H220 H350 H340 H360Fd H331 H301 H335 H336 H372 (zenuwstelsel) H314 | | inademing: ATE = 700ppm (gassen) oraal: ATE = 100 mg/kg lichaamsgewicht | U
▼M29
603-024-00-5 | 1,4-dioxaan | 204-661-8 | 123-91-1 | Flam. Liq. 2 Carc. 1B STOT SE 3 Eye Irrit. 2 | H225 H350 H335 H319 | GHS02 GHS08 GHS07 Dgr | H225 H350 H335 H319 | EUH019 EUH066 | | D
▼M16
603-025-00-0 | tetrahydrofuran | 203-726-8 | 109-99-9 | Flam. Liq. 2 Carc. 2 Eye Irrit. 2 STOT SE 3 | H225 H351 H319 H335 | GHS02 GHS07 GHS08 Dgr | H225 H351 H319 H335 | EUH019 | STOT SE 3; H335: C≥25 % Eye Irrit.2; H319: C ≥ 25 %
603-026-00-6 | 1-chloor-2,3-epoxypropaan; epichloorhydrine | 203-439-8 | 106-89-8 | Flam. Liq. 3 Carc. 1B Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 | H226 H350 H331 H311 H301 H314 H317 | GHS02 GHS06 GHS08 GHS05 Dgr | H226 H350 H331 H311 H301 H314 H317 | | *
```

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-aaf5961641093c7dc6fe1966 (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
—
zodanig zijn ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
—
een vorm hebben die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer de machine of een van de samenstellende delen daarvan met de hand wordt verplaatst, moeten deze:
—
hetzij gemakkelijk verplaatsbaar zijn,
—
hetzij uitgerust om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd tot het minimum beperkt blijven, met inachtneming van ergonomische beginselen zoals:
—
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners,
—
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen,
—
het vermijden dat de machine het werktempo bepaalt,
—
het vermijden dat langdurige concentratie is vereist,
```

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (cited by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
—
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners.
1.1.7. Bedienerspost
De bedienerspost moet zo zijn ontworpen en gebouwd dat ieder risico door uitlaatgassen en/of zuurstofgebrek wordt vermeden.
Indien de machine bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico's voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval, moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd en/of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
1.1.8. Zitplaats
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine uitmaakt, moet op de machine een zitplaats zijn aangebracht.
De zitplaats voor de bediener moet hem de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een stroeve bekleding.
1.2. BESTURINGSSYSTEMEN
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan. Meer bepaald moeten zij zodanig ontworpen en gebouwd zijn dat:
—
zij bestand zijn tegen de normale bedrijfsbelasting en tegen invloeden van buitenaf,
—
een storing in de apparatuur of de programmatuur van het besturingssysteem niet tot een gevaarlijke situatie leidt,
—
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden,
```

### eu-machinery-directive-2006-42 p-9b34c4e51d6670b2128d3835 (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
—
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden.
Bijzondere aandacht moet worden besteed aan de volgende punten:
—
de machine mag zich niet onverwacht in werking stellen,
—
de parameters van de machine mogen niet op een ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties kan leiden,
—
het stopzetten van de machine mag niet worden verhinderd indien de opdracht tot stopzetten reeds is gegeven,
—
geen enkel bewegend deel van de machine of geen enkel door de machine vastgehouden stuk mag vallen of worden uitgeworpen,
—
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd,
—
de beschermingsinrichtingen moeten volkomen functioneel blijven dan wel een opdracht tot stopzetten geven,
—
de veiligheidsgerelateerde elementen van het besturingssysteem moeten op een coherente wijze gelden voor een samenstel van machines en/of niet voltooide machines.
Bij draadloze bediening wordt de machine automatisch stopgezet wanneer er geen correcte besturingssignalen worden ontvangen; dit is ook het geval wanneer de communicatie is weggevallen.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
```

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
Artikel 29
Adressaten
Deze richtlijn is gericht tot de lidstaten.
BIJLAGE I
Essentiële veiligheids- en gezondheidseisen betreffende het ontwerp en de bouw van machines
ALGEMENE BEGINSELEN
1. De fabrikant van een machine of diens gemachtigde garandeert dat een risicobeoordeling wordt uitgevoerd om na te gaan welke veiligheids- en gezondheidseisen op die machine van toepassing zijn; bij ontwerp en bouw van de machine moet vervolgens rekening worden gehouden met de resultaten van deze risicobeoordeling.
Via het herhalen van bovenbedoelde risicobeoordeling en -beperking dient de fabrikant of diens gemachtigde:
—
de grenzen van de machines te bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan,
—
na te gaan welke gevaren door de machines kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn,
—
de risico's in te schatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat deze zich voordoet,
—
de risico's te beoordelen teneinde, overeenkomstig de doelstelling van deze richtlijn, te bepalen of risicoreductie vereist is,
—
de gevaren weg te nemen of de aan deze gevaren verbonden risico's te verminderen door de toepassing van beschermende maatregelen in de in punt 1.1.2, onder b) vastgestelde volgorde.
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd.
```

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
▼M2
4. Deze bijlage bestaat uit verschillende delen. Het eerste deel heeft een algemene werkingssfeer en is van toepassing op alle soorten machines. In de andere delen wordt verwezen naar bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan. Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4.
▼B
1. ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN
1.1. ALGEMEEN
1.1.1. Definities
In deze bijlage wordt verstaan onder:
a)
„gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
„gevarenzone”: zone in en/of rondom een machine waar een persoon blootstaat aan gevaar voor zijn veiligheid of gezondheid;
c)
„blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
„bediener”: persoon die een machine installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
„risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel of aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
„afscherming”: een machineonderdeel dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-driving-times-regulation-561-2006 p-6bbf35cc84010e87882d6657 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Artikel 7
Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt.
Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan.
▼M4
Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea.
▼M3
Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is.
▼B
```

### eu-driving-times-regulation-561-2006 p-049ebe81938ca8b78a3398aa (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Artikel 8
1.
Een bestuurder moet dagelijkse en wekelijkse rusttijden nemen.
2.
Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben.
Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen doch niet meer dan elf uur bedraagt, wordt deze dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt.
▼M4
2 bis.
Mits de verkeersveiligheid en de arbeidsomstandigheden van de bestuurder niet in gevaar worden gebracht, mag een bestuurder die eenmalig ongeregeld personenvervoer met een duur van ten minste zes opeenvolgende perioden van 24 uur verricht, afwijken van lid 2, eerste alinea, door de dagelijkse rusttijd één keer te nemen binnen maximaal 25 uur na het einde van de vorige dagelijkse of wekelijkse rusttijd, op voorwaarde dat de totale bij elkaar opgetelde rijtijd voor die dag niet meer dan 7 uur bedraagt. Onder dezelfde voorwaarden mag die afwijking twee keer worden gebruikt voor eenmalig ongeregeld personenvervoer met een duur van ten minste acht opeenvolgende perioden van 24 uur. Het gebruik van die afwijking laat de maximale arbeidstijd uit hoofde van het toepasselijke recht onverlet.
▼B
3.
Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd.
4.
Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben.
5.
In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste 9 uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd.
▼M3
6.
Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:
a)
```

### eu-driving-times-regulation-561-2006 p-4455dd00a60f7c85e5ad38fe (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
twee normale wekelijkse rusttijden, of
b)
één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.
Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd.
In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn.
Voor de toepassing van dit lid wordt een bestuurder geacht internationaal vervoer te verrichten indien de bestuurder de twee opeenvolgende verkorte wekelijkse rusttijden begint buiten de lidstaat van de vestiging van de werkgever en buiten het land van de woonplaats van de bestuurder.
▼M1
6 bis.
►M4 In afwijking van lid 6 mag een bestuurder die eenmalig ongeregeld personenvervoer verricht, de wekelijkse rusttijd voor maximaal twaalf opeenvolgende perioden van 24 uur na een vorige normale wekelijkse rusttijd uitstellen, mits: ◄
▼M4 —————
▼M1
b)
de bestuurder na gebruikmaking van de afwijking:
i)
hetzij twee normale wekelijkse rusttijden neemt,
ii)
hetzij één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur. De verkorting moet evenwel worden gecompenseerd door een equivalente ononderbroken periode van rust die voor het einde van de derde week na het einde van de afwijkende periode moet worden genomen;
c)
na 1 januari 2014 het betreffende voertuig is uitgerust met controleapparatuur die voldoet aan de eisen die worden genoemd in bijlage I B bij Verordening (EEG) nr. 3821/85, en
d)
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

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-d85d324a-cd81-47df-b44c-3cca93bb528b)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-d85d324a-cd81-47df-b44c-3cca93bb528b)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (context by lk-d85d324a-cd81-47df-b44c-3cca93bb528b)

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

### eu-reach-regulation-1907-2006 p-a78d7d52d8f27c3080a090d7 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

```text
648-082-00-2
266-024-0
65996-89-6
Teer, kool, lage temperatuur; petroleum
(Het condensatieproduct dat wordt verkregen door afkoeling tot ongeveer de omgevingstemperatuur van het gas dat vrijkomt bij de destructieve destillatie van kool bij lage temperatuur (lager dan 700 °C). Een zwarte viskeuze vloeistof met een grotere dichtheid dan water. Voornamelijk samengesteld uit aromatische koolwaterstoffen met gecondenseerde ringen, fenolhoudende verbindingen en aromatische stikstofbasen en hun alkylderivaten.)
648-083-00-8
266-025-6
65996-90-9
Teer, bruinkool
(Een olie die is gedestilleerd uit bruinkoolteer. Voornamelijk samengesteld uit alifatische, naftenische en één- tot drierings aromatische koolwaterstoffen, de alkylderivaten daarvan, heteroaromaten en één- en tweeringsfenolen, met een kooktraject van ongeveer 150 °C tot 360 °C.)
648-145-00-4
309-885-0
101316-83-0
Teer, bruinkool, lage temperatuur
(Een teer die wordt verkregen uit de carbonisatie bij lage temperatuur en vergassing bij lage temperatuur van bruinkool. Voornamelijk samengesteld uit alifatische, naftenische en cyclische aromatische koolwaterstoffen, heteroaromatische koolwaterstoffen en cyclische fenolen.)
648-146-00-X
309-886-6
101316-84-1
Destillaten (aardolie), lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van minder dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen die normaal aanwezig zijn in dit destillatietraject van ruwe olie.)
```

### eu-reach-regulation-1907-2006 p-f1967d9ff5385049f5cbd53a (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

```text
649-050-00-0
265-051-5
64741-50-0
Destillaten (aardolie), zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
649-051-00-6
265-052-0
64741-51-1
Destillaten (aardolie), lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die minder is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-052-00-1
265-053-6
64741-52-2
Destillaten (aardolie), zware nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-053-00-7
265-054-1
64741-53-3
Destillaten (aardolie), met zuur behandelde zware nafteenhoudende fractie; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
```

### eu-reach-regulation-1907-2006 p-32d749ff62005a73ad427020 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

```text
649-054-00-2
265-117-3
64742-18-3
Destillaten (aardolie), zuurbehandelde lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-055-00-8
265-118-9
64742-19-4
Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)
649-056-00-3
265-119-4
64742-20-7
Destillaten (aardolie), zuurbehandelde lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-057-00-9
265-121-5
64742-21-8
Destillaten (aardolie), chemisch geneutraliseerde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
```

