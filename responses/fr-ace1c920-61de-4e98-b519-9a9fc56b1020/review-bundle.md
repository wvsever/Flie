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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 5cc0c7c7153a51cbdadbfc6938545b43315a3a00"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 5cc0c7c7153a51cbdadbfc6938545b43315a3a00"
 }
]
```

## lk-0ab708f1-e3b9-4c69-a950-1358343f88ae

- inputSha256: `5a53ab4a0747b30852379d753f2c6d0750b433190375956ab8fb49d5f5dc0a29`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a7a92a8b7357a56d3b91b987 (context), eu-reach-regulation-1907-2006/p-e686d71f5593fea7c13c3ec6 (cited), eu-reach-regulation-1907-2006/p-734648b22cc37af92c773805 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ab708f1-e3b9-4c69-a950-1358343f88ae","kind":"obligation","title":"REACH Article 14(4) — additional assessment for specified hazards","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e686d71f5593fea7c13c3ec6","quote":"of na beoordeling als een PBT of zPzB wordt beschouwd, moet de veiligheidsbeoordeling tevens de volgende aanvullende stappen omvatten:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e686d71f5593fea7c13c3ec6","quote":"beoordeling van de blootstelling, inclusief de ontwikkeling van het (de) blootstellingsscenario('s) (of, in voorkomend geval, de vaststelling van de betrokken gebruiks- en blootstellingscategorie) en schatting van de blootstelling;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e686d71f5593fea7c13c3ec6","quote":"een risicokarakterisering."}],"actor":{"text":"Registrant performing an Article 14 chemical safety assessment.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include exposure assessment, relevant scenarios or categories, exposure estimation and risk characterisation when the specified hazard or PBT/vPvB trigger applies.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Assessment establishes PBT/vPvB status or classification within the hazard classes and categories listed in Article 14(4).","evidenceIds":["e1","e2","e3"]}],"limitations":["Read the complete list in Article 14(4) and its relationship to Annex I. The quoted PBT/vPvB trigger is not the only trigger.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-1361f75e-c60f-4a3c-9d47-b44cbc38b977

- inputSha256: `00b545350f2dcbda6a2cb2c7b539359ae503d4d4f19f9bf5c461031ce431eea1`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ce875b75d09eebce98114e0d (context), eu-reach-regulation-1907-2006/p-ef3d1ca12d04abe627d11629 (cited), eu-reach-regulation-1907-2006/p-7f46cf1fe7645ac8e995d519 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1361f75e-c60f-4a3c-9d47-b44cbc38b977","kind":"obligation","title":"REACH Article 127 — enforcement reporting by Member States","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ef3d1ca12d04abe627d11629","quote":"Het in artikel 117, lid 1, bedoelde verslag bevat, met betrekking tot de handhaving, de resultaten van de officiële inspecties, het uitgevoerde toezicht, de vastgestelde sancties en de overige maatregelen die in de voorgaande verslagperiode overeenkomstig de artikelen 125 en 126 zijn genomen."}],"actor":{"text":"Member State preparing the Article 117(1) report.","evidenceIds":["e1"]},"action":{"text":"Include official inspection, monitoring, sanction and other enforcement results from the preceding reporting period.","evidenceIds":["e1"]},"conditions":[{"text":"Report under Article 117(1); measures under Articles 125 and 126.","evidenceIds":["e1"]}],"limitations":["Institutional reporting only; check Article 117 for frequency. No reporting duty on a construction company is inferred.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-26710c3b-33f2-4c30-8f47-5c62503ad74b

- inputSha256: `c0f5efc9fd60879108723a9f2bd4b404e76113870011189390cfffd232025190`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e686d71f5593fea7c13c3ec6 (context), eu-reach-regulation-1907-2006/p-734648b22cc37af92c773805 (cited), eu-reach-regulation-1907-2006/p-836c0bba65bc3ee21f898de2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-26710c3b-33f2-4c30-8f47-5c62503ad74b","kind":"obligation","title":"REACH Article 14(6) — registrant risk management measures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-734648b22cc37af92c773805","quote":"De registrant stelt passende maatregelen vast om de bij de chemischeveiligheidsbeoordeling geconstateerde risico's afdoende te beheersen en past die maatregelen toe en beveelt die aan, indien dat passend is, in de veiligheidsinformatiebladen die hij overeenkomstig artikel 31 verstrekt."}],"actor":{"text":"Registrant conducting a chemical safety assessment.","evidenceIds":["e1"]},"action":{"text":"Identify and apply adequate risk-management measures and recommend them in Article 31 safety data sheets where appropriate.","evidenceIds":["e1"]},"conditions":[{"text":"Risks identified by the chemical safety assessment.","evidenceIds":["e1"]}],"limitations":["Distinguish registrant duties from downstream-user Article 37 duties and employer workplace obligations.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-2c7af1a0-3463-4f20-a685-7f819b6e4a4b

- inputSha256: `8be2e7d0ed339b320c5faf990e783f9450c8baf5f8db07b9ece1c662a473731c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-720050bebbeb8c179b77d97e (context), eu-reach-regulation-1907-2006/p-a7a92a8b7357a56d3b91b987 (cited), eu-reach-regulation-1907-2006/p-e686d71f5593fea7c13c3ec6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c7af1a0-3463-4f20-a685-7f819b6e4a4b","kind":"obligation","title":"REACH Article 14(1) — chemical safety assessment tonnage trigger","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7a92a8b7357a56d3b91b987","quote":"Onverminderd artikel 4 van Richtlijn 98/24/EG moet voor elke volgens dit hoofdstuk registratieplichtige stof in hoeveelheden van 10 ton of meer per jaar per registrant een chemischeveiligheidsbeoordeling worden uitgevoerd en een chemischeveiligheidsrapport worden opgesteld."}],"actor":{"text":"Registrant of a substance subject to registration under the chapter.","evidenceIds":["e1"]},"action":{"text":"Perform a chemical safety assessment and prepare a chemical safety report.","evidenceIds":["e1"]},"conditions":[{"text":"Substance subject to registration under the chapter.","evidenceIds":["e1"]}],"quantities":[{"text":"10 tonnes or more annually per registrant.","evidenceIds":["e1"]}],"limitations":["Article 14(2) contains mixture concentration exemptions. Check the occupational safety directive separately.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-2d709c33-eac0-4b82-9a9d-bd1f6efdb683

- inputSha256: `775ebe3559ab75a797977166941ca71571ba668da1e19cce1c3efe3c4bb7a9af`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-71887bf5894e488840a8860b (context), eu-reach-regulation-1907-2006/p-0414450a9dcf1dbda58be7dc (cited), eu-reach-regulation-1907-2006/p-b6616d289fd5bbfc9671cb69 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d709c33-eac0-4b82-9a9d-bd1f6efdb683","kind":"obligation","title":"REACH Article 18(3) — Annex VII information above 1000 tonnes","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0414450a9dcf1dbda58be7dc","quote":"Voor de registratie van een vervoerd geïsoleerd tussenproduct in hoeveelheden van meer dan 1 000 ton per jaar per fabrikant of importeur, moet naast de overeenkomstig lid 2 vereiste informatie de in bijlage VII vermelde informatie worden ingediend."}],"actor":{"text":"Manufacturer or importer registering a transported isolated intermediate.","evidenceIds":["e1"]},"action":{"text":"Submit Annex VII information in addition to Article 18(2) information above the specified tonnage.","evidenceIds":["e1"]},"conditions":[{"text":"More than 1000 tonnes per year per manufacturer or importer; transported isolated intermediate.","evidenceIds":["e1"]}],"limitations":["Strictly greater than 1000 tonnes, not greater than or equal to; read Article 18(4) and applicable exemptions.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-42162237-8059-4cb0-8d9e-b91117d4a7b3

- inputSha256: `d54c64714ef18af9c7ddc601db1c986f05f032974648e9a47b9283ccd61a7364`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-341c45e042fe69bf56dc0249 (context), eu-reach-regulation-1907-2006/p-0c34d22262a0a61df6ed9bd4 (cited), eu-reach-regulation-1907-2006/p-0b45a3473a9f5728a0736590 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42162237-8059-4cb0-8d9e-b91117d4a7b3","kind":"exception","title":"REACH Article 23(3) — historical 2018 phase-in transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0c34d22262a0a61df6ed9bd4","quote":"Artikel 5, artikel 6, artikel 7, lid 1, artikel 17, artikel 18 en artikel 21 zijn tot 1 juni 2018 niet van toepassing op geleidelijk geïntegreerde stoffen die na 1 juni 2007 ten minste eenmaal in hoeveelheden van 1 ton of meer per jaar per fabrikant of per importeur, in de Gemeenschap zijn vervaardigd of ingevoerd."}],"actor":{"text":"Historical manufacturer or importer of qualifying phase-in substance.","evidenceIds":["e1"]},"action":{"text":"Record historical temporary non-applicability of listed provisions for qualifying substances at the stated tonnage.","evidenceIds":["e1"]},"conditions":[{"text":"Phase-in substance manufactured or imported in the Community at least once after 1 June 2007 at 1 tonne or more annually per manufacturer or importer.","evidenceIds":["e1"]}],"timing":[{"text":"Expired: 1 June 2018.","evidenceIds":["e1"]}],"limitations":["Historical only; not a current exemption. Actual article is 23, despite mechanical Art. 5 index label.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-431c0d34-930d-4c80-b08d-c952c17de478

