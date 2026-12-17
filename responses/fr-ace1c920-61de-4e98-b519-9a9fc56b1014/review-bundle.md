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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 }
]
```

## lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa

- inputSha256: `b3a175d0fb1904799df209e62c82efd59be34ac4b46dfc21e4391cad756ba5dc`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-11d6848d4380a24be99c45ca (context), eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (cited), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa","kind":"obligation","title":"REACH Annex XVII Appendix 7: asbestos label placement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"op elk van de geleverde eenheden, ongeacht de afmetingen;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen."}],"actor":{"text":"Suppliers of asbestos-containing articles within the permitted labelling scope.","evidenceIds":["e1","e2"]},"action":{"text":"Place the prescribed label on each supplied unit regardless of dimensions.","evidenceIds":["e1"]},"exceptions":[{"text":"Where an article has asbestos-based parts, labelling those parts suffices; point 2(b) permits omission where small dimensions or unsuitable packaging make placement impossible.","evidenceIds":["e2"]}],"limitations":["Appendix 7 point 2; read with entry 6 point 3 and Appendix 7 packaging provisions. Labelling is not permission to market or reuse asbestos.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-1ce64050-4549-41b8-ab9d-f2d53becddfa

- inputSha256: `49ff0833d79eed7f22fad5e16897a57c815225cf7a867aa016b6a15ad7a400aa`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ddff64ab5f22c70599bf65e7 (context), eu-reach-regulation-1907-2006/p-bbb7751d24c7f26433b509bf (cited), eu-reach-regulation-1907-2006/p-5893554e8767b045ca3c0937 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1ce64050-4549-41b8-ab9d-f2d53becddfa","kind":"prohibition","title":"REACH Annex XVII entry 50: PAHs in public-supply skin-contact articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-bbb7751d24c7f26433b509bf","quote":"Voorwerpen mogen niet voor levering aan het grote publiek in de handel worden gebracht wanneer rubber of kunststof onderdelen ervan die bij normale of redelijkerwijs te verwachten gebruiksomstandigheden direct, langdurig of herhaald kortdurend in contact komen met de menselijke huid of de mondholte meer dan 1 mg/kg (0,0001 gewichtsprocenten van dat onderdeel) van een of meer van de in de lijst opgenomen pak’s bevatten."}],"actor":{"text":"Supplier of covered rubber or plastic-containing articles for general-public supply.","evidenceIds":["e1"]},"action":{"text":"Apply the listed PAH restriction to relevant skin or oral-contact rubber or plastic components.","evidenceIds":["e1"]},"conditions":[{"text":"Direct prolonged or repeated short-term skin or oral contact during normal or reasonably foreseeable use.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 1 mg/kg of any listed PAH in the relevant component.","evidenceIds":["e1"]}],"limitations":["Entry 50 point 5. Separate toy/playground equipment and childcare article rule in point 6 and legacy exception in point 7; not a blanket limit for all rubber materials or all professional supplies.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-237142db-d480-48c8-8ba5-a1248fa213be

- inputSha256: `1eafbecc3036d0d4ccc308089a73d98b81ca9d507887c7658d0a33f5b764e3e6`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-89839e4a77ceaea6c07e64e6 (context), eu-reach-regulation-1907-2006/p-0f63a696e13edbd75bad9733 (cited), eu-reach-regulation-1907-2006/p-f2bc2a893a5cdad158f2fcfe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-237142db-d480-48c8-8ba5-a1248fa213be","kind":"prohibition","title":"REACH Annex XVII entry 46bis: NPE in washable textile articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f63a696e13edbd75bad9733","quote":"Mogen niet meer in de handel worden gebracht na 3 februari 2021 in textielartikelen waarvan redelijkerwijs kan worden verwacht dat zij tijdens hun normale levenscyclus in water zullen worden gewassen, in concentraties gelijk aan of groter dan 0,01 gewichtsprocent van dat textielartikel of van elk onderdeel van het textielartikel."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f63a696e13edbd75bad9733","quote":"Punt 1 is niet van toepassing op het in de handel brengen van tweedehandstextielartikelen of op het in de handel brengen van nieuwe textielartikelen die uitsluitend van gerecycled textiel en zonder het gebruik van NPE zijn vervaardigd."}],"actor":{"text":"Supplier placing covered washable textile articles on the market.","evidenceIds":["e1"]},"action":{"text":"Apply the NPE concentration restriction to covered textiles reasonably expected to be washed in water.","evidenceIds":["e1"]},"exceptions":[{"text":"Second-hand textiles and new articles exclusively from recycled textile manufactured without using NPE.","evidenceIds":["e2"]}],"timing":[{"text":"After 3 February 2021.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.01% by weight of the textile article or each part.","evidenceIds":["e1"]}],"limitations":["Entry 46bis points 1–3. Verify the textile definition including 80% textile fibre criterion. Potential workwear procurement relevance; not a new employer laundering duty.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-256a51cc-c5c5-4588-9d17-975b1ffb0ac0

- inputSha256: `769126da1b9365a92cd8b7d940ac8c5f42e3a93b6293a91da59de6797f9fa126`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-764b50121dafc3ed5ad913f1 (context), eu-reach-regulation-1907-2006/p-fd0e6f24dc1ff558896b13ed (cited), eu-reach-regulation-1907-2006/p-f27dd164c2fa87bfd0bcd634 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-256a51cc-c5c5-4588-9d17-975b1ffb0ac0","kind":"prohibition","title":"REACH Annex XVII entry 69: methanol in public windscreen products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fd0e6f24dc1ff558896b13ed","quote":"Mag na 9 mei 2019 niet in een concentratie van 0,6 gewichtsprocent of meer in ruitensproeiervloeistoffen of ruitontdooiers voor het grote publiek in de handel worden gebracht."}],"actor":{"text":"Supplier of windscreen washer or defrosting fluids for the general public.","evidenceIds":["e1"]},"action":{"text":"Restrict placing methanol-containing covered products on the market.","evidenceIds":["e1"]},"timing":[{"text":"After 9 May 2019.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.6% by weight.","evidenceIds":["e1"]}],"limitations":["Entry 69, CAS 67-56-1. The restriction cited is for public-supply products; other chemical and occupational rules may apply.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-2b49305b-14a3-4b88-ac5b-1e5522c30475

- inputSha256: `ca5766b3296e6fc440a1c430f8a8e396b3fe85db01b075b204d5b4a40c20396b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f27dd164c2fa87bfd0bcd634 (context), eu-reach-regulation-1907-2006/p-b4224420f6ce9f66bd090de3 (cited), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b49305b-14a3-4b88-ac5b-1e5522c30475","kind":"exception","title":"REACH Annex XVII entry 70: silicone polymer residues in sealants and adhesives","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b4224420f6ce9f66bd090de3","quote":"Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b4224420f6ce9f66bd090de3","quote":"D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;"}],"actor":{"text":"Suppliers assessing point 1(c) for mixtures containing D4, D5 or D6 as silicone-polymer residues.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the specific point 6(a) marketing derogation only when its residue, use and concentration conditions are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Use for adhesion, sealing, gluing or casting; substances present as residues of silicone polymers.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At most 1% by weight of each relevant substance in the mixture.","evidenceIds":["e2"]}],"limitations":["Entry 70 point 6(a). Read main restriction, dates and remaining exceptions. Protective coatings and adhesion promoters have distinct limits. This is not a blanket exemption for silicone products.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-48bd0e71-b67d-49fa-98a3-de47712d65d4

- inputSha256: `e7d84436ba115784b4af6c216424f9b077209e95936f2deccbb889ee17880eb2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (cited), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-48bd0e71-b67d-49fa-98a3-de47712d65d4","kind":"exception","title":"REACH Annex XVII appendix preamble: note L classification qualification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-68ce7d4b9541d89bf537a728","quote":"De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346."}],"actor":{"text":"Classifier of a substance to which note L applies.","evidenceIds":["e1"]},"action":{"text":"Assess whether the stated evidence supports the note L qualification to carcinogenic classification.","evidenceIds":["e1"]},"conditions":[{"text":"Note L must apply to the substance; documentary or test evidence of the specified DMSO extract is required.","evidenceIds":["e1"]}],"quantities":[{"text":"Strictly less than 3% DMSO extract measured according to IP 346.","evidenceIds":["e1"]}],"limitations":["Annex XVII appendix preamble note L. Verify full current CLP note and matching table entry. Does not establish that any particular oil meets this test. No general exemption from REACH.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-5bd0a0a9-6d3e-454c-8556-c68c2d9962e1

- inputSha256: `35bd64a025d3b57c1a217ab60f34a6ee53e6da57098c0590c78f5e1bb4b7a38e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e33c728e8a70ef1a66119cc8 (context), eu-reach-regulation-1907-2006/p-27ef2485901c509918e177bb (cited), eu-reach-regulation-1907-2006/p-0e4b6e673b317d4aebb66fb7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5bd0a0a9-6d3e-454c-8556-c68c2d9962e1","kind":"deadline","title":"REACH Annex XVII entry 78: industrial microplastic reporting phase-in","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-27ef2485901c509918e177bb","quote":"Met ingang van 2026, voor fabrikanten en industriële downstreamgebruikers van synthetische polymeermicrodeeltjes in de vorm van pellets, vlokken en poeders die als grondstof voor de productie van kunststoffen op industrielocaties worden gebruikt, en, met ingang van 2027, voor andere fabrikanten van synthetische polymeermicrodeeltjes en andere industriële downstreamgebruikers die synthetische polymeermicrodeeltjes op industrielocaties gebruiken, dienen de genoemde fabrikanten uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-27ef2485901c509918e177bb","quote":"een beschrijving van de vormen van het gebruik van synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar;"}],"actor":{"text":"Manufacturers and industrial downstream users identified in entry 78 point 11.","evidenceIds":["e1"]},"action":{"text":"Submit prescribed annual information to the Agency, including prior-year forms of use.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope is industrial-site use and the specified manufacturer/downstream-user categories.","evidenceIds":["e1"]}],"timing":[{"text":"31 May each year; phase-in 2026 for listed plastic feedstocks and 2027 for other covered categories.","evidenceIds":["e1"]}],"limitations":["Entry 78 point 11. Archived Dutch text refers to named manufacturers in the reporting clause despite listing downstream users; verify authentic language and ECHA reporting guidance. Not a general reporting duty for all construction firms. Resolve full information fields and separately point 12.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-5d35064e-2b47-4a05-acf5-fdb41a622858

- inputSha256: `c6c4d7af7e82432b5dfcc96df585e8d51b437ea8cf9dc516fe77566bfcd1ab92`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (context), eu-reach-regulation-1907-2006/p-123c1935d833eee4dae1289c (cited), eu-reach-regulation-1907-2006/p-e33c728e8a70ef1a66119cc8 (cited), eu-reach-regulation-1907-2006/p-27ef2485901c509918e177bb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5d35064e-2b47-4a05-acf5-fdb41a622858","kind":"exception","title":"REACH Annex XVII entry 78: permanent solid matrix microplastic derogation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-123c1935d833eee4dae1289c","quote":"Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e33c728e8a70ef1a66119cc8","quote":"synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen."}],"actor":{"text":"Suppliers assessing point 1 for synthetic polymer microparticles.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the point 5(c) derogation only for microparticles permanently incorporated in a solid matrix during intended end use.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Permanent incorporation during intended end use.","evidenceIds":["e2"]}],"limitations":["Entry 78 point 5(c). Read point 8 instructions and applicable supplier reporting in point 12; this does not remove all information obligations. Do not infer permanent incorporation from construction-product category alone.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6b23d42e-012d-4c50-a1dd-2dad5f74db44

- inputSha256: `810b4d01442fb199dd7d35c78c373360c3860907bfee6412d8bae010a66a7c47`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (context), eu-reach-regulation-1907-2006/p-8b1124ad98d59d291e7a6e33 (cited), eu-reach-regulation-1907-2006/p-a39340826c54d108933b61c5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6b23d42e-012d-4c50-a1dd-2dad5f74db44","kind":"prohibition","title":"REACH Annex XVII entry 21: dibutyltin hydrogen borate","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8b1124ad98d59d291e7a6e33","quote":"Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8b1124ad98d59d291e7a6e33","quote":"De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer."}],"actor":{"text":"Supplier or user of DBB (CAS 75113-37-0).","evidenceIds":["e1"]},"action":{"text":"Restrict placing on the market or use at the stated concentration, subject to the processing derogation.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Exclusive processing into articles in which DBB is below 0.1%.","evidenceIds":["e2"]}],"quantities":[{"text":"At least 0.1% by weight in substance or mixture.","evidenceIds":["e1"]}],"limitations":["Entry 21. Do not equate DBB with every dibutyltin compound.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8d942c69-f078-437f-90b2-a2e4adebe345

- inputSha256: `7c7363e9dd2217f8373a0e188ff177371a52d2423678f84d9d2b8f4f01867b37`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (context), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (cited), eu-reach-regulation-1907-2006/p-ef6554e9eb4b976cda3379ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8d942c69-f078-437f-90b2-a2e4adebe345","kind":"obligation","title":"REACH Annex XVII entry 55: DEGBE non-spray paint warning","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"„Niet gebruiken in verfspuitapparatuur”."}],"actor":{"text":"Supplier of covered non-spray paints for public supply.","evidenceIds":["e1"]},"action":{"text":"Ensure the required warning against use in spray painting equipment appears on the package, visible, legible and indelible.","evidenceIds":["e1","e2"]},"quantities":[{"text":"At least 3% DEGBE by weight.","evidenceIds":["e1"]}],"limitations":["Entry 55 point 3. Read the complete pre-market labelling requirement and historical deadline; other classification, packaging and labelling obligations remain.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e1042f1-cda8-4efb-abe6-a29e57be225d

- inputSha256: `2eac26091e8b4546b7ed707f6ed3c2b3cd4a78ea9cd3938cbf31cb83f8ef5e38`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e1042f1-cda8-4efb-abe6-a29e57be225d","kind":"prohibition","title":"REACH Annex XVII entries 28–30: public supply of listed CMR substances","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Mogen niet in de handel worden gebracht of worden gebruikt:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"voor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."}],"actor":{"text":"Suppliers and users of substances covered by entries 28–30.","evidenceIds":["e1"]},"action":{"text":"Do not place on the market or use covered substances for supply to the general public at or above the applicable concentration limit.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope is listed CMR substances and public supply, subject to point 2 exclusions.","evidenceIds":["e1"]},{"text":"Applicable specific or general CLP concentration limit.","evidenceIds":["e3","e4"]}],"limitations":["Read the complete entries 28–30, appendices 1–6, classification notes and exemptions. Professional use is not universally prohibited by this clause. Substance or mixture identity, concentration and other applicable restrictions must be verified.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-9d5a5bc4-bc70-4087-af8a-e2347d093ef4

- inputSha256: `ca4530d2a2a7ef3ab8c93b553e2d829d5abedc7076df8de831390c4fae5725f8`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b45e56f81d512582bf34cd0d (context), eu-reach-regulation-1907-2006/p-88cc053aced62055cc98f4f6 (cited), eu-reach-regulation-1907-2006/p-3d69fa381b01bfc97c710f11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9d5a5bc4-bc70-4087-af8a-e2347d093ef4","kind":"threshold","title":"REACH Annex XVII appendix 16: polymer solubility test","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-88cc053aced62055cc98f4f6","quote":"temperatuur 20 °C"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-88cc053aced62055cc98f4f6","quote":"pH 7"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-88cc053aced62055cc98f4f6","quote":"duur van de test: 24 uur"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-88cc053aced62055cc98f4f6","quote":"Slagingscriterium: oplosbaarheid > 2 g/l."}],"actor":{"text":"Actor testing solubility for entry 78.","evidenceIds":["e1"]},"action":{"text":"Apply the specified solubility test conditions and pass criterion.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Temperature 20°C.","evidenceIds":["e1"]},{"text":"pH 7.","evidenceIds":["e2"]},{"text":"Test duration 24 hours.","evidenceIds":["e3"]}],"quantities":[{"text":"Solubility greater than 2 g/L.","evidenceIds":["e4"]}],"limitations":["Appendix 16; read full dosage, particle size preparation, representative material requirements and allowed OECD guidelines. Passing a valid test is required to support the corresponding entry 78 exclusion.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec101

- inputSha256: `8d63e092d25885360f1962884795d95382a8f6e78f759771abf97841c9389a8b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fd0e6f24dc1ff558896b13ed (context), eu-reach-regulation-1907-2006/p-f27dd164c2fa87bfd0bcd634 (cited), eu-reach-regulation-1907-2006/p-b4224420f6ce9f66bd090de3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec101","kind":"threshold","title":"REACH Annex XVII entry 70: general D4, D5 and D6 concentration threshold","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f27dd164c2fa87bfd0bcd634","quote":"in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent van de desbetreffende stof na 6 juni 2026."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f27dd164c2fa87bfd0bcd634","quote":"Bij wijze van afwijking is punt 1 niet van toepassing op:"}],"actor":{"text":"Supplier assessing entry 70 for D4, D5 or D6.","evidenceIds":["e1"]},"action":{"text":"Assess the general placing-on-market restriction at the specified concentration and date.","evidenceIds":["e1"]},"exceptions":[{"text":"Check the specific point 4 derogations.","evidenceIds":["e2"]}],"timing":[{"text":"After 6 June 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.1% by weight of the respective substance.","evidenceIds":["e1"]}],"limitations":["Entry 70 point 1 and point 4. Read the opening clause, all transitional provisions, industrial uses and product-specific derogations, including those for silicone mixtures. Not an unconditional ban on sealants or professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec102

- inputSha256: `e05ca768f706eee62503f6d56b164f588c54d120c4847865df1b504e7f9e0a89`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c835b1fff3ba2f0aa2765241 (context), eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (cited), eu-reach-regulation-1907-2006/p-123c1935d833eee4dae1289c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec102","kind":"prohibition","title":"REACH Annex XVII entry 77: future road-vehicle formaldehyde restriction","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"Mogen na 6 augustus 2027 niet in de handel worden gebracht in wegvoertuigen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde in het interieur van die voertuigen hoger is dan"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"wegvoertuigen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij de formaldehydeconcentratie in het interieur van die voertuigen leidt tot blootstelling van het grote publiek;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"tweedehandsvoertuigen."}],"actor":{"text":"Supplier of road vehicles within the scope of entry 77.","evidenceIds":["e1"]},"action":{"text":"Apply the future vehicle-interior formaldehyde restriction under Appendix 14 test conditions.","evidenceIds":["e1"]},"exceptions":[{"text":"Exclusively industrial or professional vehicles are excepted unless interior formaldehyde concentration leads to exposure of the general public.","evidenceIds":["e2"]},{"text":"Second-hand vehicles are excepted.","evidenceIds":["e3"]}],"timing":[{"text":"After 6 August 2027.","evidenceIds":["e1"]}],"limitations":["Entry 77 point 2. The archived limit is 0.062 mg/m³; confirm the complete numerical expression and test conditions in the original before implementing. This is a market restriction, not a duty to retrofit existing fleet vehicles.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec103

- inputSha256: `737d08556f8222b968b9790c20665d54c57597d38c00cb50e6f921003aebf785`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (context), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (cited), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec103","kind":"obligation","title":"REACH Annex XVII Appendix 7: labelling unpackaged asbestos-containing articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een stevig op het asbest bevattende voorwerp aangebracht etiket,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een stevig aan het voorwerp bevestigde label, of"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een rechtstreekse opdruk op het voorwerp,"}],"actor":{"text":"Actor supplying asbestos-containing articles where that supply is otherwise legally permitted.","evidenceIds":["e1"]},"action":{"text":"Use the prescribed label, securely attached tag or direct marking for unpackaged articles.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Appendix 7 point 4. A notice may be used where listed methods cannot reasonably be applied; verify the full exception and point 3.1. Labelling does not authorize supply or use prohibited by entry 6 or other legislation.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b3f0b139-a40d-4c11-b64b-d9d5530f48cd

- inputSha256: `cec0de666e77d6a74877ca5a9e2f4881dd011e6c51566175adf8ea4585533887`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-36e54ef6e6b115a963d8c2e1 (context), eu-reach-regulation-1907-2006/p-601b8133e150b6d31fbefa30 (cited), eu-reach-regulation-1907-2006/p-b45e56f81d512582bf34cd0d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3f0b139-a40d-4c11-b64b-d9d5530f48cd","kind":"obligation","title":"REACH Annex XVII appendix 15: representative test material","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-601b8133e150b6d31fbefa30","quote":"De test wordt uitgevoerd op een testmateriaal bestaande uit een polymeer dat of polymeren die deel uitmaken van deeltjes of daarop een continue oppervlaktecoating vormen"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-601b8133e150b6d31fbefa30","quote":"die qua samenstelling, vorm, grootte en oppervlakte vergelijkbaar zijn met de polymeerdeeltjes in het product of, indien dit technisch niet haalbaar is, met de polymeerdeeltjes die worden verwijderd of die in het milieu vrijkomen."}],"actor":{"text":"Actor performing an appendix 15 polymer degradability test.","evidenceIds":["e1"]},"action":{"text":"Select representative polymer particles or continuous polymer coatings comparable in composition, shape, size and surface.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"If technically infeasible, compare with particles removed or released into the environment.","evidenceIds":["e2"]}],"limitations":["Appendix 15 point 3. Additional special rules apply to encapsulated polymers and multi-polymer or mixed-organic test materials.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b97afcc0-c648-45ab-805f-ec4470ff4887

- inputSha256: `23f6f5db34415c31cd424841e66f496649bf3226d5a8fca8332ad4c0ba5cfe1e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (context), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (cited), eu-reach-regulation-1907-2006/p-ef6554e9eb4b976cda3379ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b97afcc0-c648-45ab-805f-ec4470ff4887","kind":"prohibition","title":"REACH Annex XVII entry 54: DEGME in consumer coatings and cleaning products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek."}],"actor":{"text":"Supplier placing DEGME-containing products on the market for general-public supply.","evidenceIds":["e1"]},"action":{"text":"Restrict DEGME in the specified paints, paint strippers, cleaning products, self-shining emulsions and floor sealants.","evidenceIds":["e1"]},"timing":[{"text":"After 27 June 2010.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.1% by weight.","evidenceIds":["e1"]}],"limitations":["Entry 54, CAS 111-77-3. Not a blanket professional-use restriction; assess separate product requirements.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bc9e56d7-cd5a-4e8d-a018-2f9fb16b2c18

- inputSha256: `95a12861ff43e62598226eefc6d178839245216a9ff18f36cce520d09cd6abf3`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3517239c8c1e7b9cf042cd96 (context), eu-reach-regulation-1907-2006/p-af920052be182d22871e8c1d (cited), eu-reach-regulation-1907-2006/p-548d9f687863df2c5b660a89 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc9e56d7-cd5a-4e8d-a018-2f9fb16b2c18","kind":"obligation","title":"REACH Article 10(a) — lawful access to full study reports","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-af920052be182d22871e8c1d","quote":"Behoudens de gevallen bedoeld in artikel 25, lid 3, artikel 27, lid 6 en artikel 30, lid 3, is de registrant in het rechtmatige bezit van, of heeft hij toestemming om voor de registratie te verwijzen naar, het krachtens de punten vi) en vii) samengevatte volledige onderzoeksverslag;"}],"actor":{"text":"Registrant.","evidenceIds":["e1"]},"action":{"text":"Lawfully possess or have permission to refer to the full study report summarised under Article 10(a)(vi) and (vii), subject to listed exceptions.","evidenceIds":["e1"]},"conditions":[{"text":"Registration uses the specified study summaries.","evidenceIds":["e1"]}],"limitations":["Verify Articles 25(3), 27(6) and 30(3) before assessing permission or access. A publicly accessible summary does not necessarily establish a right to refer.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130

- inputSha256: `5a5fc096386f06c0a13b863c410658302f1046039fb1ccb6574a0037f31bb24b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (context), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (cited), eu-reach-regulation-1907-2006/p-ef6554e9eb4b976cda3379ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130","kind":"prohibition","title":"REACH Annex XVII entry 55: DEGBE consumer aerosol paints and cleaners","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek."}],"actor":{"text":"Supplier of DEGBE-containing aerosol spray paints or cleaners for general-public supply.","evidenceIds":["e1"]},"action":{"text":"Apply the initial and subsequent placing-on-market restrictions.","evidenceIds":["e1","e2"]},"timing":[{"text":"First placing on the market after 27 June 2010.","evidenceIds":["e1"]},{"text":"Subsequent placing on the market after 27 December 2010.","evidenceIds":["e2"]}],"quantities":[{"text":"At least 3% by weight.","evidenceIds":["e1"]}],"limitations":["Entry 55 points 1–2. Distinguish the label requirement for other paints in point 3 and professional-use scope.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-cd74d802-8331-475d-98a7-a2843d4391a7

- inputSha256: `a8809a252b49c5cfc13e00068323bb09d092391b87e5929cda8257b3b1f75caa`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (context), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (cited), eu-reach-regulation-1907-2006/p-ad8ba1eba00e2390191ca54a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd74d802-8331-475d-98a7-a2843d4391a7","kind":"obligation","title":"REACH Annex XVII appendix 7: asbestos article label language","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-539a17e2a2a472051f5a97a5","quote":"De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht."}],"actor":{"text":"Actor responsible for labelling asbestos-containing articles lawfully placed on the market.","evidenceIds":["e1"]},"action":{"text":"Use the official language or languages of the Member State or States of marketing.","evidenceIds":["e1"]},"limitations":["Appendix 7 point 7. Labelling does not authorize placing asbestos articles on the market where otherwise prohibited. Verify Belgian language and asbestos-specific rules separately.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-d76f328b-1238-47d1-891f-89ff598e38f2

- inputSha256: `1d97831bb3f79547612c73dc967bc2131964501ffb5a28596b7ccf5972d6e845`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context), eu-reach-regulation-1907-2006/p-593c7573af2755d518f22e1a (cited), eu-reach-regulation-1907-2006/p-764b50121dafc3ed5ad913f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d76f328b-1238-47d1-891f-89ff598e38f2","kind":"prohibition","title":"REACH Annex XVII entry 68: C9–C14 PFCA manufacturing and supply","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-593c7573af2755d518f22e1a","quote":"Mogen vanaf 25 februari 2023 niet worden vervaardigd of in de handel worden gebracht als stoffen als zodanig."}],"actor":{"text":"Manufacturer or supplier of substances within entry 68.","evidenceIds":["e1"]},"action":{"text":"Do not manufacture or place covered substances on the market as substances as such.","evidenceIds":["e1"]},"timing":[{"text":"From 25 February 2023.","evidenceIds":["e1"]}],"limitations":["Entry 68 point 1; determine exact structural scope and exclusions before application. Separate concentration and derogation rules govern mixtures and articles.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-e14ec01d-63b6-4e16-a630-0209c7e02c05

- inputSha256: `7eb086b4c1254f2179a5c89ddc595b591030162b2c92488d57d30a3e0d81ba22`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (context), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e14ec01d-63b6-4e16-a630-0209c7e02c05","kind":"exception","title":"REACH Annex XVII entries 28–30: specified fuels and oil products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"brandstoffen als bedoeld in Richtlijn 98/70/EG,"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);"}],"actor":{"text":"Suppliers or users determining the scope of entries 28–30 point 1.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply the specified fuel and mineral-oil-fuel exceptions to point 1 only when the exact product and use qualify.","evidenceIds":["e1","e2","e3"]},"limitations":["Entries 28–30 point 2(c). Not a blanket exemption for petroleum products or lubricants, nor an exemption from other chemical or safety legislation.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-e7729d27-cbda-4ea7-8cf4-8e563b8f56fb

- inputSha256: `f07aff295694ed373e722e2864ed96fbaea72fbc6fcbd20505f9eda7cb687dea`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-824673088abcc42e390eb13c (context), eu-reach-regulation-1907-2006/p-849977615451b4d27b3eb68d (cited), eu-reach-regulation-1907-2006/p-89839e4a77ceaea6c07e64e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e7729d27-cbda-4ea7-8cf4-8e563b8f56fb","kind":"prohibition","title":"REACH Annex XVII entry 43: restricted azo dyes in skin-contact textiles and leather","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-849977615451b4d27b3eb68d","quote":"Azokleurstoffen die door reductieve splitsing van een of meer azogroepen een of meer van de in aanhangsel 8 genoemde amines kunnen afgeven in aantoonbare concentraties, d.w.z. hoger dan 30 mg/kg (0,003 gewichtsprocent) in het voorwerp of in de geverfde onderdelen daarvan, bepaald volgens de in aanhangsel 10 vermelde testmethoden, mogen niet worden gebruikt in voorwerpen van textiel en leder die langdurig rechtstreeks in aanraking kunnen komen met de menselijke huid of mondholte, zoals:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-849977615451b4d27b3eb68d","quote":"Voorts mogen de in punt 1 bedoelde voorwerpen van textiel en leder uitsluitend in de handel worden gebracht indien zij aan de in dat punt genoemde eisen voldoen."}],"actor":{"text":"Manufacturers and suppliers of covered textile or leather articles.","evidenceIds":["e1"]},"action":{"text":"Do not use covered azo dyes above the stated release threshold or market nonconforming covered articles.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Prolonged direct skin or oral contact; use Appendix 8 amines and Appendix 10 test methods.","evidenceIds":["e1"]}],"quantities":[{"text":"Greater than 30 mg/kg (0.003% by weight) in the article or dyed parts.","evidenceIds":["e1"]}],"limitations":["Entry 43 points 1–2. Work gloves, shoes and clothing may be relevant depending on scope; separate from entry 72 restrictions and PPE rules.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9

- inputSha256: `b7c07069f34810dd94b82786dedd3aea7a966710e0214f6e7c4a3bfd0efe16b4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f4cac420ae39a5a34e8d4111 (context), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (cited), eu-reach-regulation-1907-2006/p-8b1124ad98d59d291e7a6e33 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9","kind":"prohibition","title":"REACH Annex XVII entry 20: dibutyltin in public-supply mixtures and articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-62c9fc3cd4f824bc6a22ad43","quote":"Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin."}],"actor":{"text":"User of DBT compounds in mixtures or articles intended for public supply.","evidenceIds":["e1"]},"action":{"text":"Apply the specified restriction on use of DBT compounds for public-supply mixtures and articles.","evidenceIds":["e1"]},"conditions":[{"text":"Intended for supply to the general public.","evidenceIds":["e1"]}],"timing":[{"text":"After 1 January 2012.","evidenceIds":["e1"]}],"quantities":[{"text":"Greater than the equivalent of 0.1% tin by weight.","evidenceIds":["e1"]}],"limitations":["Entry 20 point 5(a). Read points 5(b)–(d), including legacy exceptions and expired transitions; not an unrestricted prohibition on all professional-use sealants.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb03