- inputSha256: `e1cbe021e2e8ee432a18374820eab48a1c702c97bc6ccf2cd95213ac8f56ee1b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-5b714fe707e5f3abcb0b2d9c (context), eu-reach-regulation-1907-2006/p-720050bebbeb8c179b77d97e (cited), eu-reach-regulation-1907-2006/p-a7a92a8b7357a56d3b91b987 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-431c0d34-930d-4c80-b08d-c952c17de478","kind":"obligation","title":"REACH Article 13(4) — laboratory practice for toxicological testing","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-720050bebbeb8c179b77d97e","quote":"Ecotoxicologische en toxicologische proeven en analyses worden uitgevoerd met inachtneming van de in Richtlijn 2004/10/EG vastgestelde beginselen van goede laboratoriumpraktijken of andere internationale door de Commissie of het Agentschap als gelijkwaardig erkende normen alsmede de bepalingen van Richtlijn 86/609/EEG, indien van toepassing."}],"actor":{"text":"Actor conducting ecotoxicological or toxicological tests or analyses under REACH.","evidenceIds":["e1"]},"action":{"text":"Follow the specified good laboratory practice principles or recognised equivalent international standards and applicable animal-testing requirements.","evidenceIds":["e1"]},"limitations":["Resolve successor legislation and applicable recognised standards independently; archived directive references must not be used as current operational instructions.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-4639d86b-3c78-4b24-a183-4e207769216c

- inputSha256: `44522b3609adb55f3bbe34414ced03fd52000c870267ff5f79c89fe423ebc9a3`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0b45a3473a9f5728a0736590 (context), eu-reach-regulation-1907-2006/p-6bb0fb8b366ddc6a2525dbc2 (cited), eu-reach-regulation-1907-2006/p-8182ccee3b1d0893583ffe2c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4639d86b-3c78-4b24-a183-4e207769216c","kind":"prohibition","title":"REACH Article 25(1) — vertebrate testing last resort","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6bb0fb8b366ddc6a2525dbc2","quote":"Om dierproeven te voorkomen worden voor de toepassing van deze verordening slechts in laatste instantie proeven op gewervelde dieren uitgevoerd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6bb0fb8b366ddc6a2525dbc2","quote":"Tevens moeten maatregelen worden genomen om te voorkomen dat andere proeven meerdere malen worden uitgevoerd."}],"actor":{"text":"Actor performing tests for REACH purposes.","evidenceIds":["e1","e2"]},"action":{"text":"Use vertebrate testing only as a last resort and take measures to avoid repeated other tests.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Testing for the purposes of REACH.","evidenceIds":["e1","e2"]}],"limitations":["Read information-sharing provisions and endpoint-specific testing adaptations; specialist registrant context.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-5064c1d3-a57c-4546-a309-b273a0bd8603

- inputSha256: `2a0ed1f1d8702d506f3da641991f1b4ed2ba4611229d6637e8776c1f9937c5b7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-40ddf88b68ba5a56e56f92be (context), eu-reach-regulation-1907-2006/p-71887bf5894e488840a8860b (cited), eu-reach-regulation-1907-2006/p-0414450a9dcf1dbda58be7dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5064c1d3-a57c-4546-a309-b273a0bd8603","kind":"obligation","title":"REACH Article 18(1) — registration of transported isolated intermediates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-71887bf5894e488840a8860b","quote":"Elke fabrikant of importeur die een vervoerd geïsoleerd tussenproduct in hoeveelheden van 1 ton of meer per jaar vervaardigt of invoert, dient voor dat tussenproduct een registratie bij het Agentschap in."}],"actor":{"text":"Manufacturer or importer of a transported isolated intermediate.","evidenceIds":["e1"]},"action":{"text":"Submit registration to ECHA for the intermediate at the stated annual threshold.","evidenceIds":["e1"]},"conditions":[{"text":"Transported isolated intermediate manufactured or imported at 1 tonne or more per year.","evidenceIds":["e1"]}],"limitations":["Check definitions, applicable exemptions and Article 18(4) strictly controlled conditions before using the reduced information regime.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-516b4bde-b5d7-46e8-8621-5b3cd7fae6e1

- inputSha256: `a80f9ea41859818b2b0e5b932da9c132a65ca146dfedc68f17c92e2d282fbb03`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7345a4d44e4ba4e1115ea897 (context), eu-reach-regulation-1907-2006/p-c579e5dd96f1bf075798743d (cited), eu-reach-regulation-1907-2006/p-40ddf88b68ba5a56e56f92be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-516b4bde-b5d7-46e8-8621-5b3cd7fae6e1","kind":"obligation","title":"REACH Article 17(1) — registration of on-site isolated intermediates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c579e5dd96f1bf075798743d","quote":"Elke fabrikant die een locatiegebonden geïsoleerd tussenproduct in hoeveelheden van 1 ton of meer per jaar vervaardigt, dient voor dat tussenproduct een registratie bij het Agentschap in."}],"actor":{"text":"Manufacturer of an on-site isolated intermediate.","evidenceIds":["e1"]},"action":{"text":"Submit registration to ECHA for the intermediate at the stated annual threshold.","evidenceIds":["e1"]},"conditions":[{"text":"On-site isolated intermediate manufactured at 1 tonne or more per year.","evidenceIds":["e1"]}],"limitations":["Check Article 3 definitions, Article 2 exemptions and Article 17(3) conditions before applying the reduced information regime.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-5187e591-c00e-4981-b8e4-8ac076788797

- inputSha256: `9a20c05364d6a0c031bbdb972cd9ae5b0a7f3b7f66f68313db3429c8c8b12681`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-92203b7c1c726290f6f98d46 (context), eu-reach-regulation-1907-2006/p-1fdaf8099b266e9e7d5c73e7 (cited), eu-reach-regulation-1907-2006/p-b3c1aadb64c7ea5dad65567f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5187e591-c00e-4981-b8e4-8ac076788797","kind":"obligation","title":"REACH Article 22 — registration updates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1fdaf8099b266e9e7d5c73e7","quote":"Na de registratie moet de registrant op eigen initiatief, zonder onnodige vertraging, zijn registratie aanpassen door relevante nieuwe informatie toe te voegen, en moet hij deze bij het Agentschap indienen bij:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1fdaf8099b266e9e7d5c73e7","quote":"elke wijziging van zijn status, zoals fabrikant, importeur of producent van voorwerpen, of van zijn identiteit, zoals zijn naam of adres;"}],"actor":{"text":"Registrant.","evidenceIds":["e1","e2"]},"action":{"text":"Update registration and submit relevant new information to ECHA.","evidenceIds":["e1","e2"]},"conditions":[{"text":"After registration, a change in status or identity, including name or address.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Without undue delay.","evidenceIds":["e1","e2"]}],"limitations":["This is one of the triggers in Article 22(1); check all other triggers and implementing deadlines. Do not assign registrant duties to an ordinary downstream user.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-518ff733-4d4a-459d-bb7e-adb581fa379a

- inputSha256: `75d2b80791360a56c3fab29e78eddd61da74a97ca39e007657986656a4afde8e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-664257a2900e221691598b92 (context), eu-reach-regulation-1907-2006/p-1850c3209b2c5ac8e94a49d3 (cited), eu-reach-regulation-1907-2006/p-cad456b4756ff0ced7ebc03a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-518ff733-4d4a-459d-bb7e-adb581fa379a","kind":"deadline","title":"REACH Article 20(2) — complete an incomplete registration by ECHA deadline","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1850c3209b2c5ac8e94a49d3","quote":"De registrant past zijn registratie aan en dient deze binnen de gestelde termijn bij het Agentschap in."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1850c3209b2c5ac8e94a49d3","quote":"Het Agentschap wijst de registratie af indien de registrant zijn registratie niet binnen de gestelde termijn aanvult. De registratievergoeding wordt in dergelijke gevallen niet terugbetaald."}],"actor":{"text":"Registrant notified of an incomplete registration by ECHA.","evidenceIds":["e1","e2"]},"action":{"text":"Complete and resubmit the registration; failure within the deadline leads to rejection and no refund of the registration fee.","evidenceIds":["e1","e2"]},"conditions":[{"text":"ECHA has requested additional information for completeness.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within the deadline set by ECHA.","evidenceIds":["e1","e2"]}],"limitations":["The deadline is case-specific; distinguish completeness from scientific evaluation. Verify the preceding notification procedure.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6129fbf1-0490-4d2b-bf94-482446022ef9

- inputSha256: `b916251c338568b57e574400d57507c668792b0c04b53f800f25429cb41c9a08`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f85c502a6dbbf43328689b1f (context), eu-reach-regulation-1907-2006/p-ce875b75d09eebce98114e0d (cited), eu-reach-regulation-1907-2006/p-ef3d1ca12d04abe627d11629 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6129fbf1-0490-4d2b-bf94-482446022ef9","kind":"obligation","title":"REACH Article 126 — national enforcement sanctions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ce875b75d09eebce98114e0d","quote":"De lidstaten stellen de sancties vast die van toepassing zijn op schendingen van deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die sancties worden toegepast."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ce875b75d09eebce98114e0d","quote":"De aldus vastgestelde sancties moeten doeltreffend, evenredig en ontmoedigend zijn."}],"actor":{"text":"EU Member States.","evidenceIds":["e1","e2"]},"action":{"text":"Establish and enforce effective, proportionate and dissuasive sanctions for REACH infringements.","evidenceIds":["e1","e2"]},"limitations":["Institutional duty, not a company fine schedule. Belgian sanctions require separate national-law evidence.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6e7543ae-a8b8-4ed0-9da7-f199ff5bb1d4

- inputSha256: `33993024c63b4577e788d1b2e11a924d07cc38f905ecfbfb3ac78042527b97e4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-1fdaf8099b266e9e7d5c73e7 (context), eu-reach-regulation-1907-2006/p-b3c1aadb64c7ea5dad65567f (cited), eu-reach-regulation-1907-2006/p-6adfb97a9d7f8a1bf19fcf69 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e7543ae-a8b8-4ed0-9da7-f199ff5bb1d4","kind":"financial","title":"REACH Article 22(5) — fee for updated registration","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3c1aadb64c7ea5dad65567f","quote":"Tegelijk met de indiening van bijgewerkte versie van de registratie wordt het overeenkomstige gedeelte van de overeenkomstig titel IX vereiste vergoeding betaald."}],"actor":{"text":"Registrant submitting an updated registration.","evidenceIds":["e1"]},"action":{"text":"Pay the corresponding part of the applicable Title IX fee.","evidenceIds":["e1"]},"conditions":[{"text":"Updated registration submission with applicable fee.","evidenceIds":["e1"]}],"timing":[{"text":"At the same time as submitting the update.","evidenceIds":["e1"]}],"limitations":["Verify Title IX and the applicable fee regulation; no specific fee amount or universal charge is inferred.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-857e1f06-a9b9-4113-af58-28e1e9da237e

- inputSha256: `25fd955f4910d88c141b531414c9fd98a483a66f7bb5a14b2ed68056dffaefc4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b6616d289fd5bbfc9671cb69 (context), eu-reach-regulation-1907-2006/p-664257a2900e221691598b92 (cited), eu-reach-regulation-1907-2006/p-1850c3209b2c5ac8e94a49d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-857e1f06-a9b9-4113-af58-28e1e9da237e","kind":"obligation","title":"REACH Article 19(2) — justification of separate intermediate submission","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-664257a2900e221691598b92","quote":"Indien de punten a), b) of c) van toepassing zijn, licht de fabrikant of importeur bij de indiening van het dossier toe waarom de kosten onevenredig zijn, waarom er een grote kans bestaat dat de vrijgave van informatie aanzienlijke commerciële schade berokkent dan wel de redenen voor het meningsverschil, naargelang het geval."}],"actor":{"text":"Manufacturer or importer separately submitting specified intermediate information.","evidenceIds":["e1"]},"action":{"text":"Explain the applicable ground for separate submission in the dossier.","evidenceIds":["e1"]},"conditions":[{"text":"Article 19(2)(a), (b) or (c) applies.","evidenceIds":["e1"]}],"timing":[{"text":"At dossier submission.","evidenceIds":["e1"]}],"limitations":["Separate submission grounds concern disproportionate cost, likely substantial commercial harm from disclosure, or disagreement with lead registrant over information selection; verify full conditions.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-9025590e-b3b6-44d1-bacf-77f84de113a4

- inputSha256: `2cec8fc322266895982c60095f68dd62eecf5c7f1aa9a45c6042e6e3a6e329b6`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6adfb97a9d7f8a1bf19fcf69 (context), eu-reach-regulation-1907-2006/p-1467cc334d2d3dd5ed68f7d9 (cited), eu-reach-regulation-1907-2006/p-341c45e042fe69bf56dc0249 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9025590e-b3b6-44d1-bacf-77f84de113a4","kind":"exception","title":"REACH Article 23(1) — historical 2010 phase-in transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1467cc334d2d3dd5ed68f7d9","quote":"Artikel 5, artikel 6, artikel 7, lid 1, artikel 17, artikel 18 en artikel 21 zijn tot 1 december 2010 niet van toepassing op de volgende stoffen:"}],"actor":{"text":"Historical registrant of a qualifying phase-in substance.","evidenceIds":["e1"]},"action":{"text":"Record the historical temporary non-applicability of the listed provisions for the categories specified in Article 23(1).","evidenceIds":["e1"]},"conditions":[{"text":"Historical Article 23(1)(a), (b) or (c) criteria met.","evidenceIds":["e1"]}],"timing":[{"text":"Expired: 1 December 2010.","evidenceIds":["e1"]}],"limitations":["Historical only; not a current registration exemption. Actual article is 23, despite the mechanical Art. 5 index label. Full substance, hazard, tonnage and date criteria in subparagraphs (a)–(c) must be checked for historical analysis.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-9ea29446-7e51-46c1-8c20-ad2826bafc34

- inputSha256: `8f0f0c3445e2ef7db42f83bdb6452d056d633bdd32fec1b934260176d430c9cf`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-5b714fe707e5f3abcb0b2d9c (context), eu-reach-regulation-1907-2006/p-720050bebbeb8c179b77d97e (cited), eu-reach-regulation-1907-2006/p-a7a92a8b7357a56d3b91b987 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ea29446-7e51-46c1-8c20-ad2826bafc34","kind":"exception","title":"REACH Article 13(1) — non-test information subject to Annex XI","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-720050bebbeb8c179b77d97e","quote":"Informatie over de intrinsieke eigenschappen van stoffen kan met andere middelen dan proeven worden verkregen, op voorwaarde dat voldaan wordt aan de voorwaarden in bijlage XI."}],"actor":{"text":"Actor obtaining information on intrinsic substance properties.","evidenceIds":["e1"]},"action":{"text":"May obtain information by means other than tests.","evidenceIds":["e1"]},"conditions":[{"text":"Annex XI conditions are satisfied.","evidenceIds":["e1"]}],"limitations":["Specialist scientific evaluation of the adaptation is necessary; no general exemption from evidentiary requirements.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-a9db5e49-f741-481d-9e45-53f92e7f7339

- inputSha256: `66bf791c31c86a447c0cb9ca9edc1f382a47920ea53390b64ed578b3446e3f93`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-cad456b4756ff0ced7ebc03a (context), eu-reach-regulation-1907-2006/p-92203b7c1c726290f6f98d46 (cited), eu-reach-regulation-1907-2006/p-1fdaf8099b266e9e7d5c73e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9db5e49-f741-481d-9e45-53f92e7f7339","kind":"obligation","title":"REACH Article 21(3) — other registrants await lead registration period","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-92203b7c1c726290f6f98d46","quote":"Indien een hoofdregistrant namens een of meerdere andere registranten overeenkomstig artikel 11 of 19 delen van de registratie indient, mag elk van die andere registranten de stof pas vervaardigen of invoeren of de voorwerpen pas produceren of invoeren nadat de in lid 1 of lid 2 van dit artikel bedoelde termijn is verstreken, en op voorwaarde dat het Agentschap met betrekking tot de registratie van de hoofdregistrant die namens de anderen en zijn eigen registratie optreedt, niet anders bepaalt."}],"actor":{"text":"Other registrant for whom a lead registrant submits registration parts under Article 11 or 19.","evidenceIds":["e1"]},"action":{"text":"Do not start manufacture/import or article production/import before the applicable Article 21(1) or (2) period has elapsed and ECHA has not decided otherwise regarding the lead registration.","evidenceIds":["e1"]},"conditions":[{"text":"Lead registrant submits registration parts on behalf of others.","evidenceIds":["e1"]}],"timing":[{"text":"After applicable Article 21(1) or (2) period.","evidenceIds":["e1"]}],"limitations":["Verify Article 27(8), applicable registration circumstances and actual ECHA communication. Do not equate submission with immediate permission.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-bf40d693-6ca9-4c58-bf64-311b80a873d7

- inputSha256: `0049c23818ff0920358145b0659f98aea29cda3bd41c692953bd196c678761d3`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf40d693-6ca9-4c58-bf64-311b80a873d7","kind":"reference","title":"REACH Article 2 specified-use exemptions heading","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:"}],"actor":{"text":"Actor assessing substance use in medicines or food/feed","evidenceIds":["e1"]},"action":{"text":"Locate the Article 2 exemption from Titles II, V, VI and VII for the uses listed in the following provisions; verify the complete list before applying it.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-d0b1602f-29f0-424b-b7bc-2b47c9ef759d

- inputSha256: `43ac0c7ef02f9c06c7000b62c7d9034f8109fe6a74e28a709c061c16d94a0397`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-836c0bba65bc3ee21f898de2 (context), eu-reach-regulation-1907-2006/p-7345a4d44e4ba4e1115ea897 (cited), eu-reach-regulation-1907-2006/p-c579e5dd96f1bf075798743d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d0b1602f-29f0-424b-b7bc-2b47c9ef759d","kind":"exception","title":"REACH Article 16(2) — provisions not applicable to Article 15 deemed registration uses","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7345a4d44e4ba4e1115ea897","quote":"De artikelen 21, 22, 25, tot en met 28 zijn niet van toepassing op enigerlei gebruik van stoffen die worden beschouwd als geregistreerd overeenkomstig artikel 15."}],"actor":{"text":"Actor relying on deemed registration under Article 15.","evidenceIds":["e1"]},"action":{"text":"Recognise the stated non-applicability of the listed provisions for qualifying uses.","evidenceIds":["e1"]},"conditions":[{"text":"Substance considered registered under Article 15 for the relevant use.","evidenceIds":["e1"]}],"limitations":["Verify the exact Article 15 use scope and authoritative language of the unusual Dutch punctuation; not an exemption from every REACH provision.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-e2ebcc62-aab7-4648-9d8e-978aa681f3b4

- inputSha256: `6f628cc7058a8f79655edd63a66174fb4f02395f180c830c8483b191dca266c0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0c34d22262a0a61df6ed9bd4 (context), eu-reach-regulation-1907-2006/p-0b45a3473a9f5728a0736590 (cited), eu-reach-regulation-1907-2006/p-6bb0fb8b366ddc6a2525dbc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2ebcc62-aab7-4648-9d8e-978aa681f3b4","kind":"obligation","title":"REACH Article 24(2) — further information when notified substance reaches next threshold","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0b45a3473a9f5728a0736590","quote":"Indien de per fabrikant of importeur vervaardigde of ingevoerde hoeveelheid van een aangemelde stof de volgende, in artikel 12 vermelde drempelwaarde bereikt, worden de voor die drempelwaarde vereiste aanvullende informatie, alsook alle voor de lagere drempelwaarden vereiste informatie, overeenkomstig de artikelen 10 en 12 ingediend, tenzij die informatie reeds overeenkomstig die artikelen is ingediend."}],"actor":{"text":"Manufacturer or importer of a substance notified under Directive 67/548/EEC.","evidenceIds":["e1"]},"action":{"text":"Submit information required at the reached Article 12 threshold and all lower thresholds unless already submitted under Articles 10 and 12.","evidenceIds":["e1"]},"conditions":[{"text":"Manufactured or imported quantity reaches the next Article 12 threshold.","evidenceIds":["e1"]}],"limitations":["Check deemed-registration status under Article 24(1), actual prior submissions and current update requirements.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-e2fb8760-a477-410e-a3af-f8891062d1f6