- inputSha256: `059628f0c912b0424eb7292660d94a0c4d9e1edfeb3e5717d3e6c5734474add9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b1c7a86816d1cc0ee740a034 (context), eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (cited), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb03","kind":"reference","title":"REACH Annex XVII appendix preamble: overlapping classification groups","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-065d8ed642552929bcfaf6f0","quote":"In dat geval moet de indeling van de stof voldoen aan de indelingsvoorschriften voor beide groepsvermeldingen."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-065d8ed642552929bcfaf6f0","quote":"Indien voor hetzelfde gevaar verschillende indelingen zijn gegeven, geldt de strengste indeling."}],"actor":{"text":"Actor assessing classification of a substance within overlapping group entries.","evidenceIds":["e1"]},"action":{"text":"Apply classification requirements for both groups and the stricter classification where classifications differ for the same hazard.","evidenceIds":["e1","e2"]},"limitations":["Appendix preamble, group entries. Check individually listed substances and the applicable CLP classification text; do not infer product-specific concentration limits from the group entry alone.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-11d6848d4380a24be99c45ca (context by lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa)

```text
het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;
b)
het bestaat uit twee delen
—
het bovendeel (h1 = 40 % H) bevat een witte letter „a” tegen een zwarte achtergrond,
—
het benedendeel (h2 = 60 % H) bevat de zwarte en/of witte standaardtekst tegen een rode achtergrond en moet goed leesbaar zijn;
c)
indien het voorwerp crocidoliet bevat, moet de uitdrukking „bevat asbest” van de standaardtekst worden vervangen door de volgende uitdrukking: bevat „crocidoliet/blauwe asbest”.
De lidstaten kunnen van het bepaalde in de eerste alinea de voorwerpen uitsluiten die bestemd zijn om op hun grondgebied in de handel te worden gebracht. Het etiket moet niettemin de vermelding „bevat asbest” behelzen;
d)
indien voor de etikettering gebruik wordt gemaakt van een rechtstreekse opdruk op het voorwerp, is één met de achtergrond contrasterende kleur voldoende.
Tekst van het beeld
h1 = 40 % H
a
Witte letter „a” tegen een zwarte achtergrond
H
VOORZICHTIG BEVAT ASBEST
h2 = 60 % H
Het inademen van asbeststof is schadelijk voor de gezondheid
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (cited by lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa, lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-6d2ed8c1b0b2e833933b0abf (cited by lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa, lk-aa7b0e32-5622-4c61-a901-a426bfdec103, lk-cd74d802-8331-475d-98a7-a2843d4391a7)

```text
van een stevig aan de verpakking bevestigde label, of
—
dient de etikettering rechtstreeks op de verpakking te worden gedrukt.
3.3. Asbest bevattende voorwerpen die uitsluitend in plastic of op soortgelijke wijze zijn verpakt, worden beschouwd als in verpakking aangeboden voorwerpen en dienen overeenkomstig punt 3.2 te worden geëtiketteerd. Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
4.
Etikettering van asbest bevattende voorwerpen die onverpakt worden aangeboden
Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van
—
een stevig op het asbest bevattende voorwerp aangebracht etiket,
—
een stevig aan het voorwerp bevestigde label, of
—
een rechtstreekse opdruk op het voorwerp,
of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
5.
Onverminderd de communautaire voorschriften inzake veiligheid en hygiëne op de arbeidsplaats dienen aan het etiket op het voorwerp dat bij het gebruik kan worden verwerkt of bewerkt, alle veiligheidsvoorschriften te worden toegevoegd die voor het betrokken voorwerp van toepassing kunnen zijn, met name de volgende veiligheidsvoorschriften:
—
werk zo mogelijk in de open lucht of in een goed geventileerde ruimte;
—
bij voorkeur handwerktuigen of werktuigen met lage snelheden gebruiken, die zo nodig zijn voorzien van een geschikte stofvanger. Wanneer werktuigen met hoge snelheden worden gebruikt, moeten deze altijd van een stofvanger zijn voorzien;
```

### eu-reach-regulation-1907-2006 p-ddff64ab5f22c70599bf65e7 (context by lk-1ce64050-4549-41b8-ab9d-f2d53becddfa)

```text
CAS-nr. 50-32-8
b) benzo[e]pyreen (BeP)
CAS-nr. 192-97-2
c) benzo[a]antraceen (BaA)
CAS-nr. 56-55-3
d) chryseen (CHR)
CAS-nr. 218-01-9
e) benzo[b]fluorantheen (BbFA)
CAS-nr. 205-99-2
f) benzo[j]fluorantheen (BjFA)
CAS-nr. 205-82-3
g) benzo[k]fluorantheen (BkFA)
CAS-nr. 207-08-9
h) dibenzo[a,h]antraceen (DBahA)
CAS-nr. 53-70-3
1. Procesoliën voor rubberverwerking mogen vanaf 1 januari 2010 niet in de handel gebracht en voor de productie van banden of delen van banden gebruikt worden indien zij:
— meer dan 1 mg/kg (0,0001 gewichtsprocent) BaP of
— meer dan 10 mg/kg (0,001 gewichtsprocent) van alle hier vermelde pak’s tezamen bevatten.
De norm EN 16143:2013 (Aardolieproducten — bepaling van het gehalte van benzo(a)pyreen (BaP) en geselecteerde polycyclische aromatische koolwaterstoffen (PAK's) in procesoliën — procedure met dubbele LC-reiniging en GC/MS-analyse) wordt gebruikt als testmethode om naleving van de in de eerste alinea vermelde limieten aan te tonen.
Tot 23 september 2016 wordt aan de in de eerste alinea vermelde maximumgehalten geacht te zijn voldaan als het PCA-extract minder dan 3 gewichtsprocent bedraagt, gemeten volgens norm IP 346:1998 van het Institute of Petroleum (Bepaling van polycyclische aromaten (PCA) in ongebruikte smeeroliën en asfalteenvrije petroleumfracties — dimethylsulfoxide-extractie met brekingsindexmeting), mits de naleving van de limieten voor BaP en de in de lijst vermelde PAK's alsmede de correlatie tussen de meetwaarden en het PCA-extract om de zes maanden of, als dit eerder is, na elke belangrijke operationele verandering, door de fabrikant of importeur worden gemeten.
```

### eu-reach-regulation-1907-2006 p-bbb7751d24c7f26433b509bf (cited by lk-1ce64050-4549-41b8-ab9d-f2d53becddfa)

```text
2. Banden en loopvlakken die na 1 januari 2010 worden vervaardigd en procesoliën bevatten die niet aan de in punt 1 genoemde maximumgehalten voldoen, mogen niet in de handel worden gebracht.
Aan deze maximumgehalten wordt geacht te zijn voldaan als de gevulkaniseerde rubberverbindingen niet meer dan 0,35 % „bay”-protonen bevatten, zoals gemeten en berekend volgens ISO 21461 (Rubber gevulkaniseerd — Bepaling van de aromaticiteit van olie in gevulkaniseerde rubberverbindingen).
3. Punt 2 is echter niet van toepassing op banden die van een nieuw loopvlak zijn voorzien, als de procesoliën die dit loopvlak bevat, aan de in punt 1 genoemde maximumgehalten voldoen.
4. Voor de toepassing van deze vermelding wordt onder „banden” verstaan banden voor voertuigen die vallen onder:
— Richtlijn 2007/46/EG van het Europees Parlement en de Raad van 5 september 2007 tot vaststelling van een kader voor de goedkeuring van motorvoertuigen en aanhangwagens daarvan (*4),
— Richtlĳn 2003/37/EG van het Europees Parlement en de Raad van 26 mei 2003 betreffende de typegoedkeuring van landbouw- of bosbouwtrekkers en aanhangwagens, verwisselbare getrokken machines, systemen, onderdelen en technische eenheden daarvan (*5), en
— Richtlijn 2002/24/EG van het Europees Parlement en de Raad van 18 maart 2002 betreffende de goedkeuring van twee- of driewielige motorvoertuigen en de intrekking van Richtlijn 92/61/EEG van de Raad (*6).
►M24
5. Voorwerpen mogen niet voor levering aan het grote publiek in de handel worden gebracht wanneer rubber of kunststof onderdelen ervan die bij normale of redelijkerwijs te verwachten gebruiksomstandigheden direct, langdurig of herhaald kortdurend in contact komen met de menselijke huid of de mondholte meer dan 1 mg/kg (0,0001 gewichtsprocenten van dat onderdeel) van een of meer van de in de lijst opgenomen pak’s bevatten.
Dergelijke voorwerpen zijn onder meer:
— sportuitrusting zoals fietsen, golfclubs, rackets,
— huishoudartikelen, trolleys, looprekken,
— instrumenten voor huishoudelijk gebruik,
— kleding, schoeisel, handschoenen, sportkledij,
— horlogebandjes, polsbandjes, maskers, hoofdbanden.
6. Speelgoed, waaronder speeltoestellen, en kinderverzorgingsartikelen mogen niet in de handel worden gebracht wanneer rubber of kunststof onderdelen ervan die bij normale of redelijkerwijs te verwachten gebruiksomstandigheden direct, langdurig of herhaald kortdurend in contact komen met de menselijke huid of de mondholte meer dan 0,5 mg/kg (0,00005 gewichtsprocenten van dat onderdeel) van een of meer van de in de lijst opgenomen pak’s bevatten.
7. Bij wijze van afwijking zijn de punten 5 en 6 niet van toepassing op voorwerpen die vóór 27 december 2015 voor het eerst in de handel zijn gebracht.
8. Uiterlijk 27 december 2017 beziet de Commissie de grenswaarden in de punten 5 en 6 opnieuw in het licht van nieuwe wetenschappelijke informatie, waaronder informatie over de migratie van pak’s van de in dat punt vermelde voorwerpen, en de beschikbaarheid van alternatieve grondstoffen en wijzigt zij die punten in voorkomend geval dienovereenkomstig. ◄ ►M65
9. Granulaat of mulch met een totaalgehalte aan in de lijst opgenomen pak’s van meer dan 20 mg/kg (0,002 gewichtsprocenten) mag niet voor gebruik als instrooimateriaal voor kunstgrasvelden of in losse vorm voor speelplaatsen of in sporttoepassingen in de handel worden gebracht.
10. Granulaat of mulch met een totaalgehalte aan in de lijst opgenomen pak’s van meer dan 20 mg/kg (0,002 gewichtsprocenten) mag niet als instrooimateriaal voor kunstgrasvelden of in losse vorm voor speelplaatsen of in sporttoepassingen worden gebruikt.
```

### eu-reach-regulation-1907-2006 p-5893554e8767b045ca3c0937 (context by lk-1ce64050-4549-41b8-ab9d-f2d53becddfa)

```text
11. Op partijen granulaat dat of mulch die voor gebruik als instrooimateriaal voor kunstgrasvelden of in losse vorm voor speelplaatsen of in sporttoepassingen in de handel wordt gebracht, wordt een uniek identificatienummer aangebracht.
12. De punten 9, 10 en 11 zijn van toepassing met ingang van 10 augustus 2022.
13. Granulaat dat of mulch die op 9 augustus 2022 in de Unie in gebruik is als instrooimateriaal in kunstgrasvelden of in losse vorm op speelplaatsen of in sporttoepassingen, mag blijven liggen en ter plaatse met hetzelfde doel blijven worden gebruikt.
14. Voor de toepassing van de punten 9 tot en met 13 wordt verstaan onder:
a) “granulaat”: mengsels van vaste deeltjes van 1 tot 4 mm, vervaardigd van rubber of ander gevulkaniseerd of polymeer materiaal, gerecycleerd of nieuw, of verkregen uit een natuurlijke bron;
b) “mulch”: mengsels van vaste deeltjes in de vorm van schilfers met een lengte van 4 tot en met 130 mm en een breedte van 10 tot en met 15 mm, vervaardigd van rubber of ander gevulkaniseerd of polymeermateriaal, gerecycleerd of nieuw, of verkregen uit een natuurlijke bron;
c) “instrooimateriaal voor kunstgrasvelden”: granulaat dat in kunstgrasvelden wordt gebruikt om de sporttechnische kenmerken van het kunstgras te verbeteren;
d) “gebruik in losse vorm voor speelplaatsen of in sporttoepassingen”: elk gebruik van granulaat of mulch in losse vorm op speelplaatsen of voor andere sportdoeleinden dan als instrooimateriaal voor kunstgrasvelden. ◄
▼M80
50 bis. Polycyclische aromatische koolwaterstoffen (pak’s)
a) Acenafteen, CAS-nr. 83-32-9, EG-nr. 201-469-6
b) Acenaftyleen, CAS-nr. 208-96-8, EG-nr. 205-917-1
c) Antraceen, CAS-nr. 120-12-7, EG-nr. 204-371-1
d) Benzo[a]antraceen, CAS-nr. 56-55-3, EG-nr. 200-280-6
e) Benzo[a]pyreen, CAS-nr. 50-32-8, EG-nr. 200-028-5 (Benzo[def]chryseen)
f) Benzo[b]fluorantheen, CAS-nr. 205-99-2, EG-nr. 205-911-9 (Benzo[e]acefenantryleen)
g) Benzo[e]pyreen, CAS-nr. 192-97-2, EG-nr. 205-892-7
h) Benzo[ghi]peryleen, CAS-nr. 191-24-2, EG-nr. 205-883-8
i) Benzo[j]fluorantheen, CAS-nr. 205-82-3, EG-nr. 205-910-3
j) Benzo[k]fluorantheen, CAS-nr. 207-08-9, EG-nr. 205-916-6
```

### eu-reach-regulation-1907-2006 p-89839e4a77ceaea6c07e64e6 (context by lk-237142db-d480-48c8-8ba5-a1248fa213be, lk-e7729d27-cbda-4ea7-8cf4-8e563b8f56fb)

```text
▼M9 —————
▼M5
45. Difenylether, octabroomderivaat
C12H2Br8O
1. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van meer dan 0,1 gewichtsprocent.
2. Voorwerpen mogen niet in de handel worden gebracht indien zij, ofwel brandvertragende onderdelen daarvan, een concentratie van meer dan 0,1 gewichtsprocent van deze stof bevatten.
3. Punt 2 is echter niet van toepassing op:
— voorwerpen die vóór 15 augustus 2004 in de Gemeenschap in gebruik waren;
— elektrische en elektronische apparatuur die onder Richtlijn 2002/95/EG valt.
46.
a) Nonylfenol
C6H4(OH)C9H19
b) Nonylfenolethoxylaten
(C2H4O)nC15H24O
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor de volgende toepassingen:
1. industriële en institutionele reiniging, behalve:
— chemische reiniging in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
— reiniging in systemen waarbij het wasmiddel in een speciale behandeling wordt gerecycled of verbrand;
```

### eu-reach-regulation-1907-2006 p-0f63a696e13edbd75bad9733 (cited by lk-237142db-d480-48c8-8ba5-a1248fa213be)

```text
2. huishoudelijke reiniging;
3. textiel- en leerbewerking, behalve:
— bewerking zonder lozing in afvalwater;
— bewerking in systemen waarbij de organische fractie in een speciale behandeling volledig uit het proceswater wordt verwijderd vóór het afvalwater biologisch wordt behandeld (ontvetting van schapenvachten);
4. emulgatoren in speendippers voor landbouwgebruik;
5. metaalbewerking, behalve:
in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
6. vervaardiging van pulp en papier;
7. cosmetische producten;
8. andere persoonlijke verzorgingsproducten, behalve:
spermiciden;
9. co-formulanten in gewasbeschermingsmiddelen en biociden. In het geval van vóór 17 juli 2003 verleende nationale toelatingen voor gewasbeschermingsmiddelen of biociden die nonylfenolethoxylaten als co-formulant bevatten, geldt deze beperking echter pas vanaf het verstrijken van de toelating.
▼M34
46 bis. Nonylfenolethoxylaten (NPE)
(C2H4O)nC15H24O
1. Mogen niet meer in de handel worden gebracht na 3 februari 2021 in textielartikelen waarvan redelijkerwijs kan worden verwacht dat zij tijdens hun normale levenscyclus in water zullen worden gewassen, in concentraties gelijk aan of groter dan 0,01 gewichtsprocent van dat textielartikel of van elk onderdeel van het textielartikel.
2. Punt 1 is niet van toepassing op het in de handel brengen van tweedehandstextielartikelen of op het in de handel brengen van nieuwe textielartikelen die uitsluitend van gerecycled textiel en zonder het gebruik van NPE zijn vervaardigd.
3. Voor de toepassing van de punten 1 en 2, wordt onder „textielartikel” verstaan elk af te werken, half afgewerkt en afgewerkt product dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, of enig ander product dat een onderdeel bevat dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, waaronder producten zoals kleding, accessoires, interieurtextiel, vezels, garens, weefsels en breiwerk.
▼M5
47. Chroom(VI)verbindingen
```

### eu-reach-regulation-1907-2006 p-f2bc2a893a5cdad158f2fcfe (context by lk-237142db-d480-48c8-8ba5-a1248fa213be)

```text
1. Cement en cementhoudende mengsels mogen niet in de handel worden gebracht of worden gebruikt indien het gehalte aan oplosbaar chroom(VI) bij de gehydrateerde vorm van het cement of het mengsel meer dan 2 mg/kg (0,0002 %) van het totale drooggewicht van het cement bedraagt.
2. Als er reductiemiddelen worden gebruikt, zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van cement en cementhoudende mengsels zichtbaar, leesbaar en onuitwisbaar informatie wordt vermeld over de verpakkingsdatum, de opslagomstandigheden en de opslagperiode waarbinnen de activiteit van het reductiemiddel gehandhaafd blijft en waarbinnen het gehalte oplosbaar chroom(VI) onder de in punt 1 vermelde limiet blijft, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels.
3. De punten 1 en 2 gelden niet voor het in de handel brengen en het gebruik in gecontroleerde, gesloten en volledig geautomatiseerde processen waarin cement en cementhoudende mengsels alleen door machines worden behandeld en er geen kans op huidcontact bestaat. ►M21
4. De door het Europees Comité voor Normalisatie goedgekeurde norm voor het testen van het wateroplosbaar chroom (VI)-gehalte van cement en cementhoudende mengsels wordt gebruikt als de testmethode om aan te tonen dat aan het bepaalde in punt 1 wordt voldaan. ◄ ►M25
5. Lederwaren die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van het leer.
6. Voorwerpen met leren onderdelen die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van dat leren onderdeel.
7. De punten 5 en 6 zijn niet van toepassing op het in de handel brengen van tweedehandsvoorwerpen die voor 1 mei 2015 in eindgebruik waren in de Unie. ◄
48. Tolueen
CAS-nr. 108-88-3
EG-nr. 203-625-9
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer, indien de stof of het mengsel wordt gebruikt in kleefstoffen of spuitverf die bestemd zijn voor levering aan het grote publiek.
49. Trichloorbenzeen
CAS-nr. 120-82-1
EG-nr. 204-428-0
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor alle toepassingen behalve:
— als tussenproduct in syntheses, of
— als procesoplosmiddel in gesloten chemische toepassingen voor chloreerreacties, of
— bij de vervaardiging van 1,3,5-triamino-2,4,6-trinitrobenzeen (TATB).
50. Polycyclische aromatische koolwaterstoffen (pak’s):
a) benzo[a]pyreen (BaP)
```

### eu-reach-regulation-1907-2006 p-764b50121dafc3ed5ad913f1 (context by lk-256a51cc-c5c5-4588-9d17-975b1ffb0ac0, lk-d76f328b-1238-47d1-891f-89ff598e38f2)

```text
i) olie- en waterafstotend textiel voor de bescherming van werknemers tegen gevaarlijke vloeistoffen die risico’s voor hun gezondheid en veiligheid inhouden;
ii) vervaardiging van polytetrafluorethyleen (PTFE) en polyvinylideenfluoride (PVDF) voor de vervaardiging van:
— hoogwaardige, corrosiebestendige en gasfiltermembranen, waterfiltermembranen en membranen voor medisch textiel,
— warmtewisselaar op basis van industriële afvalstoffen,
— industriële afdichtingsmiddelen die het weglekken van vluchtige organische stoffen en PM2.5-deeltjes kunnen voorkomen.
5. In afwijking van punt 2 is het gebruik van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen tot en met 4 juli 2025 toegestaan voor:
i) fotolithografische of etsprocessen bij de vervaardiging van halfgeleiders;
ii) fotografische coatings voor films;
iii) invasieve en implanteerbare medische hulpmiddelen;
iv) blusschuim voor de bestrijding van dampen van vloeibare brandstoffen en branden van vloeibare brandstoffen (branden van klasse B), dat al in geïnstalleerde, zowel mobiele als vaste, installaties aanwezig is, met inachtneming van de volgende voorwaarden:
— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor opleidingsdoeleinden gebruikt;
— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor testdoeleinden gebruikt, tenzij alle vrijgekomen stoffen worden opgevangen;
— vanaf 1 januari 2023 wordt het gebruik van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, alleen toegestaan in sites waar alle vrijgekomen stoffen kunnen worden opgevangen;
— voorraden van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante verbindingen bevat of kan bevatten, worden beheerd overeenkomstig artikel 5 van Verordening (EU) 2019/1021.
6. Punt 2, c), is niet van toepassing op voorwerpen die vóór 25 februari 2023 in de handel worden gebracht.
7. Punt 2 is niet van toepassing op het coaten van bussen voor dosisinhalatoren onder druk tot 25 augustus 2028.
8. Punt 2, c), is van toepassing vanaf 31 december 2023 op:
a) halfgeleiders als zodanig;
b) halfgeleiders in halfafgewerkte en afgewerkte elektronische apparatuur.
9. Punt 2, c), is met ingang van 31 december 2030 van toepassing op halfgeleiders die worden gebruikt in reserveonderdelen of vervangingsonderdelen voor afgewerkte elektronische apparatuur die vóór 31 december 2023 in de handel is gebracht.
```

### eu-reach-regulation-1907-2006 p-fd0e6f24dc1ff558896b13ed (cited by lk-256a51cc-c5c5-4588-9d17-975b1ffb0ac0, lk-aa7b0e32-5622-4c61-a901-a426bfdec101)

```text
10. ►C12 Tot 25 augustus 2024 bedraagt de in punt 2 bedoelde maximumconcentratie 2 000 ppb voor de som van C9-C14-PFCA’s in fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten. Vanaf 26 augustus 2024 bedraagt de maximumconcentratie 100 ppb voor de som van C9C-14-PFCA’s in fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten. ◄ Alle uitstoot van C9-C14-PFCA’s bij de vervaardiging en het gebruik van fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten, wordt vermeden en, indien dit niet mogelijk is, beperkt voor zover dit technisch en praktisch mogelijk is. Deze afwijking geldt niet voor de in punt 2, c), bedoelde voorwerpen. De Commissie evalueert deze afwijking uiterlijk op 25 augustus 2024.
11. ►C13 De in punt 2 bedoelde maximumconcentratie bedraagt 1 000 ppb voor de som van C9-C14-PFCA’s, indien deze aanwezig zijn in PTFE-micropoeders die worden geproduceerd door ioniserende doorstraling of door thermische afbraak, alsmede in mengsels en voorwerpen voor industrieel en professioneel gebruik die PTFE-micropoeders bevatten. ◄ Alle uitstoot van C9-C14-PFCA’s bij de vervaardiging en het gebruik van PTFE-micropoeders wordt vermeden en, indien dit niet mogelijk is, beperkt voor zover dit technisch en praktisch mogelijk is. De Commissie evalueert deze afwijking uiterlijk op 25 augustus 2024.
12. Voor de toepassing van deze vermelding zijn aan C9-C14-PFCA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in C9-C14-PFCA’s.
▼C7
69. Methanol
CAS-nr. 67-56-1
EG-nr. 200-659-6
Mag na 9 mei 2019 niet in een concentratie van 0,6 gewichtsprocent of meer in ruitensproeiervloeistoffen of ruitontdooiers voor het grote publiek in de handel worden gebracht.
▼M77
70.
Octamethylcyclotetrasiloxaan (D4)
CAS-nr. 556-67-2
EG-nr. 209-136-7
Decamethylcyclopentasiloxaan (D5)
CAS-nr. 541-02-6
EG-nr. 208-764-9
Dodecamethylcyclohexasiloxaan (D6)
CAS-nr. 540-97-6
EG-nr. 208-762-8
1. Mag niet in de handel worden gebracht:
```

### eu-reach-regulation-1907-2006 p-f27dd164c2fa87bfd0bcd634 (cited by lk-256a51cc-c5c5-4588-9d17-975b1ffb0ac0, lk-2b49305b-14a3-4b88-ac5b-1e5522c30475, lk-aa7b0e32-5622-4c61-a901-a426bfdec101)

```text
a) als stof als zodanig,
b) als bestanddeel van andere stoffen, of
c) in mengsels,
in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent van de desbetreffende stof na 6 juni 2026.
2. Mag niet worden gebruikt als oplosmiddel voor het chemisch reinigen van textiel, leder en bont na 6 juni 2026.
3. In afwijking daarvan:
a) is punt 1, c), voor D4 en D5 in afwasbare cosmetische producten van toepassing na 31 januari 2020.
Voor de toepassing van dit punt worden onder “afwasbare cosmetische producten” cosmetische producten verstaan zoals gedefinieerd in artikel 2, lid 1, punt a), van Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad (*30) die onder normale gebruiksomstandigheden na het aanbrengen met water worden verwijderd;
b) is punt 1 voor alle andere dan de in punt 3, a), genoemde cosmetische producten van toepassing na 6 juni 2027;
c) is punt 1 voor hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28) en in artikel 1, lid 2, van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) van toepassing na 6 juni 2031;
d) is punt 1 voor geneesmiddelen zoals gedefinieerd in artikel 1, punt 2, van Richtlijn 2001/83/EC en voor diergeneesmiddelen, zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2019/6 (*24) van toepassing na 6 juni 2031;
e) zijn de punten 1 en 2 voor D5 als oplosmiddel voor het chemisch reinigen van textiel, leder en bont van toepassing na 6 juni 2034.
4. Bij wijze van afwijking is punt 1 niet van toepassing op:
a) het in de handel brengen van D4, D5 en D6 voor de volgende industriële toepassingen:
— als monomeer bij de productie van siliconenpolymeer;
— als tussenproduct bij de productie van andere siliciumproducten;
— als monomeer bij polymerisatie;
— bij de formulering of (her)verpakking van mengsels;
— bij de vervaardiging van voorwerpen;
— bij de behandeling van niet-metalen oppervlakken;
```

### eu-reach-regulation-1907-2006 p-b4224420f6ce9f66bd090de3 (cited by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475, lk-aa7b0e32-5622-4c61-a901-a426bfdec101)

```text
b) het in de handel brengen van D5 en D6 voor gebruik als hulpmiddelen, zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor de behandeling en verzorging van littekens en wonden, het voorkomen van wonden en de verzorging van stoma’s;
c) het in de handel brengen van D5 voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten;
d) het in de handel brengen van D4, D5 en D6 voor gebruik als laboratoriumreagens bij onderzoeks- en ontwikkelingsactiviteiten die onder gecontroleerde omstandigheden worden uitgevoerd.
5. Bij wijze van afwijking is punt 1, b), niet van toepassing op het in de handel brengen van D4, D5 en D6:
— als bestanddeel van een siliconenpolymeer als stof als zodanig;
— als bestanddeel van een siliconenpolymeer in een mengsel waarvoor een vrijstelling krachtens punt 6 geldt.
6. Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:
a) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;
b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);
c) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 en in artikel 1, lid 2, van Verordening (EU) 2017/746, anders dan de in punt 6, d), genoemde hulpmiddelen;
d) D5 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor het maken van tandafdrukken;
e) D4 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent in het mengsel, of D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als silicone inlegzolen voor paarden, of als hoefijzers;
f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;
g) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij 3D-printen;
h) D5 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 3 gewichtsprocent in het mengsel, voor snelle prototyping en het maken van gietvormen, of hoogwaardige toepassingen met stabilisering met behulp van kwartsvulstof;
i) D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik bij tampondruk of de vervaardiging van druktampons;
j) D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van het mengsel, voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten.
7. Bij wijze van afwijking zijn de punten 1 en 2 niet van toepassing op het in de handel brengen voor gebruik, of op het gebruik, van D5 als oplosmiddel voor de chemische reiniging van textiel, leder en bont in strikt gecontroleerde gesloten systemen met recycling of verbranding van het reinigingsoplosmiddel.
▼M47
71. 1-methyl-2-pyrrolidon
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

### eu-reach-regulation-1907-2006 p-065d8ed642552929bcfaf6f0 (cited by lk-48bd0e71-b67d-49fa-98a3-de47712d65d4, lk-f52c9128-6e8d-4c45-8847-1da915c0bb03)

```text
▼M5
VOORWOORD
Toelichting bij de hoofdjes van de kolommen
Naam van de stof:
De naam komt overeen met de internationale chemische identificatie in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006.
Stoffen zijn zo veel mogelijk onder hun Iupac-naam opgenomen. Stoffen die in Einecs (Europese inventaris van bestaande chemische handelsstoffen), Elincs (Europese lijst van stoffen waarvan kennisgeving is gedaan) of de lijst van „no-longer polymers” staan, zijn onder de in de desbetreffende lijst gebruikte naam opgenomen. Soms zijn andere namen, zoals gangbare of triviale namen, vermeld. Gewasbeschermingsmiddelen en biociden zijn zo veel mogelijk onder hun ISO-naam opgenomen.
Groepsvermeldingen:
In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn een aantal groepsvermeldingen opgenomen. In dat geval gelden de indelingsvoorschriften voor alle stoffen die onder de beschrijving vallen.
In sommige gevallen zijn er indelingsvoorschriften voor specifieke stoffen die onder de groepsvermelding zouden vallen. In dat geval wordt de stof afzonderlijk in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 opgenomen en wordt in de groepsvermelding de volgende zin toegevoegd: „met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 vermeld zijn.”.
In sommige gevallen kunnen bepaalde stoffen onder meer dan één groepsvermelding vallen. In dat geval moet de indeling van de stof voldoen aan de indelingsvoorschriften voor beide groepsvermeldingen. Indien voor hetzelfde gevaar verschillende indelingen zijn gegeven, geldt de strengste indeling.
Catalogusnummer:
Het catalogusnummer is de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 gebruikte identificatiecode. In het aanhangsel worden de stoffen volgens dit catalogusnummer gerangschikt.
EG-nummers:
Het EG-nummer (d.w.z. het Einecs-, Elincs- of NLP-nummer) is het officiële nummer van de stof in de Europese Unie. Het Einecs-nummer is te vinden in de Europese inventaris van bestaande chemische handelsstoffen (Einecs). Het Elincs-nummer is te vinden in de Europese lijst van stoffen waarvan kennisgeving is gedaan. Het NLP-nummer is te vinden in de lijst van „no-longer-polymers”. Deze lijsten worden door het Bureau voor officiële publicaties der Europese Gemeenschappen uitgebracht.
Het EG-nummer bestaat uit zeven cijfers in het formaat XXX-XXX-X, met als eerste nummer 200-001-8 (Einecs), 400-010-9 (Elincs) respectievelijk 500-001-0 (NLP). Het staat vermeld in de kolom „EG-nummer”.
CAS-nummer:
Het CAS-nummer (het nummer van de Chemical Abstracts Service) wordt vermeld om identificatie van de stof te vergemakkelijken.
Noten
De volledige tekst van de noten is te vinden in deel 1 van bijlage VI bij Verordening (EG) nr. 1272/2008.
De voor deze verordening van toepassing zijnde noten zijn:
```

### eu-reach-regulation-1907-2006 p-68ce7d4b9541d89bf537a728 (cited by lk-48bd0e71-b67d-49fa-98a3-de47712d65d4, lk-f52c9128-6e8d-4c45-8847-1da915c0bb03)

```text
Noot A
Onverminderd artikel 17, lid 2, van Verordening (EG) nr. 1272/2008 moet op het etiket als naam van de stof een van de benamingen uit deel 3 van bijlage VI bij die verordening worden gebruikt.
In dat deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier die de stof in de handel brengt, op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4 van bijlage VI bij Verordening (EG) nr. 1272/2008.
▼M14
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
▼M5
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren in de handel worden gebracht.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm in de handel gebracht. In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier die een dergelijke stof in de handel brengt, op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
Noot J
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot K
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent buta-1,3-dieen (EG-nr. 203-450-8) bevat.
Noot L:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346.
Noot M:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,005 gewichtsprocent benzo[a]pyreen (EG-nr. 200-028-5) bevat.
```

### eu-reach-regulation-1907-2006 p-8cca7611dc25f0337878d39b (context by lk-48bd0e71-b67d-49fa-98a3-de47712d65d4)

```text
Noot N:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is.
Noot P:
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot R:
Indeling als kankerverwekkend is niet noodzakelijk voor vezels waarvan de naar de lengte gewogen meetkundig gemiddelde diameter, minus tweemaal de standaardfout, groter is dan 6 μm.
▼C1
Aanhangsel 1
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1A
▼C1
Stoffen
Catalogus-nummer
EG-nummer
CAS-nummer
Nota’s
Chroom (VI) trioxide
024-001-00-0
215-607-8
1333-82-0
```

### eu-reach-regulation-1907-2006 p-e33c728e8a70ef1a66119cc8 (cited by lk-5bd0a0a9-6d3e-454c-8556-c68c2d9962e1, lk-5d35064e-2b47-4a05-acf5-fdb41a622858)

```text
c) synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen.
6. Punt 1 is als volgt van toepassing op de volgende vormen van gebruik:
a) met ingang van 17 oktober 2029 voor synthetische polymeermicrodeeltjes voor gebruik bij de inkapseling van geurstoffen;
b) met ingang van 17 oktober 2027 voor “producten die worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), a), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder punt a) hierboven vallen of synthetische polymeermicrodeeltjes bevatten voor gebruik als schuurmiddel, d.w.z. om mee te exfoliëren, te polijsten of schoon te maken (“microkorrels”);
c) met ingang van 17 oktober 2035 voor lipproducten zoals gedefinieerd in punt 1), e), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, nagelproducten zoals gedefinieerd in punt 1), g), van de inleiding bij de bijlagen II tot en met VI bij die verordening, en make-upproducten die binnen het toepassingsgebied van die verordening vallen, tenzij die producten onder de punten a) of b) hierboven vallen of microkorrels bevatten;
d) met ingang van 17 oktober 2029 voor “producten die niet worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), b), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder de punten a) of c) hierboven vallen;
e) met ingang van 17 oktober 2028 voor detergentia, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EG) nr. 648/2004, boenwas, poetsmiddelen en luchtverzorgingsproducten, tenzij die producten onder punt a) hierboven vallen of microkorrels bevatten;
f) met ingang van 17 oktober 2029 voor “hulpmiddelen” binnen het toepassingsgebied van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28), tenzij die hulpmiddelen microkorrels bevatten;
g) met ingang van 17 oktober 2028 voor “bemestingsproducten”, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/1009, die niet binnen het toepassingsgebied van die verordening vallen;
h) met ingang van 17 oktober 2031 voor gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad (*29) en zaden die met dergelijke middelen zijn behandeld, en voor biociden zoals gedefinieerd in artikel 3, lid 1, punt a), van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23);
i) met ingang van 17 oktober 2028 voor producten voor landbouw- en tuinbouwtoepassingen die niet onder de punten g) of h) vallen;
j) met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren.
7. Met ingang van 17 oktober 2025 verstrekken leveranciers van synthetische polymeermicrodeeltjes als bedoeld in punt 4, a), de volgende informatie:
a) aanwijzingen voor het gebruik en de verwijdering waarin aan industriële downstreamgebruikers wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen;
b) de volgende verklaring: “De geleverde synthetische polymeermicrodeeltjes zijn onderworpen aan de voorwaarden zoals vastgesteld in vermelding 78 van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad.”;
c) de informatie over de hoeveelheid of, in voorkomend geval, de concentratie van synthetische polymeermicrodeeltjes in de stof of het mengsel;
d) algemene informatie over de identiteit van de polymeren in de stof of het mengsel die fabrikanten, industriële downstreamgebruikers en andere leveranciers in staat stelt te voldoen aan hun verplichtingen uit hoofde van de punten 11 en 12.
8. Met ingang van 17 oktober 2026 voor leveranciers van de in punt 4, e), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, en met ingang van 17 oktober 2025 voor leveranciers van de in punt 4, d), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten, verstrekken de genoemde leveranciers aanwijzingen voor het gebruik en de verwijdering waarin aan professionele gebruikers en het grote publiek wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen.
9. Van 17 oktober 2031 tot 16 oktober 2035 verstrekken leveranciers van de in punt 6, c), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, de volgende verklaring: “Dit product bevat microplastics.”. Op producten die vóór 17 oktober 2031 in de handel zijn gebracht, hoeft die verklaring echter niet te worden weergegeven tot 17 december 2031.
10. De tekst of de pictogrammen worden aangebracht op het etiket, de verpakking of de bijsluiter van de producten die synthetische polymeermicrodeeltjes bevatten of, wat de informatie in lid 7 betreft, op het veiligheidsinformatieblad. Naast de tekst of pictogrammen kunnen leveranciers een digitaal instrument aanbieden dat toegang geeft tot een elektronische versie van die informatie.
```

### eu-reach-regulation-1907-2006 p-27ef2485901c509918e177bb (cited by lk-5bd0a0a9-6d3e-454c-8556-c68c2d9962e1, lk-5d35064e-2b47-4a05-acf5-fdb41a622858)

```text
Indien overeenkomstig de punten 7, 8 en 9 aanwijzingen voor het gebruik en de verwijdering worden verstrekt in de vorm van een tekst, moeten deze worden opgesteld in de officiële talen van de lidstaten waar de stof of het mengsel in de handel wordt gebracht, tenzij de betrokken lidstaten anders bepalen.
11. Met ingang van 2026, voor fabrikanten en industriële downstreamgebruikers van synthetische polymeermicrodeeltjes in de vorm van pellets, vlokken en poeders die als grondstof voor de productie van kunststoffen op industrielocaties worden gebruikt, en, met ingang van 2027, voor andere fabrikanten van synthetische polymeermicrodeeltjes en andere industriële downstreamgebruikers die synthetische polymeermicrodeeltjes op industrielocaties gebruiken, dienen de genoemde fabrikanten uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van het gebruik van synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar;
b) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, algemene informatie over de identiteit van de gebruikte polymeren;
c) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, a), vastgestelde afwijking.
12. Met ingang van 2027 dienen leveranciers van de in punt 4, b), d) en e), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten en die voor het eerst in de handel worden gebracht voor professionele gebruikers en het grote publiek, uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar in de handel zijn gebracht;
b) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, algemene informatie over de identiteit van de polymeren die in het voorafgaande kalenderjaar in de handel zijn gebracht;
c) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, b), d) of e), of punt 5, a), b) of c), vastgestelde afwijking of afwijkingen.
13. Het Agentschap stelt de krachtens de punten 11 en 12 ingediende informatie ter beschikking van de lidstaten.
14. Fabrikanten en industriële downstreamgebruikers van producten die synthetische polymeermicrodeeltjes bevatten, verstrekken aan de bevoegde autoriteiten op hun verzoek specifieke informatie over de identiteit van de polymeren die onder deze vermelding vallen en over de functie van die polymeren in de producten. De specifieke informatie over de identiteit van de polymeren moet toereikend zijn om polymeren ondubbelzinnig te identificeren en omvat ten minste de in de punten 2.1 tot en met 2.2.3 en de punten 2.3.5, 2.3.6 en 2.3.7 van bijlage VI bedoelde informatie bevatten, indien van toepassing.
Indien de informatie niet beschikbaar is voor industriële downstreamgebruikers, vragen zij deze binnen zeven dagen na ontvangst van het verzoek van de bevoegde autoriteiten op bij hun leverancier en stellen zij de autoriteiten onverwijld in kennis van het feit dat zij de informatie hebben opgevraagd.
Na ontvangst van het in de tweede alinea bedoelde verzoek verstrekken de leveranciers de gevraagde informatie binnen 30 dagen aan de industriële downstreamgebruiker of rechtstreeks aan de bevoegde autoriteit die erom had verzocht.
Wanneer de leverancier de informatie aan de industriële downstreamgebruiker verstrekt, zendt de industriële downstreamgebruiker die informatie onverwijld door naar de bevoegde autoriteiten.
Wanneer de leverancier de informatie rechtstreeks aan de autoriteiten verstrekt, stelt hij de betrokken industriële downstreamgebruiker daarvan onverwijld in kennis.
15. Fabrikanten, importeurs en industriële downstreamgebruikers van producten die polymeren bevatten waarvan wordt beweerd dat zij wegens de afbreekbaarheid of oplosbaarheid ervan zijn uitgesloten van de indeling als synthetische polymeermicrodeeltjes, verstrekken de bevoegde autoriteiten op hun verzoek onverwijld informatie waaruit blijkt dat die polymeren afbreekbaar zijn overeenkomstig aanhangsel 15 of oplosbaar zijn overeenkomstig aanhangsel 16, naargelang het geval.
16. Punt 1 is niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes, als zodanig of in mengsels, die vóór 17 oktober 2023 in de handel zijn gebracht.
De eerste alinea is echter niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes voor de in punt 6 vermelde toepassingen.
```

### eu-reach-regulation-1907-2006 p-0e4b6e673b317d4aebb66fb7 (context by lk-5bd0a0a9-6d3e-454c-8556-c68c2d9962e1)

```text
▼M78
79. Undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen:
a) met een lineaire of vertakte perfluoropentylgroep met de formule C5F11-, die rechtstreeks met een ander koolstofatoom verbonden is, als een van de structurele elementen, of
b) met een lineaire of vertakte perfluorhexylgroep met de formule C6F13-.
De volgende stoffen zijn van deze omschrijving uitgesloten:
a) C6F14;
b) C6F13-C(=O)OH, C6F13-C(=O)O-X′ or C6F13-CF2-X′ (waarbij X′ = eender welke groep, met inbegrip van zouten);
c) alle stoffen met een perfluoralkylgroep met de formule C6F13-, die rechtstreeks met een zuurstofatoom in een van de niet-eindstandige koolstofatomen zijn verbonden.
1. Mogen vanaf 10 oktober 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in:
a) textiel, leder, bont en huiden in kledingstukken en -accessoires voor het grote publiek;
b) schoeisel voor het grote publiek;
c) papier en karton dat wordt gebruikt als met levensmiddelen in contact komend materiaal, binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004;
d) mengsels voor het grote publiek;
e) cosmetische producten zoals gedefinieerd in artikel 2, lid 1, punt a), van Verordening (EG) nr. 1223/2009.
2. Mogen vanaf 10 oktober 2027 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in textiel, leder, bont en huiden, met uitzondering van kleding en aanverwante accessoires als bedoeld in lid 1, voor het grote publiek.
3. De leden 1 en 2 zijn niet van toepassing op:
a) persoonlijke beschermingsmiddelen die bedoeld zijn om gebruikers te beschermen tegen risico’s die binnen het toepassingsgebied van risicocategorie III, punten a), c) tot en met f), h) en l), van bijlage I bij Verordening (EU) 2016/425 vallen;
b) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
c) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/746 vallen;
d) textiel dat als bouwtextiel wordt gebruikt.
```

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (cited by lk-5d35064e-2b47-4a05-acf5-fdb41a622858, lk-aa7b0e32-5622-4c61-a901-a426bfdec102)

```text
2. Mogen na 6 augustus 2027 niet in de handel worden gebracht in wegvoertuigen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde in het interieur van die voertuigen hoger is dan 0,062 mg/m3.
De eerste alinea is niet van toepassing op:
a) wegvoertuigen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij de formaldehydeconcentratie in het interieur van die voertuigen leidt tot blootstelling van het grote publiek;
b) tweedehandsvoertuigen.
▼M75
78. Synthetische polymeermicrodeeltjes:
vaste polymeren die aan beide volgende voorwaarden voldoen:
a) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;
b) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:
i) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;
ii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3.
De volgende polymeren zijn van deze omschrijving uitgesloten:
a) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;
b) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;
c) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;
d) polymeren zonder koolstofatomen in hun chemische structuur.
1. ►C14 Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer. ◄
2. Voor de toepassing van deze vermelding wordt verstaan onder:
a) “deeltje”: een miniem stukje materiaal, met uitzondering van afzonderlijke moleculen, met afgebakende fysieke grenzen;
b) “vaste stof”: een stof of mengsel anders dan een vloeistof of een gas;
```

### eu-reach-regulation-1907-2006 p-123c1935d833eee4dae1289c (cited by lk-5d35064e-2b47-4a05-acf5-fdb41a622858, lk-aa7b0e32-5622-4c61-a901-a426bfdec102)

```text
c) “gas”: een stof die of een mengsel dat bij 50 °C een (absolute) dampspanning van meer dan 300 kPa heeft, of volledig gasvormig is bij 20 °C en een standaarddruk van 101,3 kPa;
d) “vloeistof”: een stof die of een mengsel dat aan een van de volgende voorwaarden voldoet:
i) de stof of het mengsel heeft bij 50 °C een dampspanning van ten hoogste 300 kPa, is niet volledig gasvormig bij 20 °C en een standaarddruk van 101,3 kPa en heeft een smeltpunt of beginsmeltpunt van 20 °C of minder bij een standaarddruk van 101,3 kPa;
ii) de stof of het mengsel voldoet aan de criteria van norm D4359-90 (standaardtestmethode om te bepalen of een materiaal een vloeistof of een vaste stof is) van de ASTM (American Society for Testing and Materials);
iii) de stof of het mengsel voldoet aan de vloeibaarheidstest (penetrometertest) zoals beschreven in deel 2, hoofdstuk 2.3.4, van bijlage A bij de op 30 september 1957 te Genève gesloten Europese Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR);
e) “make-upproduct”: elke stof die of elk mengsel dat bestemd is om in contact te worden gebracht met specifieke uiterlijke delen van het menselijke lichaam, namelijk de opperhuid, de wenkbrauwen en de wimpers, met als enige of voornaamste doel om het voorkomen daarvan te wijzigen.
3. Indien de concentratie van de synthetische polymeermicrodeeltjes waarop deze vermelding betrekking heeft, niet met behulp van de beschikbare analysemethoden of de begeleidende documentatie kan worden vastgesteld om na te gaan of aan de in punt 1 bedoelde concentratiegrens wordt voldaan, worden alleen deeltjes van ten minste de volgende grootte in aanmerking genomen:
a) 0,1 μm voor elke afmeting, voor deeltjes waarvan alle afmetingen gelijk zijn aan of kleiner zijn dan 5 mm;
b) 0,3 μm in de lengte, voor deeltjes met een lengte gelijk aan of kleiner dan 15 mm en een lengte-diameterverhouding van meer dan 3.
4. Punt 1 is niet van toepassing op het in de handel brengen van:
a) ►C14 synthetische polymeermicrodeeltjes, als zodanig of in mengsels, bestemd om te worden gebruikt op industrielocaties; ◄ ►M85
b) “geneesmiddelen” zoals gedefinieerd in Richtlijn 2001/83/EG+ of “diergeneesmiddelen” zoals gedefinieerd in Verordening (EU) 2019/6; (*25) ◄
c) EU-bemestingsproducten die binnen het toepassingsgebied van Verordening (EU) 2019/1009 van het Europees Parlement en de Raad (*25) vallen;
d) levensmiddelenadditieven die binnen het toepassingsgebied van Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad (*26) vallen;
e) hulpmiddelen voor in-vitrodiagnostiek, met inbegrip van hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) vallen;
f) levensmiddelen in de zin van artikel 2 van Verordening (EG) nr. 178/2002 die niet onder punt d) van dit punt vallen, en diervoeders zoals gedefinieerd in artikel 3, punt 4, van die verordening; ►M85
g) synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder; ◄
5. ►C14 Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels: ◄
a) synthetische polymeermicrodeeltjes die met technische middelen zijn ingesloten, zodat het vrijkomen ervan in het milieu bij gebruik overeenkomstig de gebruiksaanwijzing tijdens het beoogde eindgebruik worden voorkomen;
b) synthetische polymeermicrodeeltjes waarvan de fysische eigenschappen tijdens het beoogde eindgebruik permanent zodanig zijn gewijzigd dat het polymeer niet langer onder het toepassingsgebied van deze vermelding valt;
```

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (cited by lk-6b23d42e-012d-4c50-a1dd-2dad5f74db44, lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
a) alle vaartuigen, ongeacht hun lengte, bedoeld voor gebruik op volle zee, in kustgebieden, in estuaria, op binnenwateren of op meren;
b) fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
c) alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
3. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water. ►M6
4. Trigesubstitueerde organische tinverbindingen:
a) Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 juli 2010 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
5. Dibutyltin (DBT)-verbindingen:
a) Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen en mengsels die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
c) Bij wijze van afwijking zijn de punten a) en b) tot 1 januari 2015 niet van toepassing op de volgende voorwerpen en mengsels bestemd voor levering aan het grote publiek:
— eencomponent- en tweecomponentenkamertemperatuurvulcanisatiekit (RTV-1- en RTV-2-kit) en kleefstoffen,
— verf en coatings die DBT-verbindingen als katalysator bevatten, wanneer toegepast op voorwerpen,
— profielen van zachte polyvinylchloride (pvc), op zich alleen of gecoëxtrudeerd met harde pvc,
— weefsels gecoat met pvc bevattende DBT-verbindingen als stabilisator, wanneer bedoeld voor toepassingen buitenshuis,
— regenwaterbuizen, afvoergoten en hulpstukken voor gebruik buiten, alsook dakbedekkings- en gevelbekledingsmateriaal.
d) Bij wijze van afwijking zijn de punten a) en b) niet van toepassing op materialen en voorwerpen die onder Verordening (EG) nr. 1935/2004 vallen.
6. Dioctyltin (DOT)-verbindingen:
a) Dioctyltin (DOT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in de volgende voorwerpen, bestemd voor levering aan of gebruik door het grote publiek, wanneer de concentratie in het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin:
— textielartikelen bestemd om in aanraking te komen met de huid,
```

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (cited by lk-6b23d42e-012d-4c50-a1dd-2dad5f74db44, lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
```

### eu-reach-regulation-1907-2006 p-a39340826c54d108933b61c5 (context by lk-6b23d42e-012d-4c50-a1dd-2dad5f74db44)

```text
— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]
— polyurethaan (PUR) [3909 50]
— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]
— celluloseacetaat (CA) [3912 11]
— celluloseacetaatbutyraat (CAB) [3912 11]
— epoxyharsen [3907 30]
— melamineformaldehydeharsen (MF) [3909 20]
— ureumformaldehydeharsen (UF) [3909 10]
— onverzadigde polyesters (UP) [3907 91]
— polyethyleentereftalaat (pet) [3907 60]
— polybutyleentereftalaat (PBT)
— kristallijn/standaard polystyreen [3903 11]
— acrylonitril-methylmethacrylaat (AMMA)
— vernet polyethyleen (VPE)
— slag-/schokvast polystyreen
— polypropyleen (PP) [3902 10]
Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof.
De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht.
De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten.
Uiterlijk op 19 november 2012 zal de Commissie het Europees Agentschap voor chemische stoffen overeenkomstig artikel 69 verzoeken een dossier overeenkomstig de voorschriften van bijlage XV samen te stellen om te beoordelen of het gebruik van cadmium en cadmiumverbindingen in andere kunststoffen dan die welke in punt 1 zijn vermeld, moet worden beperkt. ►M35
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (context by lk-8d942c69-f078-437f-90b2-a2e4adebe345, lk-b97afcc0-c648-45ab-805f-ec4470ff4887, lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (cited by lk-8d942c69-f078-437f-90b2-a2e4adebe345, lk-b97afcc0-c648-45ab-805f-ec4470ff4887, lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-ef6554e9eb4b976cda3379ce (context by lk-8d942c69-f078-437f-90b2-a2e4adebe345, lk-b97afcc0-c648-45ab-805f-ec4470ff4887, lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130)

```text
EG-nr. 247-714-0
inclusief de volgende afzonderlijke isomeren:
a) 4,4’-methyleendifenyldiisocyanaat:
CAS-nr. 101-68-8
EG-nr. 202-966-0
b) 2,4’-methyleendifenyldiisocyanaat:
CAS-nr. 5873-54-1
EG-nr. 227-534-9
c) 2,2’-methyleendifenyldiisocyanaat:
CAS-nr. 2536-05-2
EG-nr. 219-799-4 ◄
1. Mag na 27 december 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van mengsels die bestemd zijn voor levering aan het grote publiek, tenzij de leveranciers er vóór het in de handel brengen voor zorgen dat de verpakking:
a) beschermende handschoenen bevat die aan de vereisten van Richtlijn 89/686/EEG van de Raad (*9) voldoen;
b) onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels voorzien is van de volgende, zichtbare, leesbare en onuitwisbare vermelding:
„— Bij personen die al voor diisocyanaten gesensibiliseerd zijn, kunnen bij gebruik van dit product allergische reacties optreden.
— Personen die lijden aan astma, eczeem of huidproblemen, moeten contact met dit product, inclusief huidcontact, vermijden.
— Dit product niet bij slechte ventilatie gebruiken, tenzij een beschermend masker met een geschikte gasfilter (type A1 overeenkomstig norm EN 14387) wordt gedragen.”
2. Punt 1, onder a), geldt niet voor smeltlijmen.
57. Cyclohexaan
CAS-nr. 110-82-7
```

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-8e1042f1-cda8-4efb-abe6-a29e57be225d)

```text
b) het onderhoud van installaties en apparaten die op 18 juni 1994 reeds in een lidstaat in bedrijf waren.
Voor de toepassing van punt a) mogen de lidstaten ter wille van de bescherming van de gezondheid en het milieu het gebruik op hun grondgebied van deze installaties of apparaten vóór hun afdanking verbieden.
25. Monomethyldichloordifenylmethaan
Handelsnaam: Ugilec 121
Ugilec 21
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
26. Monomethyldibroomdifenylmethaan, broombenzylbroomtolueen, mengsel van isomeren
Handelsnaam: DBBT
CAS-nr. 99688-47-8
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
27. Nikkel
CAS-nr. 7440-02-0
EG-nr. 231-111-4 en nikkelverbindingen
1. Mogen niet worden gebruikt:
a) in staafjes die in gaatjes in de oren en in andere delen van het menselijke lichaam worden geplaatst, tenzij de hoeveelheid nikkel die uit dergelijke staafjes vrijkomt, niet groter is dan 0,2 μg/cm2/week (migratielimiet);
b) in voorwerpen bestemd om in direct en langdurig contact met de huid te komen, zoals:
— oorbellen,
— halskettingen, armbanden en kettingen, enkelringen en vingerringen,
```

### eu-reach-regulation-1907-2006 p-2f0deba64ba7d009ad29073c (cited by lk-8e1042f1-cda8-4efb-abe6-a29e57be225d, lk-e14ec01d-63b6-4e16-a630-0209c7e02c05)

```text
— armbandhorlogekasten, horlogebanden en -sluitingen,
— drukknopen, sluitingen, klinknagels, ritssluitingen en metalen merktekens, wanneer deze in kleding worden gebruikt,
indien de hoeveelheid nikkel die vrijkomt uit delen van deze voorwerpen die in direct en langdurig contact met de huid komen, groter is dan 0,5 μg/cm2/week;
c) in voorwerpen zoals de onder b) genoemde, wanneer deze een niet-nikkelen coating hebben, tenzij deze coating voldoende is om ervoor te zorgen dat de hoeveelheid nikkel die vrijkomt uit de delen van dergelijke voorwerpen die in direct en langdurig contact met de huid komen, niet groter is dan 0,5 μg/cm2/week gedurende een periode van ten minste twee jaar van normaal gebruik van het voorwerp.
2. Voorwerpen die onder punt 1 vallen, mogen niet in de handel worden gebracht tenzij zij voldoen aan de in dat punt genoemde voorschriften.
3. De door het Europees Comité voor Normalisatie (CEN) vastgestelde normen worden gebruikt als testmethoden om aan te tonen dat voorwerpen aan de punten 1 en 2 voldoen.
►M49 28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen.
29. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als in geslachtscellen mutagene stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 3 of 4 zijn opgenomen.
30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen. ◄
Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 28 tot en met 30 van toepassing:
1. Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen, of
— in mengsels,
voor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:
— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,
►M3
— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.
◄
Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
```

### eu-reach-regulation-1907-2006 p-fcb72f4013916f2e350f5bdb (cited by lk-8e1042f1-cda8-4efb-abe6-a29e57be225d, lk-e14ec01d-63b6-4e16-a630-0209c7e02c05)

```text
„Uitsluitend voor gebruik door professionele gebruiker”.
2. Punt 1 is echter niet van toepassing op:
a) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;
b) cosmetische producten in de zin van Richtlijn 76/768/EEG;
c) de volgende brandstoffen en olieproducten:
— brandstoffen als bedoeld in Richtlijn 98/70/EG,
— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,
— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);
►M3
d) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14
e) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61
f) hulpmiddelen die onder Verordening (EU) 2017/745 vallen. ◄
31.
a) Creosoot; benzol-wasolie
CAS-nr. 8001-58-9
EG-nr. 232-287-5
b) Creosootolie; benzol-wasolie
CAS-nr. 61789-28-4
EG-nr. 263-047-8
c) Destillaten (koolteer), naftaleenoliën; naftaleenolie
```

### eu-reach-regulation-1907-2006 p-b45e56f81d512582bf34cd0d (context by lk-9d5a5bc4-bc70-4087-af8a-e2347d093ef4, lk-b3f0b139-a40d-4c11-b64b-d9d5530f48cd)

```text
in de vorm zoals die in de handel wordt gebracht;
—
in de vorm van een geïsoleerde coating;
—
in de vorm zoals die in de handel wordt gebracht, waarbij de organische kern van het materiaal wordt vervangen door een inert materiaal zoals glas.
Het testmateriaal moet een dikte hebben die vergelijkbaar is met die van de vaste polymeercoating van het deeltje zoals dat in de handel wordt gebracht. Wanneer de afbraak wordt beoordeeld ten opzichte van een referentiemateriaal, zoals bedoeld in punt 1.4.3, moeten de vorm, de grootte en het oppervlak van het referentiemateriaal vergelijkbaar zijn met die van het testmateriaal.
Wanneer het testmateriaal meer dan één polymeer bevat en er testmethoden van de groepen 1, 2 of 3 worden gebruikt om de afbraak aan te tonen, moet de afbraak van elk van de polymeren op een van de volgende wijzen worden aangetoond:
—
de afbraak van het testmateriaal en van elk polymeer in het testmateriaal afzonderlijk testen aan de hand van de in dit aanhangsel vastgestelde toegestane testmethoden en slagingscriteria;
—
de afbraak van het testmateriaal testen aan de hand van de in dit aanhangsel vastgestelde toegestane testmethoden en slagingscriteria, en tijdens het testen met een passend middel aantonen dat alle polymeren in het testmateriaal bijdragen tot de tijdens de tests waargenomen afbraak en dat elk polymeer voldoet aan de slagingscriteria voor de desbetreffende toegestane testmethode zoals in dit aanhangsel vastgesteld.
Indien het testmateriaal uit één polymeer bestaat, maar andere niet-polymere organische stoffen bevat in een concentratie van meer dan 10 gewichtsprocent van het testmateriaal, en er testmethoden van de groepen 1, 2 of 3 worden gebruikt om de afbraak aan te tonen, gelden de volgende voorwaarden:
—
de afbraak van het testmateriaal en van elk polymeer in het testmateriaal wordt afzonderlijk getest aan de hand van de in dit aanhangsel vastgestelde toegestane testmethoden en slagingscriteria;
—
de afbraak van het testmateriaal wordt getest aan de hand van de in dit aanhangsel vastgestelde toegestane testmethoden en slagingscriteria, en tijdens het testen wordt met een passend middel aangetoond dat het polymeer bijdraagt tot de tijdens de tests waargenomen afbraak van het testmateriaal en voldoet aan de slagingscriteria voor de desbetreffende toegestane testmethode zoals in dit aanhangsel vastgesteld.
Aanhangsel 16
Vermelding 78 — Regels voor het aantonen van de oplosbaarheid
In dit aanhangsel zijn de toegestane testmethoden en de testvoorwaarden opgenomen waarmee voor de toepassing van vermelding 78 kan worden aangetoond dat een polymeer oplosbaar is. De tests worden uitgevoerd door laboratoria die voldoen aan de beginselen van goede laboratoriumpraktijken van Richtlijn 2004/10/EG of aan andere internationale normen die door de Commissie of het Agentschap als gelijkwaardig zijn erkend, of die volgens ISO 17025 zijn geaccrediteerd.
Toegestane testmethoden:
```

### eu-reach-regulation-1907-2006 p-88cc053aced62055cc98f4f6 (cited by lk-9d5a5bc4-bc70-4087-af8a-e2347d093ef4)

```text
1.
OESO-richtsnoer 120
2.
OESO-richtsnoer 105
De test wordt uitgevoerd op een testmateriaal bestaande uit een polymeer dat of polymeren die deel uitmaken van deeltjes of daarop een continue oppervlaktecoating vormen (“polymeerdeeltjes”) die qua samenstelling, vorm, grootte en oppervlakte vergelijkbaar zijn met de polymeerdeeltjes in het product of, indien dit technisch niet haalbaar is, met de polymeerdeeltjes die worden verwijderd of die in het milieu vrijkomen.
In afwijking van de derde alinea wordt, voor polymeerdeeltjes die afmetingen van meer dan 0,25 mm in alle richtingen hebben of die een lengte-diameterverhouding van meer dan 3 hebben en langer zijn dan 0,25 mm, de grootte van de testen polymeerdeeltjes overeenkomstig OESO-richtsnoer 120 verminderd zodat de afmeting van het polymeerdeeltje in ten minste één richting, of, voor polymeerdeeltjes met een lengte-diameterverhouding van meer dan 3, de lengte van het polymeerdeeltje, tussen 0,125 en 0,25 mm ligt. Voor polymeerdeeltjes die naast een of meer polymeren ook anorganische stoffen bevatten, zoals polymeerdeeltjes die met anorganische stoffen zijn ingekapseld of polymeerdeeltjes waarbij een polymeer op een anorganische drager is geënt, volstaat het om aan te tonen dat het polymeer voldoet aan het slagingscriterium. Daartoe is het toegestaan de oplosbaarheid van het polymeer of de polymeren te testen vóór de vorming van de polymeerdeeltjes.
Voor de oplosbaarheidstest gelden de volgende voorwaarden:
—
temperatuur 20 °C
—
pH 7
—
dosering: 10 g/1 000 ml
—
duur van de test: 24 uur
Slagingscriterium: oplosbaarheid > 2 g/l.
( 1 ) PB L 159 van 29.6.1996, blz. 1.
( 2 ) PB L 114 van 27.4.2006, blz. 9.
( 3 ) PB L 183 van 29.6.1989, blz. 1. Richtlijn gewijzigd bij Verordening (EG) nr. 1882/2003 van het Europees Parlement en de Raad (PB L 289 van 31.10.2003, blz. 1).
( 4 ) PB L 257 van 10.10.1996, blz. 26. Richtlijn laatstelijk gewijzigd bij Verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad (PB L 33 van 4.2.2006, blz. 1).
```

### eu-reach-regulation-1907-2006 p-3d69fa381b01bfc97c710f11 (context by lk-9d5a5bc4-bc70-4087-af8a-e2347d093ef4)

```text
( 5 ) PB L 327 van 22.12.2000, blz. 1. Richtlijn gewijzigd bij Beschikking nr. 2455/2001/EG (PB L 331 van 15.12.2001, blz. 1).
( 6 ) PB L 311 van 28.11.2001, blz. 1. Richtlijn laatstelijk gewijzigd bij Richtlijn 2004/28/EG (PB L 136 van 30.4.2004, blz. 58).
( 7 ) PB L 311 van 28.11.2001, blz. 67. Richtlijn laatstelijk gewijzigd bij Verordening (EG) nr. 1901/2006 (PB L 378 van 27.12.2006, blz. 1).
( 8 ) PB L 40 van 11.2.1989, blz. 27. Richtlijn laatstelijk gewijzigd bij Verordening (EG) nr. 1882/2003.
( 9 ) PB L 184 van 15.7.1988, blz. 61. Richtlijn laatstelijk gewijzigd bij Verordening (EG) nr. 1882/2003.
( 10 ) PB L 84 van 27.3.1999, blz. 1. Beschikking laatstelijk gewijzigd bij Beschikking 2006/252/EG (PB L 91 van 29.3.2006, blz. 48).
( 11 ) PB L 268 van 18.10.2003, blz. 29. Verordening laatstelijk gewijzigd bij Verordening (EG) nr. 378/2005 van de Commissie (PB L 59 van 5.3.2005, blz. 8).
( 12 ) PB L 213 van 21.7.1982, blz. 8. Richtlijn laatstelijk gewijzigd bij Richtlijn 2004/116/EG van de Commissie (PB L 379 van 24.12.2004, blz. 81).
( 13 ) PB L 124 van 20.5.2003, blz. 36.
( 14 ) PB L 338 van 13.11.2004, blz. 4.
( 15 ) Richtlijn 91/414/EEG van de Raad van 15 juli 1991 betreffende het op de markt brengen van gewasbeschermingsmiddelen (PB L 230 van 19.8.1991, blz. 1). Richtlijn laatstelijk gewijzigd bij Richtlijn 2006/136/EG van de Commissie (PB L 349 van 12.12.2006, blz. 42).
( 16 ) Verordening (EEG) nr. 3600/92 van de Commissie van 11 december 1992 houdende bepalingen voor de uitvoering van de eerste fase van het werkprogramma als bedoeld in artikel 8, lid 2, van Richtlijn 91/414/EEG van de Raad betreffende het op de markt brengen van gewasbeschermingsmiddelen (PB L 366 van 15.12.1992, blz. 10). Verordening laatstelijk gewijzigd bij Verordening (EG) nr. 2266/2000 (PB L 259 van 13.10.2000, blz. 27).
( 17 ) Verordening (EG) nr. 703/2001 van de Commissie van 6 april 2001 houdende vaststelling van de in de tweede fase van het werkprogramma als bedoeld in artikel 8, lid 2, van Richtlijn 91/414/EEG van de Raad te beoordelen werkzame stoffen van gewasbeschermingsmiddelen en houdende herziening van de lijst van voor die stoffen als rapporteur aangewezen lidstaten (PB L 98 van 7.4.2001, blz. 6).
( 18 ) Verordening (EG) nr. 1490/2002 van de Commissie van 14 augustus 2002 houdende bepalingen voor de uitvoering van de derde fase van het werkprogramma zoals bedoeld in artikel 8, lid 2, van Richtlijn 91/414/EEG van de Raad (PB L 224 van 21.8.2002, blz. 23). Verordening laatstelijk gewijzigd bij Verordening (EG) nr. 1744/2004 van de Commissie (PB L 311 van 8.10.2004, blz. 23).
( 19 ) Beschikking 2003/565/EG van de Commissie van 25 juli 2003 houdende verlenging van de in artikel 8, lid 2, van Richtlijn 91/414/EEG van de Raad vastgestelde periode (PB L 192 van 31.7.2003, blz. 40).
( 20 ) PB L 123 van 24.4.1998, blz. 1. Richtlijn laatstelijk gewijzigd bij Richtlijn 2006/140/EG van de Commissie (PB L 414 van 30.12.2006, blz. 78).
( 21 ) PB L 307 van 24.11.2003, blz. 1. Verordening laatstelijk gewijzigd bij Verordening (EG) nr. 1849/2006 (PB L 355 van 15.12.2006, blz. 63).
( 22 ) PB L 350 van 28.12.1998, blz. 58. Richtlijn gewijzigd bij Verordening (EG) nr. 1882/2003.
( 23 ) PB L 189 van 20.7.1990, blz. 17. Richtlijn laatstelijk gewijzigd bij Verordening (EG) nr. 1882/2003.
( 24 ) PB L 169 van 12.7.1993, blz. 1. Richtlijn laatstelijk gewijzigd bij Verordening (EG) nr. 1882/2003.
```

### eu-reach-regulation-1907-2006 p-c835b1fff3ba2f0aa2765241 (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec102)

```text
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 12 december 2024 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij de rechtstreekse aanbrenging of de overbrenging van polyurethaancoating op textiel en papier of bij de productie van polyurethaanmembranen, en met ingang van 12 december 2025 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij het droog- en natspinnen van synthetische vezels.
▼M74
77. Formaldehyde
CAS-nr. 50-00-0
EG-nr. 200-001-8
en formaldehydeafgevende stoffen
1. Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:
a) 0,062 mg/m3 voor meubels en voorwerpen op houtbasis;
b) 0,080 mg/m3 voor andere voorwerpen dan meubels en voorwerpen op houtbasis.
De eerste alinea is niet van toepassing op:
a) voorwerpen waarin formaldehyde of formaldehydeafgevende stoffen van nature aanwezig zijn in de materialen waarvan die voorwerpen zijn gemaakt;
b) voorwerpen die uitsluitend bestemd zijn voor gebruik buitenhuis onder voorzienbare omstandigheden;
c) voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;
d) voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;
e) voorwerpen waarvoor de beperking van vermelding 72 geldt;
f) voorwerpen die biociden zijn, die onder het toepassingsgebied van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23) vallen;
g) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
h) persoonlijke beschermingsmiddelen die onder het toepassingsgebied van Verordening (EU) 2016/425 vallen;
i) voorwerpen die bestemd zijn om direct of indirect met levensmiddelen in contact te komen, en onder het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen;
j) tweedehandsartikelen.
```

### eu-reach-regulation-1907-2006 p-539a17e2a2a472051f5a97a5 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103, lk-cd74d802-8331-475d-98a7-a2843d4391a7)

```text
—
zo mogelijk vóór het zagen of boren bevochtigen;
—
afval bevochtigen, in een vat doen dat goed wordt gesloten en veilig verwijderen.
6.
De etikettering van een voor huishoudelijk gebruik bestemd voorwerp voor zover dat niet onder punt 5 valt, en bij het gebruik waarvan asbestvezels vrij kunnen komen, moet zo nodig het volgende veiligheidsvoorschrift vermelden: „in geval van slijtage vervangen”.
7.
De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht.
Aanhangsel 8
▼M5
Vermelding 43 — Azokleurstoffen — Lijst van aromatische amines
▼C1
Lijst van aromatische amines
CAS-nummer
Catalogusnummer
EG-nummer
Stoffen
1
92-67-1
612-072-00-6
```

### eu-reach-regulation-1907-2006 p-36e54ef6e6b115a963d8c2e1 (context by lk-b3f0b139-a40d-4c11-b64b-d9d5530f48cd)

```text
DegT50
≤ 202 dagen
DegT50
≤ 229 dagen
Voor niet in tabel A of tabel B vermelde werkingsperioden moeten de slagingscriteria worden berekend aan de hand van de hieronder aangegeven exponentiële afbraakformules.
Groep 4, T9 (bodem):
De beoogde afbraak over een periode van 24 maanden (TD24 m) wordt als volgt berekend:
TD24 m = 1 — exp(-λ*c*24)
Groep 4, T5 en T6 (oppervlaktewater)
De beoogde afbraak over een periode van zes maanden (TD6 m) wordt als volgt berekend:
TD6 m = 1 — exp(-λ*c*6)
Groep 5, T11 (bodem) en T13 (oppervlaktewater)
Voor groep 5-tests wordt de aan het einde van de testduur waargenomen halfwaardetijd (DegT50) als volgt berekend:
DegT50 = ln(2)/λ
waarbij:
c
het gemiddelde aantal dagen per maand is, berekend als:
c = 365,25/12
λ
de afbraaksnelheid is, berekend als:
```

### eu-reach-regulation-1907-2006 p-601b8133e150b6d31fbefa30 (cited by lk-b3f0b139-a40d-4c11-b64b-d9d5530f48cd)

```text
voor T9 en T11:
λΤ9/T11 = ln(0,1)/-t90,T9/T11
voor T5 en T6:
λΤ5/T6 = ln(0,1)/-t90,T5/T6
voor T13:
λΤ13 = ln(0,1)/-t90,T13
t
90
de 90 %-afbraaktijd is, berekend als:
voor T9 en T11:
t90,T9/T11 = c*(48 + WP)
voor T5 en T6:
t90,T5/T6 = c*(12 + WP)
voor T13:
t90,T13 = c*(16 + WP)
WPde werkingsperiode is, uitgedrukt in maanden.
3. Specifieke vereisten voor het bij afbreekbaarheidstests te gebruiken testmateriaal
De test wordt uitgevoerd op een testmateriaal bestaande uit een polymeer dat of polymeren die deel uitmaken van deeltjes of daarop een continue oppervlaktecoating vormen (“polymeerdeeltjes”) die qua samenstelling, vorm, grootte en oppervlakte vergelijkbaar zijn met de polymeerdeeltjes in het product of, indien dit technisch niet haalbaar is, met de polymeerdeeltjes die worden verwijderd of die in het milieu vrijkomen.
In afwijking van de eerste alinea mogen polymeren die voor inkapseling worden gebruikt, worden getest in een van de volgende vormen:
—
```

### eu-reach-regulation-1907-2006 p-3517239c8c1e7b9cf042cd96 (context by lk-bc9e56d7-cd5a-4e8d-a018-2f9fb16b2c18)

```text
Artikel 10
Voor registratie in te dienen informatie
Voor registratie als vereist bij artikel 6 of artikel 7, lid 1 of lid 5, moet de volgende informatie worden ingediend:
a)
een technisch dossier dat het volgende omvat:
i)
de identiteit van de fabrikant(en) of importeur(s) overeenkomstig punt 1 van bijlage VI;
ii)
de identiteit van de stof overeenkomstig punt 2 van bijlage VI;
iii)
informatie over de vervaardiging en het gebruik van de stof overeenkomstig punt 3 van bijlage VI; deze informatie betreft elk geïdentificeerd gebruik van de registrant. Indien de registrant zulks passend acht, kan deze informatie ook betrekking hebben op de relevante gebruiks- en blootstellingscategorieën;
iv)
de indeling en etikettering van de stof overeenkomstig punt 4 van bijlage VI;
v)
richtsnoeren voor een veilig gebruik van de stof overeenkomstig punt 5 van bijlage VI;
vi)
onderzoekssamenvattingen van de informatie die voortvloeit uit de toepassing van de bijlagen VII tot en met XI;
vii)
uitgebreide onderzoekssamenvattingen van de informatie die voortvloeit uit de toepassing van de bijlagen VII tot en met XI, indien vereist overeenkomstig bijlage I;
viii)
```

### eu-reach-regulation-1907-2006 p-af920052be182d22871e8c1d (cited by lk-bc9e56d7-cd5a-4e8d-a018-2f9fb16b2c18)

```text
gegevens waaruit blijkt welke van de overeenkomstig de punten iii), iv), vi) of vii), of onder b), ingediende informatie is beoordeeld door een door de fabrikant of importeur gekozen beoordelaar die over de noodzakelijke ervaring beschikt;
ix)
de in de lijsten van bijlagen IX en X opgenomen testvoorstellen;
x)
voor stoffen in hoeveelheden van 1 tot 10 ton, blootstellingsinformatie overeenkomstig punt 6 van bijlage VI;
xi)
een verzoek betreffende bepaalde in artikel 119, lid 2, bedoelde informatie die volgens de fabrikant of importeur niet op internet openbaar mag worden gemaakt overeenkomstig artikel 77, lid 2, onder e), met inbegrip van een verantwoording waarom openbaarmaking schadelijk zou kunnen zijn voor zijn belangen of die van enige andere betrokken partij.
Behoudens de gevallen bedoeld in artikel 25, lid 3, artikel 27, lid 6 en artikel 30, lid 3, is de registrant in het rechtmatige bezit van, of heeft hij toestemming om voor de registratie te verwijzen naar, het krachtens de punten vi) en vii) samengevatte volledige onderzoeksverslag;
b)
een chemischeveiligheidsrapport wanneer dat krachtens artikel 14 vereist is, volgens de indeling aangegeven in bijlage I. Indien de registrant zulks passend acht, kunnen de relevante paragrafen van dat rapport ook betrekking hebben op de relevante gebruiks- en blootstellingscategorieën.
```

### eu-reach-regulation-1907-2006 p-548d9f687863df2c5b660a89 (context by lk-bc9e56d7-cd5a-4e8d-a018-2f9fb16b2c18)

```text
Artikel 11
Gezamenlijke indiening van gegevens door meerdere registranten
1.
Wanneer een stof in de Gemeenschap door twee of meer fabrikanten zal worden vervaardigd en/of door twee of meer importeurs zal worden ingevoerd en/of registratieplichtig is in de zin van artikel 7, is het volgende van toepassing.
Behoudens lid 3, wordt de in artikel 10, onder a), iv), vi), vii) en ix), en in artikel 10, onder a), viii), vermelde informatie in eerste instantie ingediend door één registrant, die met de goedkeuring van de andere instemmende registrant(en) optreedt (hierna „de hoofdregistrant” genoemd).
Elke registrant dient daarna afzonderlijk de in artikel 10, onder a), i), ii), iii) en x), vermelde informatie in, alsmede een relevante opgave overeenkomstig artikel 10, onder a), viii).
De registranten kunnen zelf beslissen of zij de in artikel 10, onder a), v), en artikel 10, onder b), vermelde informatie en eventuele gegevens overeenkomstig artikel 10, onder a), viii), afzonderlijk indienen, dan wel een registrant deze informatie namens de anderen laten indienen.
2.
Elke registrant hoeft enkel aan lid 1 te voldoen voor in artikel 10, onder a), iv), vi), vii) en ix), vermelde gegevens die vereist zijn voor de registratie binnen zijn hoeveelheidsklasse overeenkomstig artikel 12.
3.
Een registrant kan de in artikel 10, onder a), iv), vi), vii) of ix), bedoelde informatie afzonderlijk indienen indien:
a)
het gezamenlijk indienen van deze informatie onevenredig duur zou uitvallen; of
b)
het gezamenlijk indienen zou leiden tot de vrijgave van informatie die hij als commercieel gevoelig beschouwt en er een grote kans bestaat dat deze vrijgave hem aanzienlijke commerciële schade berokkent; of
c)
hij met de hoofdregistrant van mening verschilt over de keuze van de informatie.
Indien de punten a), b) of c) van toepassing zijn, licht de registrant bij de indiening van het dossier toe waarom de kosten onevenredig zijn, waarom er een grote kans bestaat dat de vrijgave van informatie aanzienlijke commerciële schade berokkent dan wel de redenen voor het meningsverschil, naargelang het geval.
4.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
```

### eu-reach-regulation-1907-2006 p-ad8ba1eba00e2390191ca54a (context by lk-cd74d802-8331-475d-98a7-a2843d4391a7)

```text
202-177-1
bifenyl-4-ylamine
4-aminobifenyl xenylamine
2
92-87-5
612-042-00-2
202-199-1
benzidine
3
95-69-2
202-441-6
4-chloor-o-toluïdine
4
91-59-8
612-022-00-3
202-080-4
2-naftylamine
5
97-56-3
611-006-00-3
```

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (context by lk-d76f328b-1238-47d1-891f-89ff598e38f2)

```text
EG-nr. 203-400-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 1 gewichtsprocent of meer indien de stof of het mengsel in de handel is gebracht is om te worden gebruikt als of wordt gebruikt als luchtverfrisser of reukverdrijver in toiletten, huizen, kantoren of andere overdekte openbare ruimten.
▼M38
65. Anorganische ammoniumzouten
1. Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose, tenzij de ammoniakemissie uit deze mengsels of voorwerpen onder de in punt 4 gespecificeerde testvoorwaarden resulteert in een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume (2,12 mg/m3).
Een leverancier van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet de ontvanger of consument op de hoogte stellen van de maximaal toelaatbare belasting van het isolerende mengsel van cellulose, uitgedrukt in dikte en densiteit.
Een downstreamgebruiker van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet ervoor zorgen dat de door de leverancier meegedeelde maximaal toelaatbare belasting niet wordt overschreden.
2. Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose.
3. In het geval van een lidstaat die op 14 juli 2016 beschikt over voorlopige nationale maatregelen die krachtens artikel 129, lid 2, onder a), door de Commissie zijn goedgekeurd, zijn de bepalingen van de leden 1 en 2 met ingang van die datum van toepassing.
4. De naleving van de in punt 1, eerste alinea, gespecificeerde emissiegrenswaarde moet worden aangetoond overeenkomstig de technische specificatie CEN/TS 16516, met de volgende aanpassingen:
a) de duur van de test bedraagt ten minste 14 dagen, in plaats van 28 dagen;
b) gedurende de test moet de emissie van ammoniakgas ten minste een maal per dag worden gemeten;
c) de emissiegrenswaarde mag niet worden bereikt of overschreden voor elke tijdens de test verrichte meting;
d) de relatieve vochtigheid bedraagt 90 %, in plaats van 50 %;
e) er moet een geschikte methode voor het meten van de emissie van ammoniakgas worden gebruikt;
f) de belasting, uitgedrukt in dikte en densiteit, wordt geregistreerd gedurende de bemonstering van de te testen isolerende mengsels of voorwerpen van cellulose.
▼M40
66. Bisfenol A
CAS-nr. 80-05-7
EG-nr. 201-245-8
```

### eu-reach-regulation-1907-2006 p-593c7573af2755d518f22e1a (cited by lk-d76f328b-1238-47d1-891f-89ff598e38f2)

```text
Mag na 2 januari 2020 niet in de handel worden gebracht in thermisch papier in concentraties gelijk aan of groter dan 0,02 gewichtsprocent.
▼M61 —————
▼M66
68. Lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14-PFCA’s),
met inbegrip van zouten daarvan en alle combinaties van deze producten.
Aan C9-C14-PFCA verwante stoffen die een rechtstreeks met een ander koolstofatoom verbonden perfluorgroep met de formule CnF2n+1 hebben, waarbij n = 8, 9, 10, 11, 12 of 13, met inbegrip van de zouten en alle combinaties daarvan.
Aan C9-C14-PFCA verwante stoffen die geen rechtstreeks met een ander koolstofatoom verbonden perfluorgroep met de formule CnF2n+1 hebben, waarbij n = 9, 10, 11, 12, 13 of 14, als een van de structurele elementen, met inbegrip van de zouten en alle combinaties daarvan.
De volgende stoffen zijn van deze omschrijving uitgesloten:
— CnF2n+1-X, waarbij X = F, Cl, of Br
— waarbij n = 9, 10, 11, 12, 13 of 14, met inbegrip van combinaties daarvan;
— CnF2n+1-C(= O)OX' waarbij n> 13 en X' = elke groep, met inbegrip van zouten.
______________________________
1. Mogen vanaf 25 februari 2023 niet worden vervaardigd of in de handel worden gebracht als stoffen als zodanig.
2. Mogen vanaf 25 februari 2023 niet worden gebruikt of in de handel worden gebracht in:
a) een andere stof, als bestanddeel;
b) een mengsel;
c) een voorwerp,
tenzij de concentratie in de stof, het mengsel of het voorwerp lager is dan 25 ppb voor de som van C9-C14-PFCA’s en zouten daarvan of 260 ppb voor de som van aanverwante stoffen.
3. In afwijking van punt 2 bedraagt de maximumconcentratie 10 ppm voor de som van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen, wanneer zij aanwezig zijn in een stof die als een vervoerd geïsoleerd tussenproduct wordt gebruikt, mits aan de voorwaarden van artikel 18, lid 4, punten a) tot en met f), van deze verordening is voldaan voor de vervaardiging van fluorchemicaliën met een perfluorkoolstofketen van ten hoogste zes atomen. De Commissie evalueert deze maximumconcentratie uiterlijk op 25 augustus 2023.
4. Punt 2 is van toepassing vanaf 4 juli 2023 op:
```

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context by lk-e14ec01d-63b6-4e16-a630-0209c7e02c05)