- inputSha256: `67ed227fe2d14a77822fedbc465009276675eafe93ff7db0fea5d241b8a105e7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-af920052be182d22871e8c1d (context), eu-reach-regulation-1907-2006/p-548d9f687863df2c5b660a89 (cited), eu-reach-regulation-1907-2006/p-5b714fe707e5f3abcb0b2d9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2fb8760-a477-410e-a3af-f8891062d1f6","kind":"exception","title":"REACH Article 11(3) — separate submission and justification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-548d9f687863df2c5b660a89","quote":"Een registrant kan de in artikel 10, onder a), iv), vi), vii) of ix), bedoelde informatie afzonderlijk indienen indien:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-548d9f687863df2c5b660a89","quote":"het gezamenlijk indienen van deze informatie onevenredig duur zou uitvallen; of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-548d9f687863df2c5b660a89","quote":"het gezamenlijk indienen zou leiden tot de vrijgave van informatie die hij als commercieel gevoelig beschouwt en er een grote kans bestaat dat deze vrijgave hem aanzienlijke commerciële schade berokkent; of"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-548d9f687863df2c5b660a89","quote":"hij met de hoofdregistrant van mening verschilt over de keuze van de informatie."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-548d9f687863df2c5b660a89","quote":"Indien de punten a), b) of c) van toepassing zijn, licht de registrant bij de indiening van het dossier toe waarom de kosten onevenredig zijn, waarom er een grote kans bestaat dat de vrijgave van informatie aanzienlijke commerciële schade berokkent dan wel de redenen voor het meningsverschil, naargelang het geval."}],"actor":{"text":"Registrant otherwise subject to the specified joint data submission.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"May submit the specified information separately; explain the relevant grounds in the dossier.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Disproportionate cost, risk of substantial commercial harm from sensitive information disclosure, or disagreement with the lead registrant over information selection.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Justification when submitting the dossier.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["This is a specific information-submission exception, not an exemption from registration or all joint-submission duties.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-e916682f-e4ca-46d8-92a4-87c22d535b80

- inputSha256: `d82a6eb755536149f50d59f85ebaa5551c1040aae31f33182ba924ef42591f35`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e686d71f5593fea7c13c3ec6 (context), eu-reach-regulation-1907-2006/p-734648b22cc37af92c773805 (cited), eu-reach-regulation-1907-2006/p-836c0bba65bc3ee21f898de2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e916682f-e4ca-46d8-92a4-87c22d535b80","kind":"obligation","title":"REACH Article 14(7) — current and available chemical safety reports","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-734648b22cc37af92c773805","quote":"Registranten die een chemischeveiligheidsbeoordeling moeten uitvoeren, zorgen ervoor dat hun chemischeveiligheidsrapporten steeds beschikbaar en actueel zijn."}],"actor":{"text":"Registrant required to conduct a chemical safety assessment.","evidenceIds":["e1"]},"action":{"text":"Keep chemical safety reports available and up to date.","evidenceIds":["e1"]},"conditions":[{"text":"Chemical safety assessment required.","evidenceIds":["e1"]}],"limitations":["Check Article 14 assessment scope and Article 22 registration updates separately.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-ea3f66f7-72b3-4ba8-b179-8c411b62a9a0

- inputSha256: `689a2c2af091a42d2ade764fabcfacf63d34d4b39f8084c394949c43a15f360f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-1467cc334d2d3dd5ed68f7d9 (context), eu-reach-regulation-1907-2006/p-341c45e042fe69bf56dc0249 (cited), eu-reach-regulation-1907-2006/p-0c34d22262a0a61df6ed9bd4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea3f66f7-72b3-4ba8-b179-8c411b62a9a0","kind":"exception","title":"REACH Article 23(2) — historical 2013 phase-in transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-341c45e042fe69bf56dc0249","quote":"Artikel 5, artikel 6, artikel 7, lid 1, artikel 17, artikel 18 en artikel 21 zijn tot 1 juni 2013 niet van toepassing op geleidelijk geïntegreerde stoffen die na 1 juni 2007 ten minste eenmaal in hoeveelheden van 100 ton of meer per jaar per fabrikant of per importeur, in de Gemeenschap zijn vervaardigd of ingevoerd."}],"actor":{"text":"Historical manufacturer or importer of qualifying phase-in substance.","evidenceIds":["e1"]},"action":{"text":"Record historical temporary non-applicability of listed provisions for qualifying substances at the stated tonnage.","evidenceIds":["e1"]},"conditions":[{"text":"Phase-in substance manufactured or imported in the Community at least once after 1 June 2007 at 100 tonnes or more annually per manufacturer or importer.","evidenceIds":["e1"]}],"timing":[{"text":"Expired: 1 June 2013.","evidenceIds":["e1"]}],"limitations":["Historical only; not a current exemption. Actual article is 23, despite mechanical Art. 5 index label.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f4d18b32-0b51-4e16-bd7d-927af69a3c52

- inputSha256: `b973d833cf6d09c8f69ed5b7ef7283217003fd7c19438243370301034214b985`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-af920052be182d22871e8c1d (context), eu-reach-regulation-1907-2006/p-548d9f687863df2c5b660a89 (cited), eu-reach-regulation-1907-2006/p-5b714fe707e5f3abcb0b2d9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f4d18b32-0b51-4e16-bd7d-927af69a3c52","kind":"obligation","title":"REACH Article 11(1) — individual submission within joint registration","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-548d9f687863df2c5b660a89","quote":"Elke registrant dient daarna afzonderlijk de in artikel 10, onder a), i), ii), iii) en x), vermelde informatie in, alsmede een relevante opgave overeenkomstig artikel 10, onder a), viii)."}],"actor":{"text":"Registrant subject to joint submission under Article 11(1).","evidenceIds":["e1"]},"action":{"text":"Submit the identified Article 10(a) information individually after the lead submission.","evidenceIds":["e1"]},"conditions":[{"text":"Joint registration under Article 11(1).","evidenceIds":["e1"]}],"limitations":["Read Article 11(1) in full for the lead registrant's duties and Article 10 for the content of each item.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-a7a92a8b7357a56d3b91b987 (cited by lk-0ab708f1-e3b9-4c69-a950-1358343f88ae, lk-2c7af1a0-3463-4f20-a685-7f819b6e4a4b, lk-431c0d34-930d-4c80-b08d-c952c17de478, lk-9ea29446-7e51-46c1-8c20-ad2826bafc34)

```text
Artikel 14
Chemischveiligheidsrapport en verplichting om risicobeperkende maatregelen toe te passen en aan te bevelen
1.
Onverminderd artikel 4 van Richtlijn 98/24/EG moet voor elke volgens dit hoofdstuk registratieplichtige stof in hoeveelheden van 10 ton of meer per jaar per registrant een chemischeveiligheidsbeoordeling worden uitgevoerd en een chemischeveiligheidsrapport worden opgesteld.
In het chemischeveiligheidsrapport wordt de chemischeveiligheidsbeoordeling gedocumenteerd die overeenkomstig de leden 2 tot en met 7 en bijlage I wordt uitgevoerd voor hetzij elke stof als zodanig, hetzij elke stof in een ►M3 mengsel ◄ , een voorwerp of groep stoffen.
▼M3
2.
De chemische veiligheidsbeoordeling overeenkomstig lid 1 is niet verplicht voor een stof die aanwezig is in een preparaat indien de concentratie van die stof in het preparaat lager is dan:
a)
de ondergrens van artikel 11, lid 3, van Verordening (EG) nr. 1272/2008,
b)
0,1 gewichtsprocent (g/g) indien de stof aan de criteria in bijlage XIII van deze verordening voldoet.
▼C1
3.
De chemischeveiligheidsbeoordeling van een stof omvat de volgende stappen:
a)
een beoordeling van het gevaar voor de gezondheid van de mens;
b)
een beoordeling van fysisch-chemische gevaarsaspecten;
c)
```

### eu-reach-regulation-1907-2006 p-e686d71f5593fea7c13c3ec6 (cited by lk-0ab708f1-e3b9-4c69-a950-1358343f88ae, lk-26710c3b-33f2-4c30-8f47-5c62503ad74b, lk-2c7af1a0-3463-4f20-a685-7f819b6e4a4b, lk-e916682f-e4ca-46d8-92a4-87c22d535b80)

```text
een beoordeling van het gevaar voor het milieu;
d)
een beoordeling van de mate waarin de stof persistent, bioaccumulerend en toxisch is (PBT) en een beoordeling van de mate waarin de stof zeer persistent en zeer bioaccumulerend is (zPzB).
▼M3
4.
Indien de registrant als gevolg van de uitvoering van de stappen a) tot en met d) van lid 3 de conclusie trekt dat de stof voldoet aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1,
of na beoordeling als een PBT of zPzB wordt beschouwd, moet de veiligheidsbeoordeling tevens de volgende aanvullende stappen omvatten:
▼C1
a)
beoordeling van de blootstelling, inclusief de ontwikkeling van het (de) blootstellingsscenario('s) (of, in voorkomend geval, de vaststelling van de betrokken gebruiks- en blootstellingscategorie) en schatting van de blootstelling;
b)
een risicokarakterisering.
```

### eu-reach-regulation-1907-2006 p-734648b22cc37af92c773805 (cited by lk-0ab708f1-e3b9-4c69-a950-1358343f88ae, lk-26710c3b-33f2-4c30-8f47-5c62503ad74b, lk-e916682f-e4ca-46d8-92a4-87c22d535b80)

```text
De blootstellingsscenario's (in voorkomend geval, de gebruiks- en de blootstellingscategorieën), de beoordeling van de blootstelling en de risicokarakterisering moeten betrekking hebben op elk geïdentificeerd gebruik van de registrant.
5.
Het chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit het volgende eindgebruik:
a)
in met levensmiddelen in aanraking komende materialen die binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 van het Europees Parlement en de Raad van 27 oktober 2004 inzake materialen en voorwerpen bestemd om met levensmiddelen in contact te komen ( 14 ), vallen;
b)
in cosmetische producten die binnen het toepassingsgebied van Richtlijn 76/768/EEG vallen.
6.
De registrant stelt passende maatregelen vast om de bij de chemischeveiligheidsbeoordeling geconstateerde risico's afdoende te beheersen en past die maatregelen toe en beveelt die aan, indien dat passend is, in de veiligheidsinformatiebladen die hij overeenkomstig artikel 31 verstrekt.
7.
Registranten die een chemischeveiligheidsbeoordeling moeten uitvoeren, zorgen ervoor dat hun chemischeveiligheidsrapporten steeds beschikbaar en actueel zijn.
HOOFDSTUK 2
Als geregistreerd beschouwde stoffen
```

### eu-reach-regulation-1907-2006 p-ce875b75d09eebce98114e0d (cited by lk-1361f75e-c60f-4a3c-9d47-b44cbc38b977, lk-6129fbf1-0490-4d2b-bf94-482446022ef9)

```text
Artikel 126
Sancties
De lidstaten stellen de sancties vast die van toepassing zijn op schendingen van deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die sancties worden toegepast. De aldus vastgestelde sancties moeten doeltreffend, evenredig en ontmoedigend zijn. De lidstaten stellen de Commissie uiterlijk op 1 december 2008 van de desbetreffende bepalingen op de hoogte en stellen haar onverwijld op de hoogte van eventuele latere wijzigingen.
```

### eu-reach-regulation-1907-2006 p-ef3d1ca12d04abe627d11629 (cited by lk-1361f75e-c60f-4a3c-9d47-b44cbc38b977, lk-6129fbf1-0490-4d2b-bf94-482446022ef9)