```text
CAS-nr. 84650-04-4
EG-nr. 283-484-8
d) Creosootolie, acenafteenfractie; benzol-wasolie
CAS-nr. 90640-84-9
EG-nr. 283-484-8EG-nr. 292-605-3
e) Destillaten (koolteer), bovenste; zware antraceenolie
CAS-nr. 65996-91-0
EG-nr. 266-026-1
f) Antraceenolie
CAS-nr. 90640-80-5
EG-nr. 292-602-7
g) Teerzuren, kool, ruw; ruwe fenolen
CAS-nr. 65996-85-2
EG-nr. 266-019-3
h) Creosoot, hout
CAS-nr. 8021-39-4
EG-nr. 232-419-1
i) Lagetemperatuurkoolteerolie, alkalische; extractieresiduen (kool), lagetemperatuurkoolteer-alkalische
CAS-nr. 122384-78-5
EG-nr. 310-191-5
```

### eu-reach-regulation-1907-2006 p-824673088abcc42e390eb13c (context by lk-e7729d27-cbda-4ea7-8cf4-8e563b8f56fb)

```text
Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 32 tot en met 38 van toepassing:
1. Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,
indien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel.
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van deze stoffen en van mengsels die deze stoffen in concentraties van 0,1 gewichtsprocent of meer bevatten, zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor gebruik in industriële installaties”.
Dit geldt echter niet voor:
a) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;
b) cosmetische producten in de zin van Richtlijn 76/768/EEG.
►M3
40. Stoffen die zijn ingedeeld als ontvlambare gassen van categorie 1 of 2, ontvlambare vloeistoffen van categorie 1, 2 of 3, ontvlambare vaste stoffen van categorie 1 of 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van categorie 1, 2 of 3, pyrofore vloeistoffen van categorie 1 of pyrofore vaste stoffen van categorie 1, ongeacht of zij in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen. ◄
1. Mogen niet als stof of in mengsels worden gebruikt in aerosolen die in de handel worden gebracht voor levering aan het grote publiek voor amusements- of decoratiedoeleinden, zoals:
— metaalglitter (hoofdzakelijk bedoeld als decoratieartikel);
— kunstsneeuw en -rijp (decoratieartikel);
— „scheetkussens” (fopartikel);
— „silly string” (schertsartikel);
— nepdrollen (fopartikel);
— feesttoeters (amusementsartikel);
— vlokken en schuim (decoratieartikel);
```