```text
Artikel 127
Verslag
Het in artikel 117, lid 1, bedoelde verslag bevat, met betrekking tot de handhaving, de resultaten van de officiële inspecties, het uitgevoerde toezicht, de vastgestelde sancties en de overige maatregelen die in de voorgaande verslagperiode overeenkomstig de artikelen 125 en 126 zijn genomen. De gemeenschappelijke vraagstukken die in de verslagen moeten worden behandeld, worden overeengekomen door het forum. De Commissie stelt deze verslagen ter beschikking van het Agentschap en het forum.
TITEL XV
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-reach-regulation-1907-2006 p-7f46cf1fe7645ac8e995d519 (context by lk-1361f75e-c60f-4a3c-9d47-b44cbc38b977)

```text
Artikel 128
Vrij verkeer van goederen
1.
Onverminderd lid 2 mogen de lidstaten de vervaardiging, de invoer, het in de handel brengen of het gebruik van een stof, als zodanig of in een ►M3 mengsel ◄ of voorwerp, die binnen het toepassingsgebied van deze verordening valt en aan deze verordening voldoet, en in voorkomend geval aan communautaire uitvoeringsbesluiten daarvan, niet verbieden, beperken of belemmeren.
2.
Deze verordening belet niet dat de lidstaten voor de bescherming van werknemers, de gezondheid van de mens en het milieu, nationale regels handhaven of vaststellen die van toepassing zijn in gevallen waarin deze verordening de voorschriften voor de vervaardiging, het in de handel brengen of het gebruik niet harmoniseert.
```

### eu-reach-regulation-1907-2006 p-836c0bba65bc3ee21f898de2 (context by lk-26710c3b-33f2-4c30-8f47-5c62503ad74b, lk-d0b1602f-29f0-424b-b7bc-2b47c9ef759d, lk-e916682f-e4ca-46d8-92a4-87c22d535b80)

```text
Artikel 15
Stoffen in gewasbeschermingsmiddelen en biociden
1.
Werkzame stoffen en co-formulanten die uitsluitend voor gebruik in gewasbeschermingsmiddelen worden vervaardigd of ingevoerd en hetzij in bijlage I bij Richtlijn 91/414/EEG van de Raad ( 15 ), hetzij in Verordening (EEG) nr. 3600/92 ( 16 ), Verordening (EG) nr. 703/2001 van de Commissie ( 17 ), Verordening (EG) nr. 1490/2002 ( 18 ) of Beschikking 2003/565/EG ( 19 ) zijn opgenomen, alsmede alle stoffen waarvoor een besluit van de Commissie inzake de volledigheid van het dossier overeenkomstig artikel 6 van Richtlijn 91/414/EEG is genomen, worden als geregistreerd beschouwd, en de registratie ervan wordt als volledig beschouwd, voor vervaardiging of invoer ten behoeve van het gebruik als gewasbeschermingsmiddel en worden bijgevolg geacht aan de voorschriften van de hoofdstukken 1en 5 van deze titel te voldoen.
2.
Werkzame stoffen die uitsluitend voor gebruik in biociden worden vervaardigd of ingevoerd en in bijlage I, I A of I B bij Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden ( 20 ) of in Verordening (EG) nr. 2032/2003 van de Commissie ( 21 ) inzake de tweede fase van het in artikel 16, lid 2, van Richtlijn 98/8/EG zijn opgenomen, worden tot de datum van het in de tweede alinea van artikel 16, lid 2, van Richtlijn 98/8/EG bedoelde besluit als geregistreerd beschouwd, en de registratie ervan wordt als volledig beschouwd, voor de vervaardiging of invoer ten behoeve van het gebruik in een biocide en worden bijgevolg geacht aan de voorschriften van de hoofdstukken 1 en 5 van deze titel te voldoen.
```

### eu-reach-regulation-1907-2006 p-720050bebbeb8c179b77d97e (cited by lk-2c7af1a0-3463-4f20-a685-7f819b6e4a4b, lk-431c0d34-930d-4c80-b08d-c952c17de478, lk-9ea29446-7e51-46c1-8c20-ad2826bafc34)

```text
Artikel 13
Algemene voorschriften voor het verkrijgen van informatie over de intrinsieke eigenschappen van stoffen
1.
Informatie over de intrinsieke eigenschappen van stoffen kan met andere middelen dan proeven worden verkregen, op voorwaarde dat voldaan wordt aan de voorwaarden in bijlage XI. In het bijzonder voor humane toxiciteit zal, indien mogelijk, informatie worden verzameld op andere wijzen dan via proeven met gewervelde dieren, maar via het gebruik van alternatieve methoden, zoals in-vitromethoden of kwalitatieve of kwantitatieve structuuractiviteitsrelaties of op grond van informatie over qua structuur verwante stoffen (groeperen of read across). Proeven overeenkomstig bijlage VIII, punten 8.6 en 8.7, bijlage IX en bijlage X mogen achterwege worden gelaten wanneer zulks gerechtvaardigd wordt door informatie over blootstelling en uitgevoerde risicobeheersmaatregelen overeenkomstig bijlage XI, punt 3.
2.
Deze methoden moeten regelmatig worden herzien en verbeterd om het aantal proeven op gewervelde dieren en het aantal betrokken dieren te verminderen. Indien nodig zal de Commissie na raadpleging van de belanghebbenden zo spoedig mogelijk een voorstel indienen tot wijziging van de volgens de in artikel 133, lid 4, bedoelde procedure aangenomen verordening van de Commissie betreffende testmethoden en, indien van toepassing, de bijlagen bij deze verordening om dierproeven te vervangen, in aantal te verminderen of te verfijnen. Wijzigingen op deze verordening van de Commissie worden vastgesteld volgens de in lid 3 beschreven procedure en wijzigingen op de bijlagen bij deze verordening worden vastgesteld volgens de in artikel 131 genoemde procedure.
3.
Indien proeven op stoffen nodig zijn om informatie over de intrinsieke eigenschappen van stoffen te verkrijgen, worden die uitgevoerd overeenkomstig de testmethoden die zijn vastgesteld in een verordening van de Commissie of overeenkomstig andere internationale testmethoden die door de Commissie of het Agentschap als passend zijn erkend. De Commissie neemt deze verordening, bedoeld om de niet-essentiële onderdelen van deze verordening te wijzigen door deze aan te vullen, aan volgens de procedure bedoeld in artikel 133, lid 4.
Informatie over de intrinsieke eigenschappen van stoffen kan overeenkomstig andere testmethoden worden verkregen, mits aan de voorwaarden van bijlage XI wordt voldaan.
4.
Ecotoxicologische en toxicologische proeven en analyses worden uitgevoerd met inachtneming van de in Richtlijn 2004/10/EG vastgestelde beginselen van goede laboratoriumpraktijken of andere internationale door de Commissie of het Agentschap als gelijkwaardig erkende normen alsmede de bepalingen van Richtlijn 86/609/EEG, indien van toepassing.
5.
Indien een stof reeds is geregistreerd, kan een nieuwe registrant verwijzen naar de eerder voor die stof ingediende onderzoekssamenvattingen of uitgebreide onderzoekssamenvattingen, mits hij kan aantonen dat de stof die hij registreert dezelfde is als de eerder geregistreerde stof, ook wat de zuiverheidsgraad en de aard van de onzuiverheden betreft, en de eerdere registrant(en) toestemming heeft/hebben gegeven voor het verwijzen naar de volledig onderzoeksverslagen met het oog op de registratie.
Voor de verstrekking van de informatie van punt 2 van bijlage VI mag een nieuwe registrant echter niet naar dergelijke onderzoeken verwijzen.
```

### eu-reach-regulation-1907-2006 p-71887bf5894e488840a8860b (cited by lk-2d709c33-eac0-4b82-9a9d-bd1f6efdb683, lk-5064c1d3-a57c-4546-a309-b273a0bd8603)

```text
Artikel 18
Registratie van vervoerde geïsoleerde tussenproducten
1.
Elke fabrikant of importeur die een vervoerd geïsoleerd tussenproduct in hoeveelheden van 1 ton of meer per jaar vervaardigt of invoert, dient voor dat tussenproduct een registratie bij het Agentschap in.
2.
Voor de registratie van een vervoerd geïsoleerd tussenproduct wordt de volgende informatie ingediend:
a)
de identiteit van de fabrikant of importeur overeenkomstig punt 1 van bijlage VI;
b)
de identiteit van het tussenproduct overeenkomstig de punten 2.1 tot en met 2.3.4. van bijlage VI;
c)
de indeling van het tussenproduct overeenkomstig punt 4 van bijlage VI;
d)
alle beschikbare bestaande informatie over de fysisch-chemische eigenschappen, de gevolgen voor de gezondheid van de mens en de milieueigenschappen van het tussenproduct. Wanneer er een volledig onderzoeksverslag beschikbaar is, wordt er een onderzoekssamenvatting ingediend;
e)
een beknopte algemene beschrijving van het gebruik overeenkomstig punt 3.5 van bijlage VI;
f)
informatie over de overeenkomstig lid 4 toegepaste en aan de gebruiker aanbevolen risicobeheersmaatregelen.
Behoudens in gevallen als bedoeld in artikel 25, lid 3, artikel 27, lid 6, of artikel 30, lid 3, is de registrant in het rechtmatige bezit van, of heeft hij toestemming om voor de registratie te verwijzen naar, het krachtens onder d) samengevatte volledige onderzoeksverslag.
Bij de registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
```

### eu-reach-regulation-1907-2006 p-0414450a9dcf1dbda58be7dc (cited by lk-2d709c33-eac0-4b82-9a9d-bd1f6efdb683, lk-5064c1d3-a57c-4546-a309-b273a0bd8603)

```text
3.
Voor de registratie van een vervoerd geïsoleerd tussenproduct in hoeveelheden van meer dan 1 000 ton per jaar per fabrikant of importeur, moet naast de overeenkomstig lid 2 vereiste informatie de in bijlage VII vermelde informatie worden ingediend.
```

### eu-reach-regulation-1907-2006 p-b6616d289fd5bbfc9671cb69 (context by lk-2d709c33-eac0-4b82-9a9d-bd1f6efdb683, lk-857e1f06-a9b9-4113-af58-28e1e9da237e)

```text
Artikel 13 is van toepassing op het verkrijgen van deze informatie.
4.
De leden 2 en 3 zijn alleen op vervoerde geïsoleerde tussenproducten van toepassing indien de fabrikant of de importeur zelf bevestigt of verklaart dat de gebruiker heeft bevestigd dat een of meer andere stoffen uit dat tussenproduct op andere locaties worden gesynthetiseerd onder de volgende strikt gecontroleerde voorwaarden:
a)
de stof wordt tijdens zijn hele levenscyclus, met inbegrip van vervaardiging, zuivering, reiniging en onderhoud van apparatuur, bemonstering, analyse, laden en lossen van apparatuur of vaten, verwijdering of zuivering van afval, en opslag, met technische middelen strikt ingeperkt;
b)
er worden procedure- en controletechnieken gebruikt om emissies en de eventuele daaruit voortvloeiende blootstelling tot een minimum te beperken;
c)
de stof wordt uitsluitend behandeld door naar behoren opgeleid en bevoegd personeel;
d)
bij reinigings- en onderhoudswerkzaamheden worden speciale procedures als ontluchten en spoelen gebruikt alvorens het systeem wordt geopend en binnengegaan;
e)
bij ongevallen en wanneer afval ontstaat worden procedure- en/of controletechnieken gebruikt om de emissies en de daaruit voortvloeiende blootstelling bij zuiverings- of reinigings- en onderhoudsprocedures tot een minimum te beperken;
f)
de procedures voor de hantering van de stoffen worden naar behoren gedocumenteerd en staan onder strikt toezicht van de exploitant van de locatie.
Indien niet aan de voorwaarden van de eerste alinea wordt voldaan, bevat de registratie de in artikel 10 vermelde informatie.
```

### eu-reach-regulation-1907-2006 p-341c45e042fe69bf56dc0249 (cited by lk-42162237-8059-4cb0-8d9e-b91117d4a7b3, lk-9025590e-b3b6-44d1-bacf-77f84de113a4, lk-ea3f66f7-72b3-4ba8-b179-8c411b62a9a0)

```text
Artikel 5, artikel 6, artikel 7, lid 1, artikel 17, artikel 18 en artikel 21 zijn tot 1 juni 2013 niet van toepassing op geleidelijk geïntegreerde stoffen die na 1 juni 2007 ten minste eenmaal in hoeveelheden van 100 ton of meer per jaar per fabrikant of per importeur, in de Gemeenschap zijn vervaardigd of ingevoerd.
3.
```

### eu-reach-regulation-1907-2006 p-0c34d22262a0a61df6ed9bd4 (cited by lk-42162237-8059-4cb0-8d9e-b91117d4a7b3, lk-e2ebcc62-aab7-4648-9d8e-978aa681f3b4, lk-ea3f66f7-72b3-4ba8-b179-8c411b62a9a0)

```text
Artikel 5, artikel 6, artikel 7, lid 1, artikel 17, artikel 18 en artikel 21 zijn tot 1 juni 2018 niet van toepassing op geleidelijk geïntegreerde stoffen die na 1 juni 2007 ten minste eenmaal in hoeveelheden van 1 ton of meer per jaar per fabrikant of per importeur, in de Gemeenschap zijn vervaardigd of ingevoerd.
4.
Onverminderd de leden 1, 2 en 3 kan een registratie op elk moment vóór de toepasselijke uiterste termijn worden ingediend.
5.
Dit artikel is ook van toepassing op stoffen die zijn geregistreerd volgens artikel 7, met de nodige aanpassingen.
```

### eu-reach-regulation-1907-2006 p-0b45a3473a9f5728a0736590 (cited by lk-42162237-8059-4cb0-8d9e-b91117d4a7b3, lk-4639d86b-3c78-4b24-a183-4e207769216c, lk-e2ebcc62-aab7-4648-9d8e-978aa681f3b4)

```text
Artikel 24
Aangemelde stoffen
1.
Een kennisgeving overeenkomstig Richtlijn 67/548/EEG wordt in deze titel als een registratie beschouwd en het Agentschap kent uiterlijk op 1 december 2008 een registratienummer toe.
2.
Indien de per fabrikant of importeur vervaardigde of ingevoerde hoeveelheid van een aangemelde stof de volgende, in artikel 12 vermelde drempelwaarde bereikt, worden de voor die drempelwaarde vereiste aanvullende informatie, alsook alle voor de lagere drempelwaarden vereiste informatie, overeenkomstig de artikelen 10 en 12 ingediend, tenzij die informatie reeds overeenkomstig die artikelen is ingediend.
TITEL III
GEZAMENLIJK GEBRUIK VAN GEGEVENS EN VOORKOMING VAN ONNODIGE PROEVEN
HOOFDSTUK 1
Doelstellingen en algemene regels
```

### eu-reach-regulation-1907-2006 p-5b714fe707e5f3abcb0b2d9c (context by lk-431c0d34-930d-4c80-b08d-c952c17de478, lk-9ea29446-7e51-46c1-8c20-ad2826bafc34, lk-e2fb8760-a477-410e-a3af-f8891062d1f6, lk-f4d18b32-0b51-4e16-bd7d-927af69a3c52)

```text
Artikel 12
Hoeveelheidgebonden informatieverplichting
1.
Het in artikel 10, onder a), bedoelde technische dossier omvat krachtens de punten vi) en vii) van die bepaling alle relevante en voor de registrant beschikbare fysisch-chemische, toxicologische en ecotoxicologische informatie, alsook ten minste het volgende:
a)
de in bijlage VII vermelde informatie voor niet geleidelijk geïntegreerde stoffen, en voor geleidelijk geïntegreerde stoffen die aan één of beide criteria van bijlage III voldoen en in hoeveelheden van 1 ton of meer per jaar per fabrikant of importeur worden vervaardigd of ingevoerd;
b)
de informatie over de fysisch-chemische eigenschappen die in bijlage VII, punt 7, is opgenomen voor geleidelijk geïntegreerde stoffen die in hoeveelheden van 1 ton of meer per jaar per fabrikant of importeur worden vervaardigd of ingevoerd en niet aan één van de in bijlage III genoemde criteria voldoen;
c)
de in de bijlagen VII en VIII vermelde informatie voor stoffen die in hoeveelheden van 10 ton of meer per jaar per fabrikant of importeur worden vervaardigd of ingevoerd;
d)
de in de bijlagen VII en VIII vermelde informatie en testvoorstellen ten behoeve van de verstrekking van de in bijlage IX vermelde informatie voor stoffen die in hoeveelheden van 100 ton of meer per jaar per fabrikant of importeur worden vervaardigd of ingevoerd;
e)
de in de bijlagen VII en VIII vermelde informatie en voorstellen voor proeven ten behoeve van de verstrekking van de in de bijlagen IX en X vermelde informatie voor stoffen die in hoeveelheden van 1 000 ton of meer per jaar per fabrikant of importeur worden vervaardigd of ingevoerd.
2.
Zodra de hoeveelheid van een reeds geregistreerde stof per fabrikant of importeur de volgende drempelwaarde bereikt, informeert de fabrikant of importeur het Agentschap onverwijld omtrent de krachtens lid 1 vereiste aanvullende informatie die hij daartoe nodig heeft. Artikel 26, leden 3 en 4, zijn, zo nodig in aangepaste vorm, van toepassing.
3.
Dit artikel is, met de nodige aanpassingen, ook van toepassing op producenten van voorwerpen.
```

### eu-reach-regulation-1907-2006 p-6bb0fb8b366ddc6a2525dbc2 (cited by lk-4639d86b-3c78-4b24-a183-4e207769216c, lk-e2ebcc62-aab7-4648-9d8e-978aa681f3b4)

```text
Artikel 25
Doelstellingen en algemene regels
1.
Om dierproeven te voorkomen worden voor de toepassing van deze verordening slechts in laatste instantie proeven op gewervelde dieren uitgevoerd. Tevens moeten maatregelen worden genomen om te voorkomen dat andere proeven meerdere malen worden uitgevoerd.
2.
Het gezamenlijk gebruiken en indienen van informatie overeenkomstig deze verordening betreft technische gegevens en in het bijzonder informatie over de intrinsieke eigenschappen van stoffen. Over hun marktgedrag, in het bijzonder over productiecapaciteiten, geproduceerde of omgezette hoeveelheden, ingevoerde hoeveelheden of marktaandelen, wisselen de registranten geen informatie uit.
3.
Onderzoekssamenvattingen of uitgebreide onderzoekssamenvattingen die ten minste twaalf jaar eerder voor een registratie overeenkomstig deze verordening zijn ingediend, kunnen ook door een andere fabrikant of importeur ten behoeve van registratie worden gebruikt.
HOOFDSTUK 2
Voorschriften voor niet-geleidelijk geïntegreerde stoffen en voor registranten van geleidelijk geïntegreerde stoffen die geen preregistratie hebben verricht
```

### eu-reach-regulation-1907-2006 p-8182ccee3b1d0893583ffe2c (context by lk-4639d86b-3c78-4b24-a183-4e207769216c)

```text
Artikel 26
Verplichting om voorafgaand aan de registratie informatie in te winnen
1.
Elke potentiële registrant van een niet-geleidelijk geïntegreerde stof of de potentiële registrant van een geleidelijk geïntegreerde stof die geen preregistratie heeft verricht overeenkomstig artikel 28, wint bij het Agentschap informatie in over de vraag of voor de stof reeds een registratie is ingediend. Bij dit verzoek om informatie verstrekt hij het Agentschap de volgende informatie:
a)
zijn identiteit overeenkomstig punt 1 van bijlage VI, met uitzondering van de gebruikslocaties;
b)
de identiteit van de stof overeenkomstig punt 2 van bijlage VI;
c)
voor welke informatie-eisen hij nieuwe onderzoeken met gewervelde dieren moet uitvoeren;
d)
voor welke informatie-eisen hij andere nieuwe onderzoeken moet uitvoeren.
2.
Indien de stof niet eerder is geregistreerd, stelt het Agentschap de potentiële registrant daarvan op de hoogte.
3.
Indien de stof minder dan twaalf jaar eerder is geregistreerd, deelt het Agentschap de potentiële registrant onverwijld de namen en adressen van de eerdere registranten mee en stelt het hem op de hoogte van de eventueel reeds door hen ingediende relevante onderzoekssamenvattingen of uitgebreide onderzoekssamenvattingen.
Deze onderzoeken met gewervelde dieren worden niet herhaald.
Het Agentschap deelt de eerdere registranten tegelijkertijd de naam en het adres van de potentiële registrant mee. De beschikbare onderzoeken worden overeenkomstig artikel 27 aan de potentiële registrant ter beschikking gesteld.
4.
Indien meerdere potentiële registranten informatie voor dezelfde stof hebben ingewonnen, deelt het Agentschap alle potentiële registranten onverwijld de naam en het adres van de andere potentiële registranten mee.
```

### eu-reach-regulation-1907-2006 p-40ddf88b68ba5a56e56f92be (context by lk-5064c1d3-a57c-4546-a309-b273a0bd8603, lk-516b4bde-b5d7-46e8-8621-5b3cd7fae6e1)

```text
3.
Lid 2 is alleen op locatiegebonden geïsoleerde tussenproducten van toepassing indien de fabrikant bevestigt dat de stof uitsluitend onder strikt gecontroleerde voorwaarden wordt vervaardigd en gebruikt doordat hij tijdens zijn hele levenscyclus met technische middelen strikt wordt ingeperkt. Er worden controle- en proceduretechnieken gebruikt om emissies en eventuele daaruit voortvloeiende blootstelling tot een minimum te beperken.
Indien niet aan deze voorwaarden wordt voldaan, bevat de registratie de in artikel 10 vermelde informatie.
```

### eu-reach-regulation-1907-2006 p-7345a4d44e4ba4e1115ea897 (cited by lk-516b4bde-b5d7-46e8-8621-5b3cd7fae6e1, lk-d0b1602f-29f0-424b-b7bc-2b47c9ef759d)

```text
Artikel 16
Verplichtingen van de Commissie, het Agentschap en registranten van als geregistreerd beschouwde stoffen
1.
De Commissie of het bevoegde communautaire orgaan stelt voor stoffen die worden beschouwd als geregistreerd overeenkomstig artikel 15 aan het Agentschap informatie beschikbaar die gelijkwaardig is aan de krachtens artikel 10 vereiste informatie. Het Agentschap neemt deze informatie of een verwijzing ernaar in zijn gegevensbestanden op, en stelt de bevoegde instanties daarvan op de hoogte vóór 1 december 2008.
2.
De artikelen 21, 22, 25, tot en met 28 zijn niet van toepassing op enigerlei gebruik van stoffen die worden beschouwd als geregistreerd overeenkomstig artikel 15.
HOOFDSTUK 3
Registratieplicht en informatie-eisen voor bepaalde soorten geïsoleerde tussenproducten
```

### eu-reach-regulation-1907-2006 p-c579e5dd96f1bf075798743d (cited by lk-516b4bde-b5d7-46e8-8621-5b3cd7fae6e1, lk-d0b1602f-29f0-424b-b7bc-2b47c9ef759d)

```text
Artikel 17
Registratie van locatiegebonden geïsoleerde tussenproducten
1.
Elke fabrikant die een locatiegebonden geïsoleerd tussenproduct in hoeveelheden van 1 ton of meer per jaar vervaardigt, dient voor dat tussenproduct een registratie bij het Agentschap in.
2.
Voor de registratie van een locatiegebonden geïsoleerd tussenproduct wordt de volgende informatie ingediend, voor zover de fabrikant die informatie kan indienen zonder aanvullende proef:
a)
de identiteit van de fabrikant overeenkomstig punt 1 van bijlage VI;
b)
de identiteit van het tussenproduct overeenkomstig de punten 2.1 tot en met 2.3.4. van bijlage VI;
c)
de indeling van het tussenproduct overeenkomstig punt 4 van bijlage VI;
d)
alle beschikbare bestaande informatie over de fysisch-chemische eigenschappen, de gevolgen voor de gezondheid van de mens en de milieueigenschappen van het tussenproduct. Wanneer er een volledig onderzoeksverslag beschikbaar is, wordt er een onderzoekssamenvatting ingediend;
e)
een beknopte algemene beschrijving van het gebruik overeenkomstig punt 3.5 van bijlage VI;
f)
nadere gegevens over de toegepaste risicobeheersmaatregelen.
Behoudens in de gevallen genoemd in artikel 25, lid 3, artikel 27, lid 6 en artikel 30, lid 3, is de registrant in het rechtmatige bezit van, of heeft hij toestemming om voor de registratie te verwijzen naar, het krachtens onder d) samengevatte volledige onderzoeksverslag.
Bij de registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
```

### eu-reach-regulation-1907-2006 p-92203b7c1c726290f6f98d46 (cited by lk-5187e591-c00e-4981-b8e4-8ac076788797, lk-a9db5e49-f741-481d-9e45-53f92e7f7339)

```text
Artikel 21
Vervaardiging en invoer van stoffen
1.
Onverminderd artikel 27, lid 8, mag een registrant met de vervaardiging of invoer van een stof of voorwerp aanvangen of doorgaan, tenzij het Agentschap overeenkomstig artikel 20, lid 2, binnen drie weken na de datum van indiening anders bepaalt.
In het geval van registraties van geleidelijk geïntegreerde stoffen mag deze registrant, onverminderd artikel 27, lid 8, de stof of het voorwerp blijven vervaardigen of invoeren, tenzij het Agentschap overeenkomstig artikel 20, lid 2, anders bepaalt binnen drie weken na de datum van indiening, of, indien de registratie wordt ingediend in de periode van twee maanden vóór de toepasselijke uiterste termijn van artikel 23, tenzij het Agentschap overeenkomstig artikel 20, lid 2, anders bepaalt binnen drie maanden vanaf die uiterste termijn, onverminderd artikel 27, lid 8.
In het geval van een aanpassing van een registratie overeenkomstig artikel 22 mag de registrant, onverminderd artikel 27, lid 8, de stof blijven vervaardigen of invoeren of het voorwerp blijven produceren of invoeren, tenzij het Agentschap overeenkomstig artikel 20, lid 2, binnen drie weken na de datum van de aanpassing anders bepaalt.
2.
Indien het Agentschap een registrant heeft meegedeeld dat hij overeenkomstig de derde alinea van artikel 20, lid 2, nadere informatie moet indienen, mag deze registrant, onverminderd artikel 27, lid 8, de vervaardiging of invoer van een stof of een voorwerp aanvangen, tenzij het Agentschap binnen drie weken na ontvangst van de nadere informatie die vereist is om de registratie aan te vullen, anders bepaalt.
3.
Indien een hoofdregistrant namens een of meerdere andere registranten overeenkomstig artikel 11 of 19 delen van de registratie indient, mag elk van die andere registranten de stof pas vervaardigen of invoeren of de voorwerpen pas produceren of invoeren nadat de in lid 1 of lid 2 van dit artikel bedoelde termijn is verstreken, en op voorwaarde dat het Agentschap met betrekking tot de registratie van de hoofdregistrant die namens de anderen en zijn eigen registratie optreedt, niet anders bepaalt.
```

### eu-reach-regulation-1907-2006 p-1fdaf8099b266e9e7d5c73e7 (cited by lk-5187e591-c00e-4981-b8e4-8ac076788797, lk-6e7543ae-a8b8-4ed0-9da7-f199ff5bb1d4, lk-a9db5e49-f741-481d-9e45-53f92e7f7339)

```text
Artikel 22
Nadere verplichtingen van registranten
1.
Na de registratie moet de registrant op eigen initiatief, zonder onnodige vertraging, zijn registratie aanpassen door relevante nieuwe informatie toe te voegen, en moet hij deze bij het Agentschap indienen bij:
a)
elke wijziging van zijn status, zoals fabrikant, importeur of producent van voorwerpen, of van zijn identiteit, zoals zijn naam of adres;
b)
elke wijziging van de samenstelling van de stof als bedoeld in punt 2 van bijlage VI;
c)
veranderingen in de jaarlijks of in totaal door hem vervaardigde of ingevoerde hoeveelheden of in de hoeveelheden van stoffen die aanwezig zijn in door hem geproduceerde of ingevoerde voorwerpen, indien deze een verandering van hoeveelheidsklasse tot gevolg hebben, met inbegrip van beëindiging van vervaardiging of invoer;
d)
elk nieuw geïdentificeerd gebruik en elk overeenkomstig punt 3.7 van bijlage VI ontraden nieuw gebruik waarvoor de stof wordt vervaardigd of ingevoerd;
e)
nieuwe kennis over de risico's van de stof voor de gezondheid van de mens en/of het milieu die hij redelijkerwijs verwacht mag worden te kennen en die leidt tot veranderingen in het veiligheidsinformatieblad of het chemischeveiligheidsrapport;
f)
elke wijziging in de indeling en etikettering van de stof;
g)
elke aanpassing of wijziging van het chemischeveiligheidsrapport of van deel 5 van bijlage VI;
h)
elke door de registrant vastgestelde noodzaak om een van de in bijlage IX of bijlage X vermelde proeven uit te voeren, in welk geval er een testvoorstel zal worden uitgewerkt;
```

### eu-reach-regulation-1907-2006 p-b3c1aadb64c7ea5dad65567f (cited by lk-5187e591-c00e-4981-b8e4-8ac076788797, lk-6e7543ae-a8b8-4ed0-9da7-f199ff5bb1d4)

```text
i)
elke verandering in de bij de registratie verleende toegang tot informatie.
Het Agentschap deelt deze informatie mee aan de bevoegde instantie van de betrokken lidstaat.
2.
De registrant dient bij het Agentschap een bijgewerkte versie van de registratie in met de informatie die is vereist krachtens het overeenkomstig artikel 40, 41 of 46 genomen besluit, of houdt rekening met een overeenkomstig de artikelen 60 en 73 genomen besluit met inachtneming van de in dat besluit vastgestelde termijn. Het Agentschap deelt aan de bevoegde instantie van de betrokken lidstaat mee dat de informatie in zijn databank beschikbaar is.
3.
Het Agentschap controleert overeenkomstig artikel 20, lid 2, eerste en tweede alinea, elke bijgewerkte registratie op volledigheid. In gevallen waarin de aanpassing in overeenstemming is met artikel 12, lid 2, en lid 1, onder c), van dit artikel controleert het Agentschap de door de registrant verstrekte informatie op volledigheid, en is artikel 20, lid 2, mutatis mutandis van toepassing.
4.
In de gevallen waarop artikel 11 of 19 betrekking heeft, wordt de in lid 1, onder c), van dit artikel vermelde informatie door elke registrant afzonderlijk ingediend.
5.
Tegelijk met de indiening van bijgewerkte versie van de registratie wordt het overeenkomstige gedeelte van de overeenkomstig titel IX vereiste vergoeding betaald.
HOOFDSTUK 5
Overgangsbepalingen van toepassing op geleidelijk geïntegreerde stoffen en aangemelde stoffen
```

### eu-reach-regulation-1907-2006 p-664257a2900e221691598b92 (cited by lk-518ff733-4d4a-459d-bb7e-adb581fa379a, lk-857e1f06-a9b9-4113-af58-28e1e9da237e)

```text
Artikel 19
Gezamenlijke indiening van gegevens over geïsoleerde tussenproducten door meerdere registranten
1.
Wanneer een locatiegebonden geïsoleerd tussenproduct of een vervoerd geïsoleerd tussenproduct in de Gemeenschap door een of meer fabrikanten zal worden vervaardigd en/of door een of meer importeurs zal worden ingevoerd, geldt het volgende.
Behoudens lid 2 wordt de in artikel 17, lid 2, onder c) en d), en in artikel 18, lid 2, onder c) en d), vermelde informatie eerst ingediend door één fabrikant of importeur, die met de goedkeuring van de andere instemmende fabrikant(en) of importeur(s) optreedt (hierna „de hoofdregistrant” genoemd).
Elke registrant dient daarna afzonderlijk de in artikel 17, lid 2, onder a), b), e) en f), en artikel 18, lid 2, onder a), b), e) en f), vermelde informatie in.
2.
Een fabrikant of importeur kan de in artikel 17, lid 2, onder c) of d), en in artikel 18, lid 2, onder c) of d), bedoelde informatie afzonderlijk indienen indien:
a)
de gezamenlijke indiening daarvan onevenredig duur zou uitvallen; of
b)
de gezamenlijke indiening zou leiden tot de vrijgave van informatie die hij als commercieel gevoelig beschouwt en er een grote kans bestaat dat deze vrijgave hem aanzienlijke commerciële schade berokkent; of
c)
hij met de hoofdregistrant van mening verschilt over de keuze van de informatie.
Indien de punten a), b) of c) van toepassing zijn, licht de fabrikant of importeur bij de indiening van het dossier toe waarom de kosten onevenredig zijn, waarom er een grote kans bestaat dat de vrijgave van informatie aanzienlijke commerciële schade berokkent dan wel de redenen voor het meningsverschil, naargelang het geval.
3.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
HOOFDSTUK 4
Gemeenschappelijke bepalingen voor alle registraties
```

### eu-reach-regulation-1907-2006 p-1850c3209b2c5ac8e94a49d3 (cited by lk-518ff733-4d4a-459d-bb7e-adb581fa379a, lk-857e1f06-a9b9-4113-af58-28e1e9da237e)

```text
Artikel 20
Verplichtingen van het Agentschap
1.
Het Agentschap kent aan elke registratie een indieningsnummer toe dat in alle correspondentie over de registratie wordt vermeld totdat de registratie als volledig wordt beschouwd, en stelt een indieningsdatum vast, die overeenkomt met de datum waarop het Agentschap de registratie ontvangt.
2.
Het Agentschap controleert elke registratie op volledigheid, om zich ervan te vergewissen dat alle ingevolge de artikelen 10 en 12 dan wel artikel 17 of 18 vereiste elementen, alsmede de in artikel 6, lid 4, artikel 7, leden 1 en 5, artikel 17, lid 2, of artikel 18, lid 2, bedoelde registratievergoeding, zijn verstrekt. De controle op volledigheid omvat geen beoordeling van de kwaliteit of de geschiktheid van de ingediende gegevens of motiveringen.
Het Agentschap voert de controle op volledigheid uit binnen drie weken na de indieningsdatum, of binnen drie maanden na de toepasselijke uiterste termijn van artikel 23 voor registraties van geleidelijk geïntegreerde stoffen die worden ingediend in de periode van twee maanden die onmiddellijk aan die termijn voorafgaat.
Indien een registratie onvolledig is, deelt het Agentschap de registrant vóór het verstrijken van de in de tweede alinea bedoelde termijn van drie weken of drie maanden mee welke nadere informatie vereist is om de registratie aan te vullen, waarbij een redelijke uiterste termijn wordt vermeld. De registrant past zijn registratie aan en dient deze binnen de gestelde termijn bij het Agentschap in. Het Agentschap stuurt de registrant een bevestiging van de datum van indiening van de nadere informatie. Het Agentschap voert opnieuw een controle op volledigheid uit, waarbij de ingediende nadere informatie in aanmerking wordt genomen.
Het Agentschap wijst de registratie af indien de registrant zijn registratie niet binnen de gestelde termijn aanvult. De registratievergoeding wordt in dergelijke gevallen niet terugbetaald.
3.
Zodra de registratie volledig is, kent het Agentschap aan de betrokken stof een registratienummer en een registratiedatum toe, die overeenkomt met de datum van indiening. Het Agentschap deelt de betrokken registrant onverwijld het registratienummer en de registratiedatum mee. Het registratienummer dient te worden vermeld in alle verdere correspondentie over de registratie.
4.
Het Agentschap deelt de bevoegde instantie van de betrokken lidstaat binnen 30 dagen na de indieningsdatum mee dat in de databank van het Agentschap de volgende informatie beschikbaar is:
a)
het registratiedossier samen met het indienings- of registratienummer,
b)
de indienings- of registratiedatum,
c)
het resultaat van de controle op volledigheid, en
d)
```

### eu-reach-regulation-1907-2006 p-cad456b4756ff0ced7ebc03a (context by lk-518ff733-4d4a-459d-bb7e-adb581fa379a, lk-a9db5e49-f741-481d-9e45-53f92e7f7339)

```text
het eventuele verzoek om nadere informatie en de gestelde termijn overeenkomstig de derde alinea van lid 2.
De betrokken lidstaat is de lidstaat waar de vervaardiging plaatsvindt of waar de importeur is gevestigd.
Indien de fabrikant productielocaties in meer dan één lidstaat heeft, is de betrokken lidstaat de staat waar de statutaire zetel van de fabrikant gevestigd is. Ook de andere lidstaten waar de productielocaties gevestigd zijn, worden geïnformeerd.
Het Agentschap deelt terstond aan de bevoegde instantie van de betrokken lidstaat/lidstaten mee wanneer eventuele nadere door de registrant ingediende informatie, in de databank van het Agentschap beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig lid 2 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Wanneer door een nieuwe registrant bij het Agentschap aanvullende informatie voor een bepaalde stof wordt ingediend, deelt het Agentschap de bestaande registranten mee dat deze informatie voor de toepassing van artikel 22 in de databank beschikbaar is.
```

### eu-reach-regulation-1907-2006 p-f85c502a6dbbf43328689b1f (context by lk-6129fbf1-0490-4d2b-bf94-482446022ef9)

```text
Artikel 125
Taken van de lidstaten
De lidstaten onderhouden een systeem van officiële controles en andere op de situatie afgestemde activiteiten.
```

### eu-reach-regulation-1907-2006 p-6adfb97a9d7f8a1bf19fcf69 (context by lk-6e7543ae-a8b8-4ed0-9da7-f199ff5bb1d4, lk-9025590e-b3b6-44d1-bacf-77f84de113a4)

```text
Artikel 23
Specifieke bepalingen voor geleidelijk geïntegreerde stoffen
1.
```

### eu-reach-regulation-1907-2006 p-1467cc334d2d3dd5ed68f7d9 (cited by lk-9025590e-b3b6-44d1-bacf-77f84de113a4, lk-ea3f66f7-72b3-4ba8-b179-8c411b62a9a0)

```text
Artikel 5, artikel 6, artikel 7, lid 1, artikel 17, artikel 18 en artikel 21 zijn tot 1 december 2010 niet van toepassing op de volgende stoffen:
a)
geleidelijk geïntegreerde stoffen die overeenkomstig Richtlijn 67/548/EEG als kankerverwekkend, mutageen of giftig voor de voortplanting, categorie 1 of 2, zijn ingedeeld en na 1 juni 2007 ten minste eenmaal in hoeveelheden van 1 ton of meer per jaar per fabrikant of per importeur, in de Gemeenschap zijn vervaardigd of ingevoerd;
b)
geleidelijk geïntegreerde stoffen die overeenkomstig Richtlijn 67/548/EEG als zeer toxisch voor waterorganismen zijn ingedeeld en op lange termijn schadelijke effecten op het aquatisch milieu kunnen hebben (R50/53), en na 1 juni 2007 ten minste eenmaal in hoeveelheden van 100 ton of meer per jaar per fabrikant of per importeur, in de Gemeenschap zijn vervaardigd of ingevoerd;
c)
geleidelijk geïntegreerde stoffen die na 1 juni 2007 ten minste eenmaal in hoeveelheden van 1 000 ton of meer per jaar per fabrikant of per importeur, in de Gemeenschap zijn vervaardigd of ingevoerd.
2.
```

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (context by lk-bf40d693-6ca9-4c58-bf64-311b80a873d7)

```text
Artikel 2
Toepassing
1.
Deze verordening is niet van toepassing op:
a)
radioactieve stoffen die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;
b)
stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, die onder douanetoezicht vallen, tenzij zij worden bewerkt of verwerkt, en stoffen die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;
c)
niet-geïsoleerde tussenproducten;
d)
het vervoer van gevaarlijke stoffen en gevaarlijke stoffen in gevaarlijke ►M3 mengsels ◄ per spoor, over de weg, over de binnenwateren, over zee of door de lucht.
2.
Afvalstoffen, als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad ( 2 ), zijn geen stof, ►M3 mengsel ◄ of voorwerp in de zin van artikel 3 van deze verordening.
3.
De lidstaten kunnen in specifieke gevallen bepaalde stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, van de toepassing van deze verordening vrijstellen wanneer zulks noodzakelijk is in het belang van de defensie.
4.
Deze verordening is van toepassing onverminderd:
a)
de communautaire wetgeving inzake de arbeidsplaats en het milieu, met inbegrip van Richtlijn 89/391/EEG van de Raad van 12 juni 1989 betreffende de tenuitvoerlegging van maatregelen ter bevordering van de verbetering van de veiligheid en de gezondheid van de werknemers op het werk ( 3 ), Richtlijn 96/61/EG van de Raad van 24 september 1996 inzake geïntegreerde preventie en bestrijding van verontreiniging ( 4 ), Richtlijn 98/24/EG, Richtlijn 2000/60/EG van het Europees Parlement en de Raad van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid ( 5 ) en Richtlijn 2004/37/EG;
```

### eu-reach-regulation-1907-2006 p-a7ea385996f766e3e8ff88ef (cited by lk-bf40d693-6ca9-4c58-bf64-311b80a873d7)

```text
b)
Richtlijn 76/768/EEG ten aanzien van proeven met gewervelde dieren die onder het toepassingsgebied van deze richtlijn vallen.
5.
De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:
a)
in geneesmiddelen voor menselijk of diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor diergeneeskundig gebruik ( 6 ) en Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik ( 7 ) vallen;
b)
in levensmiddelen of diervoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wetgevingen der lidstaten inzake levensmiddelenadditieven die in voor menselijke voeding bestemde waren mogen worden gebruikt ( 8 ) vallen;
ii)
als aromastof in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG van de Raad van 22 juni 1988 betreffende de onderlinge aanpassing van de wetgevingen der lidstaten inzake aroma's voor gebruik in levensmiddelen en de uitgangsmaterialen voor de bereiding van die aroma's ( 9 ) en Beschikking 1999/217/EG van de Commissie van 23 februari 1999 tot vaststelling van een repertorium van in levensmiddelen gebruikte aromastoffen, dat is samengesteld in toepassing van Verordening (EG) nr. 2232/96 van het Europees Parlement en de Raad ( 10 ) vallen;
iii)
als toevoegingsmiddel in veevoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad van 22 september 2003 betreffende toevoegingsmiddelen voor diervoeding ( 11 ) valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG van de Raad van 30 juni 1982 betreffende bepaalde in diervoeding gebruikte producten ( 12 ) valt.
6.
Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:
a)
geneesmiddelen voor menselijk en diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004 en Richtlijn 2001/82/EG vallen en die gedefinieerd zijn in Richtlijn 2001/83/EG;
```

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (context by lk-bf40d693-6ca9-4c58-bf64-311b80a873d7)

```text
b)
cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;
c)
medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;
d)
in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii)
als aroma in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG en Beschikking 1999/217/EG vallen;
iii)
als toevoegingsmiddel voor diervoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
7.
Vrijgesteld van de titels II, V en VI zijn:
a)
de in bijlage IV opgenomen stoffen, omdat vanwege hun intrinsieke eigenschappen de risico's die ze veroorzaken op grond van toereikende informatie minimaal worden geacht;
b)
de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht en omdat het feit dat zij van deze titels zijn vrijgesteld, de doelstellingen van deze verordening onverlet laat;
```

### eu-reach-regulation-1907-2006 p-af920052be182d22871e8c1d (context by lk-e2fb8760-a477-410e-a3af-f8891062d1f6, lk-f4d18b32-0b51-4e16-bd7d-927af69a3c52)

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

### eu-reach-regulation-1907-2006 p-548d9f687863df2c5b660a89 (cited by lk-e2fb8760-a477-410e-a3af-f8891062d1f6, lk-f4d18b32-0b51-4e16-bd7d-927af69a3c52)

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