### eu-reach-regulation-1907-2006 p-849977615451b4d27b3eb68d (cited by lk-e7729d27-cbda-4ea7-8cf4-8e563b8f56fb)

```text
— imitatiespinnenwebben (fopartikel);
— stinkbommen (schertsartikel).
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van de bovenbedoelde aerosolen zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor professionele gebruikers”.
3. De punten 1 en 2 gelden echter niet voor aerosolen als bedoeld in artikel 8, lid 1 bis, van Richtlijn 75/324/EEG van de Raad (*2).
4. De in de punten 1 en 2 bedoelde aerosolen mogen niet in de handel worden gebracht, tenzij zij voldoen aan de in die punten genoemde voorschriften.
41. Hexachloorethaan
CAS-nr. 67-72-1
EG-nr. 200-666-4
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt bij de fabricage of bewerking van non-ferrometalen.
▼M21 —————
▼M5
43. Azokleurstoffen
1. Azokleurstoffen die door reductieve splitsing van een of meer azogroepen een of meer van de in aanhangsel 8 genoemde amines kunnen afgeven in aantoonbare concentraties, d.w.z. hoger dan 30 mg/kg (0,003 gewichtsprocent) in het voorwerp of in de geverfde onderdelen daarvan, bepaald volgens de in aanhangsel 10 vermelde testmethoden, mogen niet worden gebruikt in voorwerpen van textiel en leder die langdurig rechtstreeks in aanraking kunnen komen met de menselijke huid of mondholte, zoals:
— kleding, beddengoed, handdoeken, haarstukjes, pruiken, hoeden, luiers en andere toiletartikelen, slaapzakken;
— schoeisel, handschoenen, horlogebandjes, handtassen, portemonnees en portefeuilles, aktetassen, stoelbekleding en nektasjes;
— speelgoed van textiel of leder en speelgoed met kledingstukken van textiel of leder;
— garen en weefsels bestemd voor de eindgebruiker.
2. Voorts mogen de in punt 1 bedoelde voorwerpen van textiel en leder uitsluitend in de handel worden gebracht indien zij aan de in dat punt genoemde eisen voldoen.
3. Azokleurstoffen, vermeld in aanhangsel 9, „Lijst van azokleurstoffen”, mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent, indien de stof of het mengsel bestemd is voor het verven van voorwerpen van textiel en leder.
```

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (context by lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
— voor steunmuren;
— voor telefoon- en elektriciteitspalen;
— als ondergrondse dwarsliggers;
c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;
d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:
— voor de woningbouw, ongeacht het doel;
— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;
— in zee;
— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);
— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie.
5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur.
6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:
— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;
— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden.
7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht.
20. Organische tinverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide in los gebonden aangroeiwerende verf.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
```

### eu-reach-regulation-1907-2006 p-b1c7a86816d1cc0ee740a034 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb03)

```text
(*26)
Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake levensmiddelenadditieven (PB L 354 van 31.12.2008, blz. 16).
(*27)
Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176).
(*28)
Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
(*29)
Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad (PB L 309 van 24.11.2009, blz. 1).
(*30)
Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad van 30 november 2009 betreffende cosmetische producten (herschikking) (PB L 342 van 22.12.2009, blz. 59).
(*31)
Richtlijn 2012/18/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, houdende wijziging en vervolgens intrekking van Richtlijn 96/82/EG van de Raad (PB L 197 van 24.7.2012, blz. 1, ELI: http://data.europa.eu/eli/dir/2012/18/oj).
(*32)
Verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen (PB L 169 van 25.6.2019, blz. 45, ELI: http://data.europa.eu/eli/reg/2019/1021/oj).
(*33)
Verordening (EU) 2025/2509 van het Europees Parlement en de Raad van 26 november 2025 betreffende de veiligheid van speelgoed en tot intrekking van Richtlijn 2009/48/EG (PB L, 2025/2509, 12.12.2025, ELI: http://data.europa.eu/eli/reg/2025/2509/oj).
(*34)
Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG (PB L 151 van 14.6.2018, blz. 1, ELI: http://data.europa.eu/eli/reg/2018/858/oj).
▼C1
Aanhangsels 1 tot en met 6
```

