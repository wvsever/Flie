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
  "seconds": 9.7,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-9cc308c2-6940-439e-bc0b-caa4951d488a

- inputSha256: `f70a487093cae11315c36f04a45926951a807fc4d7025a15939f9de6052ad0dc`
- dependencyDigests: `{}`
- passages: dpa-dpia-list-2019/p-e44a31f99e795318033d2914 (cited), dpa-dpia-list-2019/p-85e7f21af37880d130053f61 (cited), dpa-dpia-list-2019/p-9dec58f51e4ce26b19c9112d (cited), dpa-dpia-list-2019/p-2bbc310631ed9488a643713d (context), dpa-dpia-list-2019/p-2bd2595cbfb4a8d325c24e23 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9cc308c2-6940-439e-bc0b-caa4951d488a","kind":"obligation","title":"DPIA trigger: large-scale connected-sensor data analysis","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."},{"id":"e2","sourceId":"dpa-dpia-list-2019","passageId":"p-2bd2595cbfb4a8d325c24e23","quote":"wanneer er sprake is van een grootschalige verwerking van gegevens die gegeneerd worden\ndoor middel van toestellen met sensoren die via het internet of via een ander medium\ngegevens versturen"},{"id":"e3","sourceId":"dpa-dpia-list-2019","passageId":"p-e44a31f99e795318033d2914","quote":"verwerking dient om de economische situatie, de gezondheid, de persoonlijke voorkeuren of\ninteresses, betrouwbaarheid of gedrag, locatie of verplaatsingen van natuurlijke personen te\nanalyseren of te voorspellen;"},{"id":"e4","sourceId":"dpa-dpia-list-2019","passageId":"p-9dec58f51e4ce26b19c9112d","quote":"11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in\nwerking treden op 1 april 2019."}],"actor":{"text":"Controller considering one of the listed processing operations.","evidenceIds":["e1"]},"action":{"text":"Carry out a data protection impact assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Large-scale processing of connected-sensor data for analysing or predicting the specified personal characteristics, behaviour, location or movements.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before starting processing.","evidenceIds":["e1"]}],"limitations":["Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.","Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e4"],"note":"Start of the list of processing operations that need a data protection impact assessment, as stated in the list itself (Belgian Data Protection Authority, 2019). The list may be updated (point 10); whether a later list exists was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9cd4c355-ef74-4eb4-b2c6-3d860faef08d

- inputSha256: `40ae1e2ef5834ed32dabdeed60de370fd54cbf6ad15c0f722abcd55c47300371`
- dependencyDigests: `{}`
- passages: dpa-dpia-list-2019/p-e44a31f99e795318033d2914 (context), dpa-dpia-list-2019/p-85e7f21af37880d130053f61 (cited), dpa-dpia-list-2019/p-9dec58f51e4ce26b19c9112d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9cd4c355-ef74-4eb4-b2c6-3d860faef08d","kind":"deadline","title":"Belgian DPA Decision 01/2019 commencement","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."},{"id":"e2","sourceId":"dpa-dpia-list-2019","passageId":"p-9dec58f51e4ce26b19c9112d","quote":"11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in\nwerking treden op 1 april 2019."}],"actor":{"text":"Controller contemplating listed processing.","evidenceIds":["e1"]},"action":{"text":"Carry out a DPIA before commencing the processing.","evidenceIds":["e1"]},"timing":[{"text":"The decision states entry into force on 1 April 2019.","evidenceIds":["e2"]}],"limitations":["Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.","Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e2"],"note":"Start of the list of processing operations that need a data protection impact assessment, as stated in the list itself (Belgian Data Protection Authority, 2019). The list may be updated (point 10); whether a later list exists was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1f62b96-9e66-4f21-a493-e8c95417569e

- inputSha256: `c53c62e4f7cc681ecbc1ec99d59be74a721e2bddb6310644d6cecf9e22b7df3d`
- dependencyDigests: `{}`
- passages: dpa-dpia-list-2019/p-e44a31f99e795318033d2914 (context), dpa-dpia-list-2019/p-85e7f21af37880d130053f61 (cited), dpa-dpia-list-2019/p-9dec58f51e4ce26b19c9112d (cited), dpa-dpia-list-2019/p-c89fd233f131afe18971aa5e (context), dpa-dpia-list-2019/p-2bbc310631ed9488a643713d (cited), dpa-dpia-list-2019/p-2bd2595cbfb4a8d325c24e23 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c1f62b96-9e66-4f21-a493-e8c95417569e","kind":"obligation","title":"DPIA trigger: third-party data for refusal or termination of services","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."},{"id":"e2","sourceId":"dpa-dpia-list-2019","passageId":"p-2bbc310631ed9488a643713d","quote":"wanneer persoonsgegevens ingezameld worden bij derden om vervolgens in aanmerking te"},{"id":"e3","sourceId":"dpa-dpia-list-2019","passageId":"p-2bd2595cbfb4a8d325c24e23","quote":"worden genomen bij de beslissing om een welbepaalde dienstverleningsovereenkomst met\neen natuurlijke persoon te weigeren of stop te zetten;"},{"id":"e4","sourceId":"dpa-dpia-list-2019","passageId":"p-9dec58f51e4ce26b19c9112d","quote":"11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in\nwerking treden op 1 april 2019."}],"actor":{"text":"Controller considering one of the listed processing operations.","evidenceIds":["e1"]},"action":{"text":"Carry out a data protection impact assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Collecting personal data from third parties for consideration when deciding to refuse or terminate a specific service agreement with a natural person.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before starting processing.","evidenceIds":["e1"]}],"limitations":["Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.","Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e4"],"note":"Start of the list of processing operations that need a data protection impact assessment, as stated in the list itself (Belgian Data Protection Authority, 2019). The list may be updated (point 10); whether a later list exists was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d89e89c3-6805-4aed-9243-c8c5e8f2d7d3

- inputSha256: `5cd22bcefe4a6d52e3abcb990575aade9b9e3a3b22bd6e18275f9a59f8602bad`
- dependencyDigests: `{}`
- passages: dpa-dpia-list-2019/p-e44a31f99e795318033d2914 (context), dpa-dpia-list-2019/p-85e7f21af37880d130053f61 (cited), dpa-dpia-list-2019/p-9dec58f51e4ce26b19c9112d (cited), dpa-dpia-list-2019/p-2bbc310631ed9488a643713d (context), dpa-dpia-list-2019/p-2bd2595cbfb4a8d325c24e23 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d89e89c3-6805-4aed-9243-c8c5e8f2d7d3","kind":"obligation","title":"DPIA trigger: systematic exchange of sensitive data among controllers","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."},{"id":"e2","sourceId":"dpa-dpia-list-2019","passageId":"p-2bd2595cbfb4a8d325c24e23","quote":"wanneer er op systematische wijze bijzondere categorieën van persoonsgegevens in de zin\nvan artikel 9 van de AVG3 of gegevens van zeer persoonlijke aard (zoals gegevens over\narmoede, werkloosheid, betrokkenheid van jeugdzorg of maatschappelijk werk, gegevens\nomtrent huishoudelijke en privé-activiteiten, locatiegegevens) systematisch worden\nuitgewisseld tussen meerdere verwerkingsverantwoordelijken;"},{"id":"e3","sourceId":"dpa-dpia-list-2019","passageId":"p-9dec58f51e4ce26b19c9112d","quote":"11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in\nwerking treden op 1 april 2019."}],"actor":{"text":"Controller considering one of the listed processing operations.","evidenceIds":["e1"]},"action":{"text":"Carry out a data protection impact assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Systematic exchange between multiple controllers of GDPR article 9 special categories or highly personal data (including listed location data).","evidenceIds":["e2"]}],"timing":[{"text":"Before starting processing.","evidenceIds":["e1"]}],"limitations":["Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.","Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e3"],"note":"Start of the list of processing operations that need a data protection impact assessment, as stated in the list itself (Belgian Data Protection Authority, 2019). The list may be updated (point 10); whether a later list exists was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e21cfd72-188c-456c-ab96-95b1081397e3

- inputSha256: `e7f875870f9683ad7ddec93a25b19811a5f309a305f79d368c4dd254300c7519`
- dependencyDigests: `{}`
- passages: dpa-dpia-list-2019/p-e44a31f99e795318033d2914 (context), dpa-dpia-list-2019/p-85e7f21af37880d130053f61 (cited), dpa-dpia-list-2019/p-9dec58f51e4ce26b19c9112d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e21cfd72-188c-456c-ab96-95b1081397e3","kind":"obligation","title":"DPIA trigger: large-scale systematic automated behaviour monitoring","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."},{"id":"e2","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"wanneer er sprake is van grootschalige verwerkingen van persoonsgegevens waarbij op\nsystematische wijze via geautomatiseerde verwerking gedrag 4 van natuurlijke personen\ngeobserveerd, verzameld, vastgelegd of beïnvloed wordt, inclusief voor\nadvertentiedoeleinden."},{"id":"e3","sourceId":"dpa-dpia-list-2019","passageId":"p-9dec58f51e4ce26b19c9112d","quote":"11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in\nwerking treden op 1 april 2019."}],"actor":{"text":"Controller considering one of the listed processing operations.","evidenceIds":["e1"]},"action":{"text":"Carry out a data protection impact assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Large-scale personal-data processing involving systematic automated observation, collection, recording or influencing of natural persons' behaviour, including advertising.","evidenceIds":["e2"]}],"timing":[{"text":"Before starting processing.","evidenceIds":["e1"]}],"limitations":["Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.","Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e3"],"note":"Start of the list of processing operations that need a data protection impact assessment, as stated in the list itself (Belgian Data Protection Authority, 2019). The list may be updated (point 10); whether a later list exists was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee2fdccf-2707-4742-9e85-d90d6bc56818

- inputSha256: `b0f23d456fd9f7b63258f90a7386260fe8d421ea950b552d79fdb15a7f9bca0f`
- dependencyDigests: `{}`
- passages: dpa-dpia-list-2019/p-e44a31f99e795318033d2914 (context), dpa-dpia-list-2019/p-85e7f21af37880d130053f61 (cited), dpa-dpia-list-2019/p-9dec58f51e4ce26b19c9112d (cited), dpa-dpia-list-2019/p-c89fd233f131afe18971aa5e (context), dpa-dpia-list-2019/p-2bbc310631ed9488a643713d (cited), dpa-dpia-list-2019/p-2bd2595cbfb4a8d325c24e23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee2fdccf-2707-4742-9e85-d90d6bc56818","kind":"obligation","title":"DPIA trigger: public-access biometric identification","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."},{"id":"e2","sourceId":"dpa-dpia-list-2019","passageId":"p-2bbc310631ed9488a643713d","quote":"wanneer de verwerking gebruik maakt van biometrische gegevens1 met het oog op de unieke\nidentificatie van betrokkenen die zich in een openbare ruimte bevinden of in privéruimten die\ntoegankelijk zijn voor het publiek;"},{"id":"e3","sourceId":"dpa-dpia-list-2019","passageId":"p-9dec58f51e4ce26b19c9112d","quote":"11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in\nwerking treden op 1 april 2019."}],"actor":{"text":"Controller considering one of the listed processing operations.","evidenceIds":["e1"]},"action":{"text":"Carry out a data protection impact assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Use of biometric data for unique identification of data subjects in public spaces or publicly accessible private spaces.","evidenceIds":["e2"]}],"timing":[{"text":"Before starting processing.","evidenceIds":["e1"]}],"limitations":["Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.","Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e3"],"note":"Start of the list of processing operations that need a data protection impact assessment, as stated in the list itself (Belgian Data Protection Authority, 2019). The list may be updated (point 10); whether a later list exists was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-15218c55-c49b-4153-8f07-45df833ba8ed

- inputSha256: `1c741047093586c457800533e90b9bd57e802ef5e34743ac4ed97ad78457f3fb`
- dependencyDigests: `{}`
- passages: e-invoicing-act-2024-02-06/p-e170a4554de73e6f41a2b130 (cited), e-invoicing-act-2024-02-06/p-d87d3365b15a57a74670e78f (cited), e-invoicing-act-2024-02-06/p-1324021cb3b7c19d3b0b302b (context), e-invoicing-act-2024-02-06/p-cdb45f336a50b1ec11c7c9fe (context), e-invoicing-act-2024-02-06/p-2dd6b3b1019db7057dcf42f5 (context), e-invoicing-act-2024-02-06/p-c19f7a0b73d1a65801fa0749 (cited), e-invoicing-act-2024-02-06/p-d9fc305190d6bf5f734416c2 (context), e-invoicing-act-2024-02-06/p-38022d1c9a73939346b63967 (context), e-invoicing-act-2024-02-06/p-319c7fd70fb47c8991670cf3 (cited), e-invoicing-act-2024-02-06/p-3836f7dbba274702a4f4308f (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context), vat-code-art-53/p-930807156088e5c12bd18567 (context), vat-code-art-53/p-4d2f6444f87e62a8312e3cf7 (cited), vat-code-art-53/p-64c2b918c9e2b7746d02a419 (context), vat-royal-decree-2025-12-17/p-58b4d3b92841bde9a7607a14 (context), vat-royal-decree-2025-12-17/p-4c03bd477a1f891072dcf986 (cited), vat-royal-decree-2025-12-17/p-9063aa21e38d8d60521a8afc (context), vat-circular-2026-c-65/p-0c707c999096dd70bcb42927 (context), vat-circular-2026-c-65/p-017285ab0be381d6a725d583 (cited), vat-circular-2026-c-65/p-01ca55602f2ddb2e5fa8375c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15218c55-c49b-4153-8f07-45df833ba8ed","kind":"obligation","title":"From 1 January 2026 a taxable person established in Belgium (not a taxable person to which the scheme of VAT Code art. 56 applies, which the archived texts distinguish as the flat-rate scheme from the small-enterprise exemption scheme of arts. 56bis to 56undecies, nor a bankrupt for the bankrupt activity) must issue, or have issued in its name, a structured electronic invoice for non-exempt supplies of goods or services to a taxable person that must give its Belgian VAT number (or a VAT-unit member), including invoices for advance payments (from 20 February 2026 only where the customer must give the VAT number of VAT Code art. 50, § 1, first paragraph, 1°, and not where the customer cannot receive it for technical reasons: Act of 10 February 2026 art. 4); a structured electronic invoice is one drawn up, sent and received in a structured electronic form allowing automatic processing (Act of 6 February 2024 arts. 2, 3 and 6; VAT Code arts. 1 § 13, 3° and 53 § 2bis)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"reikt de in Belgi"},{"id":"e2","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit"},{"id":"e3","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:"},{"id":"e4","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50,"},{"id":"e5","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1"},{"id":"e6","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-e170a4554de73e6f41a2b130","quote":"\"gestructureerde elektronische factuur\": een elektronische factuur die is opgesteld, verzonden en ontvangen in een gestructureerde elektronische vorm die automatische en elektronische verwerking ervan mogelijk maakt."},{"id":"e7","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-c19f7a0b73d1a65801fa0749","quote":"Art. 6.Deze wet treedt in werking op 1 januari 2026."},{"id":"e8","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-319c7fd70fb47c8991670cf3","quote":"Inwerkingtreding : 1 januari 2026"},{"id":"e9","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:"},{"id":"e10","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"ofwel, een btw-eenheid in de zin van artikel 4,"},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen."},{"id":"e12","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2."},{"id":"e13","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het eerste lid, 1°, a), worden de woorden \"of 3° \" opgeheven;"},{"id":"e14","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"de paragraaf wordt aangevuld met een lid, luidende:"},{"id":"e15","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1"},{"id":"e16","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e17","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"},{"id":"e18","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen"},{"id":"e19","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen"},{"id":"e20","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"In afwijking van het eerste lid is de in de artikelen 56bis tot en met 56undecies, bedoelde belastingplichtige gehouden tot de in het eerste lid, 1°, bepaalde verplichtingen."},{"id":"e21","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-4c03bd477a1f891072dcf986","quote":"de forfaitaire regeling of de vrijstellingsregeling voor kleine ondernemingen"},{"id":"e22","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-4c03bd477a1f891072dcf986","quote":"le régime forfaitaire prévu à l'article 56 du Code et d'autre part, le régime de la franchise de la taxe prévu aux article 56bis à 56undecies du Code"},{"id":"e23","sourceId":"vat-circular-2026-c-65","passageId":"p-017285ab0be381d6a725d583","quote":"bijzondere vrijstellingsregeling van belasting waarin de artikelen 56bis tot en met 56undecies van het Btw-Wetboek voorzien"}],"actor":{"text":"Taxable person established in Belgium, excluding taxable persons to which the scheme of VAT Code art. 56 applies (the flat-rate scheme in the archived texts, which distinguish it from the small-enterprise exemption scheme of arts. 56bis to 56undecies; art. 56 itself is not archived) and bankrupt taxable persons for the bankrupt activity.","evidenceIds":["e1","e2","e20","e21","e22","e23"]},"action":{"text":"Issue (or have issued in its name by the customer or a third party) a structured electronic invoice for supplies not exempt under VAT Code art. 44 to a taxable person that must communicate its Belgian VAT number for the transaction, or to a VAT unit through a member's sub-number; also when VAT becomes chargeable on (part of) the price in advance.","evidenceIds":["e2","e3","e4","e5","e9","e10"]},"conditions":[{"text":"A structured electronic invoice is drawn up, sent and received in a structured electronic form allowing its automatic and electronic processing (new VAT Code art. 1 § 13, 3°).","evidenceIds":["e6"]}],"exceptions":[{"text":"The consolidated VAT Code art. 53 § 2bis (FisconetPlus copy, archived as vat-code-art-53) has a last paragraph that the Act of 6 February 2024 did not contain: no structured electronic invoice is due when the recipient cannot, for technical reasons, receive it itself or through a third party; an ordinary invoice under § 2 is then still due; the paragraph was added by the Act of 10 February 2026, art. 4, 4°, in force on its publication on 20 February 2026 (art. 22), so it did not apply from 1 January to 19 February 2026 (see also lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1).","evidenceIds":["e11","e12","e14","e15","e16","e17"]}],"timing":[{"text":"In force from 1 January 2026 (Act art. 6, first paragraph; Justel header).","evidenceIds":["e7","e8"]},{"text":"From 1 January to 19 February 2026 the customer condition of point a) covered a taxable person that must give its VAT number under VAT Code art. 50, § 1, first paragraph, 1° or 3°; from 20 February 2026 (Act of 10 February 2026, art. 4, 1°, in force on its publication under art. 22) it covers only the VAT number under 1°.","evidenceIds":["e19","e13","e15","e16","e17","e18"]}],"limitations":["Research package rq-fb45ed2cfe34533f4f5bd1488dfd73f8. Passages cited: p-319c7fd70fb47c8991670cf3, p-d87d3365b15a57a74670e78f, p-c19f7a0b73d1a65801fa0749. Context: art. 2 p-e170a4554de73e6f41a2b130 (outside the package).","Text read in the archived Justel copy of the Act of 6 February 2024 introducing structured e-invoicing (e-invoicing-act-2024-02-06, Dutch), with text updates to 20 February 2026 per its title note; it is an amending act, so the consolidated VAT Code and Income Tax Code articles it changes were not read in their current wording here. The force of the 2026 changes to § 2bis is recorded under timing and exceptions (LR5 improvement line). Some quotes stop before a character that an earlier extraction had decoded wrongly.","Art. 6 had a second paragraph that was removed by the Act of 10 February 2026 (in force 2 March 2026); its former content was not read, so any transitional tolerance it held is unknown here. The technical standards (Peppol by default) are in the royal decree of 8 July 2025, covered by existing propositions such as lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59 and lk-d7e5b888-c01e-4d13-b322-099301f2c4b0. The consolidated VAT Code art. 53 § 2bis (archived as vat-code-art-53, FisconetPlus, p-72f5aef3b5b710f5b8d1cbdc) was compared in the second-opinion review: its first paragraph matches the text quoted here except that point a) names only the VAT number of art. 50, § 1, first paragraph, 1° where the Act of 6 February 2024 says \"1° of 3°\" (this is the amendment by the Act of 10 February 2026, art. 4, 1°, in force 20 February 2026, not a discrepancy between copies; see timing and lk-99e8ade9-067c-49b8-9429-8d0eca0867d0), and it adds the technical-reasons paragraph stated under exceptions. For Flie: invoices to business customers need a structured e-invoice route (an export to the company's Peppol provider); Flie must not claim an invoice was delivered unless the provider confirms it.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-11: the Act of 10 February 2026 (vat-act-2026-02-10, art. 4, 1° and 4°, p-d9d5b6332b4e8f674b6b1eaa; art. 22, p-8bd2777ad890a4792ee54968; published 20 February 2026, p-4b897e01956cfb4b2be81cb2) settles the earlier open points: it deleted 'of 3°' from § 2bis, first paragraph, 1°, a), and added the technical-reasons paragraph, both in force on 20 February 2026, which FisconetPlus confirms (vat-code-art-53 history, p-c9b411e2e9d0e3a98e4a8e2c). Timing and exception now give both periods; the stale 'not verified' and 'copies differ' notes were replaced.","LR5 improvement 2026-12-11 (second round): the excluded group was mislabelled 'the small-business exemption scheme of VAT Code art. 56'. § 2bis excludes only taxable persons 'op wie de in artikel 56 bedoelde regeling van toepassing is'; the text of art. 56 is not archived. In the archived texts art. 56 is the flat-rate scheme: the government delegate's answer quoted in the Council of State opinion in the file of the royal decree of 17 December 2025 (vat-royal-decree-2025-12-17, p-4c03bd477a1f891072dcf986; the opinion itself lists 'de forfaitaire regeling of de vrijstellingsregeling voor kleine ondernemingen') distinguishes 'le régime forfaitaire prévu à l'article 56 du Code' from 'le régime de la franchise de la taxe prévu aux article 56bis à 56undecies du Code'; VAT Code art. 53, § 1, second paragraph (vat-code-art-53, p-4d2f6444f87e62a8312e3cf7) places the small-enterprise taxable persons in arts. 56bis to 56undecies, as circular 2026/C/65 (guidance, not law; p-017285ab0be381d6a725d583) also does. Title and actor now say this. § 2bis names no exclusion for taxable persons under arts. 56bis to 56undecies; whether their supplies fall within § 2bis, first paragraph, 1° (supplies other than those exempt under art. 44) is not settled by the texts read and is left open here, not inferred. Arts. 56 and 56bis to 56undecies are to be archived before either reading is relied on.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-act-2024-02-06, vat-act-2026-02-10, vat-royal-decree-2025-12-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e15","e16","e17"],"note":"Act of 10 February 2026, art. 22: the amended wording and exceptions apply from publication on 20 February 2026, the latest start among the parts stated. The basic duty to issue structured invoices has applied since 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-14062e7f-e05c-424e-ae14-b3b95c7adb14

- inputSha256: `d59d46e771b80316d2c4a2cd89bed1d16ef95aeb994d394d395139c1396ac90c`
- dependencyDigests: `{}`
- passages: e-invoicing-public-procurement-royal-decree-2022/p-fb7bb414c7d2a4264551b150 (context), e-invoicing-public-procurement-royal-decree-2022/p-1c608ba8895c76e681ef39a6 (cited), e-invoicing-public-procurement-royal-decree-2022/p-d7e503c75f422d98a1da9b7a (context), public-procurement-act-2016/p-33abca544092245cea878e27 (context), public-procurement-act-2016/p-1816f8fc2e943a7cd09f740b (cited), public-procurement-act-2016/p-a3c1ad27dba4ef74531ec7b5 (context), e-invoicing-public-procurement-royal-decree-2022/p-ffc9154f30d59ed16bcafce7 (context), e-invoicing-public-procurement-royal-decree-2022/p-b9c52176bf7a38c65868b57b (cited), e-invoicing-public-procurement-royal-decree-2022/p-718bb590f1515bed62e45ee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14062e7f-e05c-424e-ae14-b3b95c7adb14","kind":"obligation","title":"Public procurement e-invoicing: contracting authorities mention the economic operators' duty to send electronic invoices in the contract documents (Public Procurement Act art. 14/1, first paragraph); the Report to the King (guidance, not law) adds that they may impose stricter e-invoicing measures and state them in the contract documents","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"Het Mercurius portaal biedt een gratis oplossing. Via een internetformulier kunnen ondernemers hun facturen die gericht zijn aan aanbesteders die om elektronische facturen verzoeken ingeven"},{"id":"e2","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"Tot slot wordt eraan herinnerd dat het de aanbesteders of hun voogdijinstanties vrij staat om strengere maatregelen te nemen op het vlak van elektronische facturering."},{"id":"e3","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"Zo zouden zij bijvoorbeeld kunnen beslissen om het temporeel toepassingsgebied aan te passen (waarbij ze een datum voorzien vroeger dan de datum van inwerkingtreding) of om het materieel toepassingsgebied aan te passen"},{"id":"e4","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"Echter zal de aanbesteder die gebruik wenst te maken van strengere maatregelen dit moeten aangeven in zijn opdrachtdocumenten."},{"id":"e5","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"richtlijn 2014/55/EU in overweging 35 de lidstaten de mogelijkheid biedt te besluiten dat in het kader van overheidsopdrachten alleen elektronische facturen worden uitgereikt"},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"De ondernemers moeten hun facturen elektronisch naar de aanbesteders versturen. Deze laatsten vermelden deze verplichting in de opdrachtdocumenten."},{"id":"e7","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Het eerste lid is niet van toepassing op de opdrachten geplaatst door autonome overheidsbedrijven als bedoeld in artikel 54/1 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven of door personen die genieten van bijzondere of exclusieve rechten."},{"id":"e8","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Het eerste lid is evenmin van toepassing op de opdrachten die worden geplaatst in het kader van ontwikkelingssamenwerking, die worden geplaatst door diplomatieke vertegenwoordigingen of consulaten of die worden geplaatst in het kader van de deelname aan een internationale tentoonstelling van het Internationaal Bureau van Tentoonstellingen."},{"id":"e9","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Dit artikel is niet van toepassing op opdrachten waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning."},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"(1)<Ingevoegd bij W 2019-04-07/03, art. 6, 002; Inwerkingtreding : 01-03-2024>"},{"id":"e11","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-b9c52176bf7a38c65868b57b","quote":"Het bedrag bedoeld in artikel 14/1, vierde lid, van de wet van 17 juni 2016 inzake overheidsopdrachten, ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde."}],"actor":{"text":"Contracting authorities (aanbesteders) under the Public Procurement Act of 17 June 2016.","evidenceIds":["e6"]},"action":{"text":"Mention in the contract documents the economic operators' obligation to send their invoices electronically to the contracting authorities (art. 14/1, first paragraph). Guidance only, not law: the Report to the King on the royal decree of 9 March 2022 recalls that contracting authorities or their supervisory authorities are free to impose stricter e-invoicing measures, for example an earlier start date or e-invoicing for contracts excluded from the Act, and says that an authority that does so is to state it in its contract documents. Background in the same Report, neither a condition nor an exception: Directive 2014/55/EU recital 35 lets Member States decide that only electronic invoices are issued in public procurement, and the Mercurius portal offered a free web form for invoices to authorities that request electronic invoices (current availability not verified).","evidenceIds":["e6","e2","e3","e4","e5","e1"]},"exceptions":[{"text":"The first paragraph (the operators' duty and this mention) does not apply to contracts placed by autonomous public enterprises (art. 54/1 of the law of 21 March 1991) or by persons enjoying special or exclusive rights, nor to contracts placed in the framework of development cooperation, by diplomatic missions or consulates, or for participation in an exhibition of the International Exhibitions Bureau (art. 14/1, third paragraph).","evidenceIds":["e7","e8"]},{"text":"Art. 14/1 does not apply to contracts whose estimated amount is lower than or equal to the amount set by the King (fourth paragraph), EUR 3,000 excluding VAT (royal decree of 9 March 2022, art. 2; see the separate threshold proposition lk-27879d01-4a2c-4451-9df3-196f584928a2).","evidenceIds":["e9","e11"]}],"timing":[{"text":"Art. 14/1 was inserted by the law of 7 April 2019, art. 6; the Justel note gives entry into force on 1 March 2024, the last phase date (the phased start dates are in the separate deadline proposition lk-ab851672-8b75-44b9-89f1-367735f80a65).","evidenceIds":["e10"]}],"limitations":["Research package rq-301457c0d567adf6bf8978e3f0c79358.","Source: royal decree of 9 March 2022 (e-invoicing-public-procurement-royal-decree-2022), Justel consolidated Dutch text with updates to 21 September 2023, including the amendment by the royal decree of 4 September 2023. The passages have no version ID; later amendments and force on the research date (8 December 2026) were not verified against the Belgian Official Gazette.","Public Procurement Act of 17 June 2016 (public-procurement-act-2016), Justel consolidated Dutch text with updates to 16 February 2026; art. 14/1 is cited from it. Its passages have no version ID; force on the research date was not verified against the Belgian Official Gazette.","The Report to the King is an explanatory document, not law. Whether the Mercurius web form still exists and is free on 8 December 2026 was not verified.","For Flie: when a public client's contract documents require electronic invoices below EUR 3,000 or earlier than the decree, the company follows the contract; Flie can only record the contract's requirement as the company's own data.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the obligation now rests on the binding Public Procurement Act art. 14/1, first paragraph (contracting authorities mention the e-invoicing obligation in the contract documents), with its third- and fourth-paragraph exclusions and the art. 14/1 commencement note. The Report to the King's statement on stricter measures is kept, labelled as guidance that sets no obligation; the Mercurius web form and recital 35 moved out of exceptions and conditions into background. All earlier evidence is kept."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-01","evidenceIds":["e10"],"note":"Start Justel shows for the insertion of art. 14/1 of the Public Procurement Act of 17 June 2016 by the Act of 7 April 2019. For higher-value contracts the duty may have started earlier in phases; the Report to the King is guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-27879d01-4a2c-4451-9df3-196f584928a2

- inputSha256: `7cd5a4bf316f3691a46ec93caed679737c0e8780b2ad09ca35e931de2af99d6d`
- dependencyDigests: `{}`
- passages: e-invoicing-public-procurement-royal-decree-2022/p-fb7bb414c7d2a4264551b150 (context), e-invoicing-public-procurement-royal-decree-2022/p-1c608ba8895c76e681ef39a6 (cited), e-invoicing-public-procurement-royal-decree-2022/p-d7e503c75f422d98a1da9b7a (context), e-invoicing-public-procurement-royal-decree-2022/p-ab9503db35d49f94bffd82af (cited), e-invoicing-public-procurement-royal-decree-2022/p-dd5ab5a29e06e83e4d669a2c (context), e-invoicing-public-procurement-royal-decree-2022/p-47c17432b9b12367a44beca2 (cited), e-invoicing-public-procurement-royal-decree-2022/p-6a7b106157457430cd89c2f0 (context), e-invoicing-public-procurement-royal-decree-2022/p-ffc9154f30d59ed16bcafce7 (cited), e-invoicing-public-procurement-royal-decree-2022/p-b9c52176bf7a38c65868b57b (cited), e-invoicing-public-procurement-royal-decree-2022/p-718bb590f1515bed62e45ee8 (cited), e-invoicing-public-procurement-royal-decree-2022/p-0c71a679d886f7a2caf3ea2a (cited), e-invoicing-public-procurement-royal-decree-2022/p-ba965535245aab8f1d28ed83 (cited), public-procurement-act-2016/p-33abca544092245cea878e27 (context), public-procurement-act-2016/p-1816f8fc2e943a7cd09f740b (cited), public-procurement-act-2016/p-a3c1ad27dba4ef74531ec7b5 (context), e-invoicing-public-procurement-royal-decree-2022/p-e5fa7ac974d9e7eb28439c8d (context), e-invoicing-public-procurement-royal-decree-2022/p-9d945952a1f81b30327cd8b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27879d01-4a2c-4451-9df3-196f584928a2","kind":"exception","title":"Public procurement e-invoicing: no duty to send electronic invoices for public contracts and concessions with an estimated value at or below EUR 3,000 excluding VAT (royal decree of 9 March 2022, arts. 2-4); advisory bodies called the threshold very low","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"In het onderhavige besluit wordt dit bedrag bepaald op 3 000 euro, exclusief belasting over de toevoegde waarde zowel voor de opdrachten in de klassieke en de speciale sectoren en voor de concessieovereenkomsten als voor de opdrachten op defensie- en veiligheidsgebied."},{"id":"e2","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"Hieruit volgt dat de ondernemers in beginsel niet genoodzaakt zijn hun facturen op elektronische wijze over te maken aan de aanbesteders wanneer de geraamde waarde lager is dan of gelijk is aan 3 000 euro."},{"id":"e3","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ab9503db35d49f94bffd82af","quote":"De artikelen 2 tot 4 van het ontwerp voorzien in een vrijstelling van de voormelde verplichtingen inzake elektronische facturering voor overheidsopdrachten en concessieovereenkomsten met een geraamde waarde tot en met 3.000 euro (exclusief belasting over de toegevoegde waarde)."},{"id":"e4","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ab9503db35d49f94bffd82af","quote":"luidens welke bepalingen het betrokken artikel niet van toepassing is op opdrachten of concessies waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning."},{"id":"e5","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ab9503db35d49f94bffd82af","quote":"Daarnaast wordt in de adviezen van de Hoge Raad voor de Zelfstandigen en de KMO en de Commissie voor de overheidsopdrachten bij het ontwerp onder meer gesteld dat deze drempel \"zeer laag\" is. Beide adviesorganen stellen een hogere drempel voor."},{"id":"e6","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-47c17432b9b12367a44beca2","quote":"dient het verslag aan de Koning te worden aangepast waar vermeld wordt"},{"id":"e7","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-b9c52176bf7a38c65868b57b","quote":"Het bedrag bedoeld in artikel 14/1, vierde lid, van de wet van 17 juni 2016 inzake overheidsopdrachten, ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde."},{"id":"e8","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-718bb590f1515bed62e45ee8","quote":"Het bedrag bedoeld in artikel 32/1, vierde lid, van de wet van 17 juni 2016 betreffende de concessieovereenkomsten, ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde."},{"id":"e9","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-0c71a679d886f7a2caf3ea2a","quote":"ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde."},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Dit artikel is niet van toepassing op opdrachten waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning."},{"id":"e11","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ba965535245aab8f1d28ed83","quote":"Het onderhavige koninklijk besluit treedt in werking op de dag bepaald in artikel 1, 3"},{"id":"e12","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"op 1 maart 2024, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan 30 000 euro exclusief belasting over de toegevoegde waarde"}],"actor":{"text":"Economic operators invoicing contracting authorities under public contracts, concessions or defence and security contracts.","evidenceIds":["e1","e3"]},"action":{"text":"Are in principle not required to send their invoices electronically where the estimated value of the contract or concession is lower than or equal to EUR 3,000 excluding VAT.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The binding exclusion is Public Procurement Act art. 14/1, last (fourth) paragraph: the article does not apply to contracts whose estimated amount is lower than or equal to the amount the King sets; it disapplies the whole article, not only the operators' duty. Concessions Act art. 32/1 and Defence Procurement Act art. 11/1 have the same fourth-paragraph wording according to the Council of State opinion (those Acts are not archived); the Council of State asked the Report to the King to be aligned with that wording.","evidenceIds":["e10","e4","e6"]}],"timing":[{"text":"Arts. 2 to 4 enter into force with the decree on the day fixed in art. 1, 3°, which the royal decree of 4 September 2023 set at 1 March 2024 (art. 5).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"EUR 3,000 excluding VAT, the same amount for classic and special-sector contracts, concessions and defence and security contracts, as an estimated contract value, not an invoice amount. The High Council for the Self-employed and SMEs and the Commission for public procurement called it very low and proposed a higher threshold.","evidenceIds":["e7","e8","e9","e1","e3","e5"]}],"limitations":["Research package rq-301457c0d567adf6bf8978e3f0c79358.","Source: royal decree of 9 March 2022 (e-invoicing-public-procurement-royal-decree-2022), Justel consolidated Dutch text with updates to 21 September 2023, including the amendment by the royal decree of 4 September 2023. The passages have no version ID; later amendments and force on the research date (8 December 2026) were not verified against the Belgian Official Gazette.","Arts. 2-4 of the decree set the amount and are cited directly (e7 to e9). The Report to the King and the Council of State opinion, also cited, are preparatory documents and not law. The opinion records that the High Council for the Self-employed and SMEs and the Commission for public procurement found the threshold very low and proposed a higher one; the decree kept EUR 3,000.","Contracting authorities may impose electronic invoicing below the threshold in their contract documents (see the separate proposition on stricter measures).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The EUR 3,000 exclusion is a public-procurement rule only. It does not lift the separate structured e-invoicing duty of VAT Code art. 53, § 2bis (from 1 January 2026) where that duty applies to the customer; that duty is recorded in other propositions.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-b, the archived Public Procurement Act art. 14/1, last paragraph, is cited as the operative exclusion (the Report and the opinion remain context), the 1 March 2024 application date of arts. 2 to 4 was added, and a limitation separates this threshold from the VAT structured e-invoicing duty."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-01","evidenceIds":["e11","e12"],"note":"Art. 5 of the royal decree of 9 March 2022 brings the decree into force on the day of its art. 1, 3°, which is 1 March 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab851672-8b75-44b9-89f1-367735f80a65

- inputSha256: `f0c95687fada2d9a58d9936b400866b2d411da8248f23b629713a571b019e861`
- dependencyDigests: `{}`
- passages: e-invoicing-public-procurement-royal-decree-2022/p-dcf5c7781a2e4d8e337dcc5e (context), e-invoicing-public-procurement-royal-decree-2022/p-28770c8259d45b15ccfffa3c (cited), e-invoicing-public-procurement-royal-decree-2022/p-941a229e458a9782636e5493 (context), e-invoicing-public-procurement-royal-decree-2022/p-9d945952a1f81b30327cd8b5 (context), e-invoicing-public-procurement-royal-decree-2022/p-ffc9154f30d59ed16bcafce7 (cited), e-invoicing-public-procurement-royal-decree-2022/p-b9c52176bf7a38c65868b57b (cited), e-invoicing-public-procurement-royal-decree-2022/p-fb7bb414c7d2a4264551b150 (context), e-invoicing-public-procurement-royal-decree-2022/p-1c608ba8895c76e681ef39a6 (cited), e-invoicing-public-procurement-royal-decree-2022/p-d7e503c75f422d98a1da9b7a (context), e-invoicing-public-procurement-royal-decree-2022/p-ab9503db35d49f94bffd82af (cited), e-invoicing-public-procurement-royal-decree-2022/p-dd5ab5a29e06e83e4d669a2c (context), public-procurement-act-2016/p-33abca544092245cea878e27 (context), public-procurement-act-2016/p-1816f8fc2e943a7cd09f740b (cited), public-procurement-act-2016/p-a3c1ad27dba4ef74531ec7b5 (context), e-invoicing-public-procurement-royal-decree-2022/p-718bb590f1515bed62e45ee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab851672-8b75-44b9-89f1-367735f80a65","kind":"deadline","title":"Public procurement e-invoicing: the economic operators' duty to send electronic invoices to contracting authorities (arts. 6, 14 and 20 of the Act of 7 April 2019) starts in phases by estimated contract value; for contracts under EUR 30,000 excluding VAT it applies to contracts tendered or ordered from 1 March 2024 (royal decree of 9 March 2022, art. 1 as amended in 2023)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-28770c8259d45b15ccfffa3c","quote":"9 MAART 2022. - Koninklijk besluit tot vaststelling van de modaliteiten aangaande de verplichting voor de ondernemers op het gebied van de elektronische facturering in het kader van overheidsopdrachten en concessieovereenkomsten"},{"id":"e2","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-28770c8259d45b15ccfffa3c","quote":"Publicatie: 31 maart 2022"},{"id":"e3","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-28770c8259d45b15ccfffa3c","quote":"tekstbijwerking tot 21-09-2023"},{"id":"e4","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"De artikelen 6, 14 en 20 van de wet van 7 april 2019 tot wijziging van de wet van 17 juni 2016 inzake overheidsopdrachten"},{"id":"e5","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat op de dag na de bekendmaking van het onderhavige besluit in het Belgisch Staatsblad, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor Europese bekendmaking"},{"id":"e6","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"Voor deze overheidsopdrachten en concessieovereenkomsten is de in aanmerking te nemen datum van bekendmaking deze van de bekendmaking in het Bulletin der Aanbestedingen;"},{"id":"e7","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"de eerste dag van de maand die volgt op het verstrijken van een termijn van twaalf maanden die ingaat op de dag na de bekendmaking van het onderhavige besluit in het Belgisch Staatsblad, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan de drempel voor Europese bekendmaking maar hoger of gelijk is aan 30 000 euro exclusief belasting over de toegevoegde waarde"},{"id":"e8","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"op 1 maart 2024, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan 30 000 euro exclusief belasting over de toegevoegde waarde en waarbij:"},{"id":"e9","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"a) vanaf die datum wordt uitgenodigd tot het indienen van een offerte; of"},{"id":"e10","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"b) vanaf die datum een bestelling wordt verstuurd, bij gebreke van een uitnodiging tot het indienen van een offerte.]1"},{"id":"e11","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"(1)<KB 2023-09-04/06, art. 4, 002; Inwerkingtreding : 31-10-2023>"},{"id":"e12","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"gaat de verplichting echter pas in op de eerste dag van de maand die volgt op het verstrijken van een termijn van achttien maanden die ingaat op de dag na de bekendmaking van het koninklijk besluit in het Belgisch Staatsblad"},{"id":"e13","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-1c608ba8895c76e681ef39a6","quote":"De voormelde wet verplicht aanbesteders om vanaf 1 april 2019 elektronische facturen die hen door de ondernemers worden toegezonden, te ontvangen en te verwerken."},{"id":"e14","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ab9503db35d49f94bffd82af","quote":"stellen daarbij een gefaseerde inwerkingtreding vast in functie van de geraamde waarde van de opdracht."},{"id":"e15","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"De ondernemers moeten hun facturen elektronisch naar de aanbesteders versturen."},{"id":"e16","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Het eerste lid is niet van toepassing op de opdrachten geplaatst door autonome overheidsbedrijven als bedoeld in artikel 54/1 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven of door personen die genieten van bijzondere of exclusieve rechten."},{"id":"e17","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Het eerste lid is evenmin van toepassing op de opdrachten die worden geplaatst in het kader van ontwikkelingssamenwerking, die worden geplaatst door diplomatieke vertegenwoordigingen of consulaten of die worden geplaatst in het kader van de deelname aan een internationale tentoonstelling van het Internationaal Bureau van Tentoonstellingen."},{"id":"e18","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Dit artikel is niet van toepassing op opdrachten waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning."},{"id":"e19","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-b9c52176bf7a38c65868b57b","quote":"Het bedrag bedoeld in artikel 14/1, vierde lid, van de wet van 17 juni 2016 inzake overheidsopdrachten, ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde."}],"actor":{"text":"Economic operators (ondernemers) invoicing contracting authorities under public contracts and concession contracts.","evidenceIds":["e4"]},"action":{"text":"Send invoices electronically to the contracting authority under arts. 6, 14 and 20 of the Act of 7 April 2019 (for public contracts: Public Procurement Act art. 14/1, first paragraph), from the date that applies to the contract's estimated value; contracting authorities have had to receive and process electronic invoices since 1 April 2019 (Report to the King, not law).","evidenceIds":["e4","e13","e14","e15"]},"conditions":[{"text":"Estimated value at or above the European publication threshold: contracts published, or that should have been published, from the first day of the month after six months from the day after the decree's publication (the Bulletin der Aanbestedingen publication date counts), and contracts without prior publication for which tenders are invited from that date.","evidenceIds":["e5","e6"]},{"text":"Estimated value below the European threshold but at least EUR 30,000 excluding VAT: from the first day of the month after twelve months from the day after publication.","evidenceIds":["e7"]},{"text":"Estimated value below EUR 30,000 excluding VAT: from 1 March 2024, where tenders are invited from that date or, without an invitation to tender, an order is sent from that date.","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"Public contracts (Public Procurement Act art. 14/1, third paragraph): the duty does not apply to contracts placed by autonomous public enterprises (art. 54/1 of the law of 21 March 1991) or by persons enjoying special or exclusive rights, nor to contracts placed in the framework of development cooperation, by diplomatic missions or consulates, or for participation in an exhibition of the International Exhibitions Bureau.","evidenceIds":["e16","e17"]},{"text":"Art. 14/1 does not apply to contracts whose estimated amount is lower than or equal to the amount set by the King (fourth paragraph): EUR 3,000 excluding VAT (decree art. 2; concessions and defence contracts in arts. 3 and 4, see lk-27879d01-4a2c-4451-9df3-196f584928a2).","evidenceIds":["e18","e19"]}],"timing":[{"text":"The decree was published on 31 March 2022; the archived consolidation runs to 21 September 2023.","evidenceIds":["e1","e2","e3"]},{"text":"Art. 1, 3 (contracts under EUR 30,000) was replaced by the royal decree of 4 September 2023, in force 31 October 2023, fixing 1 March 2024. The Report to the King still describes the original rule of the first day of the month after eighteen months.","evidenceIds":["e8","e11","e12"]}],"limitations":["Research packages rq-301457c0d567adf6bf8978e3f0c79358.","Source: royal decree of 9 March 2022 (e-invoicing-public-procurement-royal-decree-2022), Justel consolidated Dutch text with updates to 21 September 2023, including the amendment by the royal decree of 4 September 2023. The passages have no version ID; later amendments and force on the research date (8 December 2026) were not verified against the Belgian Official Gazette.","The extracted text replaces the degree sign and some accented letters with a replacement character; quotes are cut to avoid them.","Inference, not stated in the text: the decree was published on 31 March 2022, so the six-month and twelve-month periods start on 1 April 2022. The Justel header gives 'Inwerkingtreding : 1 november 2023'; that fits art. 5 of the decree (entry into force on the day set in art. 1, 3) read with the original eighteen-month rule that the Report to the King and the Council of State opinion describe. Counted the same way, six and twelve months give 1 November 2022 and 1 May 2023; counting the periods as ending on 30 September 2022 and 31 March 2023 would give 1 October 2022 and 1 April 2023. Neither pair of dates was checked against an official statement.","The duty itself is in arts. 14/1 of the Public Procurement Act of 17 June 2016, 32/1 of the Concessions Act and 11/1 of the Defence Procurement Act of 13 August 2011 (recorded in REG-019a5498). Art. 14/1 is archived and cited here (public-procurement-act-2016, Justel updates to 16 February 2026); the Concessions Act and the Defence Procurement Act are not archived, so their own exclusions were not read. The Report to the King and the Council of State opinion are preparatory documents, not law.","For Flie: a company invoicing a public client can be told, as information, that the contract's estimated value and tender or order date decide whether an electronic invoice is required; Flie should not decide this for the company.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the archived Public Procurement Act art. 14/1 is cited for the operators' duty and its exclusions are added as exceptions: the third-paragraph exclusions and the fourth-paragraph amount set by the King (EUR 3,000 excluding VAT, decree art. 2)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-01","evidenceIds":["e8"],"note":"Last phase of art. 1 of the royal decree of 9 March 2022, for contracts under EUR 30,000. The phases for higher values started earlier, so for those contracts this date is too late."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-483ce8a9-c6d3-4f83-893b-5fae7fc8550f

- inputSha256: `d880b7e2c49c5dd1376a187798fbc1514ef5ff1c0512ff87e693d6b4da5da3b0`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-b3ca8a9011ff5ff7bdc8e2a9 (context), e-invoicing-royal-decree-2025-07-08/p-c8c45c93000381fff7711ee3 (cited), e-invoicing-royal-decree-2025-07-08/p-a11f5ce4a7ef5ca8344eeaa7 (context), e-invoicing-royal-decree-2025-07-08/p-de072463f7d587d8321cb110 (context), e-invoicing-royal-decree-2025-07-08/p-71399a57e858cec7c46288aa (cited), e-invoicing-royal-decree-2025-07-08/p-537b3b9f6fbbc93c22c2d25d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-483ce8a9-c6d3-4f83-893b-5fae7fc8550f","kind":"reference","title":"Structured invoice infringements and existing invoice penalties: explanatory report","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-c8c45c93000381fff7711ee3","quote":"Overtredingen met betrekking tot de verplichtingen inzake gestructureerde elektronische facturen zijn dus tegen die achtergrond, behoudens de specifieke uitzondering die hierna wordt toegelicht, onderworpen aan de fiscale geldboeten en de schalen voor vermindering of vaststelling van die geldboeten die al voorzien zijn voor facturen, zonder dat de bestaande bepalingen ter zake daarvoor specifiek moeten worden aangepast."},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-71399a57e858cec7c46288aa","quote":"Dit besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"Taxable persons subject to structured electronic invoicing obligations.","evidenceIds":["e1"]},"action":{"text":"The report explains that existing invoice penalties and scales generally apply to structured-invoice infringements.","evidenceIds":["e1"]},"exceptions":[{"text":"The report separately describes the specific technical-capability infringement; verify the operative provisions and applicable penalty schedule.","evidenceIds":["e1"]}],"limitations":["Verify the current VAT Code, implementing decrees and applicability; distinguish the operative text from the explanatory report.","Explanatory report only; no determination of an individual fine.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Royal decree of 8 July 2025 on structured electronic invoices, art. 6: in force on 1 January 2026. Where the record quotes the explanatory report, the date is that of the decree it explains."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad

- inputSha256: `bd8c4eb2ded8e4c4e02a750643209a37fe5e03ca68f1bff36b3ed17d083d279b`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-3493bfdcd7320d734aac9e7c (context), e-invoicing-royal-decree-2025-07-08/p-30c96474815fe956e63b1e7c (cited), e-invoicing-royal-decree-2025-07-08/p-a9427ac4fee4c078a29760f0 (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (context), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (cited), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (cited), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad","kind":"reference","title":"Structured invoicing for intra-VAT-unit transactions: explanatory report","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-30c96474815fe956e63b1e7c","quote":"Er wordt in herinnering gebracht dat overeenkomstig artikel 53, § 3, tweede lid, van het Wetboek de leden van een btw-eenheid de facturen of bijzondere stukken voor hun handelingen ten aanzien van andere leden van die btw-eenheid overeenkomstig de in dit besluit opgenomen normen moeten uitreiken, als zij er overeenkomstig artikel 53, § 2bis, van het Wetboek gehouden waren geweest om voor die handeling een gestructureerde elektronische factuur uit te reiken wanneer de bestemmeling geen lid was geweest van dezelfde btw-eenheid."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-ebd5ebb2410ca74994b04280","quote":"De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-c9b411e2e9d0e3a98e4a8e2c","quote":"Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"}],"actor":{"text":"Members of a VAT unit issuing invoices or special documents to other members.","evidenceIds":["e1"]},"action":{"text":"The report recalls, and VAT Code art. 53, § 3, third paragraph provides, that the conditions of § 2bis, second to fourth paragraphs (the standards for structured invoices) apply to invoices and special documents between members of a VAT unit when a structured electronic invoice would have been due under § 2bis, first paragraph, had the recipient not belonged to the same VAT unit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Counterfactual obligation under VAT Code art. 53, § 2bis, first paragraph; the rule for intra-unit documents is art. 53, § 3, third paragraph, in the consolidated text (the report cites the second paragraph).","evidenceIds":["e1","e2"]}],"limitations":["Verify implementing decrees and applicability; distinguish the operative text from the explanatory report.","The report to the King (e1) is context; the operative rule is VAT Code art. 53, § 3, third paragraph (e2, vat-code-art-53, FisconetPlus text from 20 February 2026). The report's paragraph reference ('tweede lid') does not match the consolidated numbering.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the archived VAT Code art. 53, § 3, third paragraph is cited as the binding source; the report remains context and its paragraph number is flagged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e3"],"note":"VAT Code, art. 53: § 3 has applied since 1 January 2026, but it refers to § 2bis, which the Act of 10 February 2026, art. 4, amended from 20 February 2026. The later date is taken; from 1 January 2026 the same rule applied with the earlier § 2bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a1874a9-333b-46fc-bd3d-f98ec5c0298d

- inputSha256: `98d7f9e234657a70a1f6378a78b81f9d1c5bbdd4e02021003caca185b3cda7da`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-cb2e19b764a62a143df717d4 (context), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (cited), e-invoicing-royal-decree-2025-07-08/p-4867f58bde16a3b16bc21d9e (context), e-invoicing-royal-decree-2025-07-08/p-de072463f7d587d8321cb110 (context), e-invoicing-royal-decree-2025-07-08/p-71399a57e858cec7c46288aa (cited), e-invoicing-royal-decree-2025-07-08/p-537b3b9f6fbbc93c22c2d25d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a1874a9-333b-46fc-bd3d-f98ec5c0298d","kind":"obligation","title":"Technical Peppol capability despite agreed alternative","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-3524c84a6cabb8144b60d526","quote":"De in artikel 13ter, tweede lid, bedoelde belastingplichtige beschikt over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen overeenkomstig artikel 13ter, eerste lid."},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-71399a57e858cec7c46288aa","quote":"Dit besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"Taxable person using the article 13ter second-paragraph alternative.","evidenceIds":["e1"]},"action":{"text":"Maintain technical means to issue and receive structured electronic invoices under article 13ter first paragraph.","evidenceIds":["e1"]},"limitations":["Verify VAT Code article 53 §2bis, current amendments, technical specifications, scope and any transitional administrative measures. Article 6 states 1 January 2026; no independent applicability review.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Royal decree of 8 July 2025 on structured electronic invoices, art. 6: in force on 1 January 2026. Where the record quotes the explanatory report, the date is that of the decree it explains."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-61500d54-6e57-4df6-aa6c-2dab83479fec

- inputSha256: `3ba543a1e436720736bfcfba88f355833754e7f80904c8489fb616cefd768102`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-4867f58bde16a3b16bc21d9e (context), e-invoicing-royal-decree-2025-07-08/p-de072463f7d587d8321cb110 (cited), e-invoicing-royal-decree-2025-07-08/p-71399a57e858cec7c46288aa (cited), e-invoicing-royal-decree-2025-07-08/p-537b3b9f6fbbc93c22c2d25d (context), vat-royal-decree-44-annex-section-2-rubric-1/p-1b6287b534b2adc35978cdad (context), vat-royal-decree-44-annex-section-2-rubric-1/p-02019e363946f3bd4bca5735 (cited), vat-royal-decree-44-annex-section-2-rubric-1/p-05193d274eb616811b6e5d2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61500d54-6e57-4df6-aa6c-2dab83479fec","kind":"financial","title":"Structured e-invoice technical capability administrative fine schedule","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-de072463f7d587d8321cb110","quote":"Het niet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen - 1ste overtreding: 1.500 EUR - 2de overtreding: 3.000 EUR\n- volgende overtredingen: 5.000 EUR"},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-de072463f7d587d8321cb110","quote":"Voor de toepassing van het eerste lid kan een inbreuk slechts als een tweede of volgende inbreuk worden beschouwd, wanneer deze inbreuk door de administratie is vastgesteld ten vroegste drie maanden nadat de vorige inbreuk die aanleiding gaf tot een administratieve geldboete, door de administratie is vastgesteld."},{"id":"e3","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-71399a57e858cec7c46288aa","quote":"Dit besluit treedt in werking op 1 januari 2026."},{"id":"e4","sourceId":"vat-royal-decree-44-annex-section-2-rubric-1","passageId":"p-02019e363946f3bd4bca5735","quote":"Het niet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen"},{"id":"e5","sourceId":"vat-royal-decree-44-annex-section-2-rubric-1","passageId":"p-02019e363946f3bd4bca5735","quote":"Bijlage, Afdeling 2, Rubriek I, met ingang van 01.01.2026 (actuele versie)"}],"actor":{"text":"Taxable person subject to the technical capability requirement.","evidenceIds":["e1"]},"action":{"text":"Archived decree provides administrative fine schedule for lacking means to issue and receive structured e-invoices.","evidenceIds":["e1","e4"]},"conditions":[{"text":"A second or subsequent infringement requires an administrative finding at least three months after the previous finding that resulted in an administrative fine.","evidenceIds":["e2"]}],"timing":[{"text":"Point C of rubric I applies from 1 January 2026 (art. 6 of the decree); the FisconetPlus consolidation of rubric I gives the current version from 1 January 2026 with point C unchanged.","evidenceIds":["e3","e5"]}],"quantities":[{"text":"First infringement EUR 1,500; second EUR 3,000; subsequent EUR 5,000.","evidenceIds":["e1"]}],"limitations":["Verify the VAT Code, current consolidated decree no. 44, administrative transition measures and applicability. Archived source only.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the 1 January 2026 start date and the current consolidated rubric I (vat-royal-decree-44-annex-section-2-rubric-1) were added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3"],"note":"Royal decree of 8 July 2025 on structured electronic invoices, art. 6: in force on 1 January 2026. Where the record quotes the explanatory report, the date is that of the decree it explains."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8a3cc658-5185-4cf5-8127-a0fc990bc731

- inputSha256: `bf48ebf426c02aa3e985ecf368a63529e8f92f42960da5d0e8be30afe137f20f`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-086da93baca3684ce27ff62c (context), e-invoicing-royal-decree-2025-07-08/p-83555dafe009e9aae7826c73 (cited), e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), vat-royal-decree-1-1992/p-df4126039c4e159c195e1fea (context), vat-royal-decree-1-1992/p-a0031e0ab454b41e5ed8269e (cited), vat-royal-decree-1-1992/p-abdad900221c584351f5d345 (cited), vat-royal-decree-1-1992/p-2100b2b27bd83043d5e82ec8 (context), vat-royal-decree-1-1992/p-f8b1565de284a285ec7c2821 (cited), vat-royal-decree-1-1992/p-a7574ae21846d3b590af5bbc (context), vat-royal-decree-1-1992/p-d6795ae1143340511547914e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a3cc658-5185-4cf5-8127-a0fc990bc731","kind":"obligation","title":"Royal decree no. 1, art. 1: a taxable person issues an invoice to a private individual for the listed supplies, including all work in immovable property (art. 20, § 2) and supplies and services for erecting a building (VAT Code art. 64, § 4), when they take place in Belgium or tax becomes chargeable in advance","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-83555dafe009e9aae7826c73","quote":"De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek"},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"3° de in artikel 20, § 2, vermelde handelingen;"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"4° de leveringen van goederen en de diensten bestemd voor de oprichting van een gebouw bedoeld in artikel 64, § 4, van het Wetboek;"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek."},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"van voor personen- of goederenvervoer bestemde nieuwe of tweedehandse landvoertuigen"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"b) van jachten en plezierboten;"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"c) van vliegtuigen, watervliegtuigen, hefschroefvliegtuigen, zweefvliegtuigen"},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"2° de leveringen van goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"5° de verkopen op afbetaling en de huurkopen;"},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"6° de leveringen die betrekking hebben op goederen die, gelet op de aard ervan, de wijze waarop zij worden aangeboden, de verkochte hoeveelheden of de toegepaste prijzen, kennelijk bestemd zijn voor een economisch gebruik, alsook de leveringen van goederen van de soort waarin de verkrijger handel drijft of die hij normaal bestemt voor de uitoefening van zijn economische activiteit;"},{"id":"e11","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"7° de leveringen verricht in inrichtingen of op plaatsen die normaal niet toegankelijk zijn voor particulieren;"},{"id":"e12","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"8° de leveringen verricht door voortbrengers- of grossiersbedrijven;"},{"id":"e13","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"9° de leveringen van onderdelen, toebehoren en uitrustingsstukken voor de onder 1° vermelde goederen"},{"id":"e14","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"wanneer de prijs, met inbegrip van de belasting over de toegevoegde waarde, meer bedraagt dan 125 euro;"},{"id":"e15","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"10° de verrichtingen van verhuizing of meubelbewaring en de bij die handelingen behorende prestaties;"},{"id":"e16","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"11° de in artikel 42, § 3, eerste lid, 1° tot 8°, van het Wetboek bedoelde leveringen van goederen en diensten;"},{"id":"e17","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"12° leveringen van beleggingsgoud, gedefinieerd in artikel 1, § 8, van het Wetboek, waarvan het bedrag meer dan 2.500 euro bedraagt"},{"id":"e18","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"is de belastingplichtige bedoeld in artikel 50, § 4, van het Wetboek ervan ontheven een factuur uit te reiken voor de diensten die hij verricht."},{"id":"e19","sourceId":"vat-royal-decree-1-1992","passageId":"p-abdad900221c584351f5d345","quote":"(4)<KB 2025-07-08/02, art. 2, 054; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Taxable person performing the listed supplies of goods or services for natural persons who use them for private purposes.","evidenceIds":["e1"]},"action":{"text":"Issues an invoice for the listed supplies (royal decree no. 1, art. 1, first paragraph, 1° to 12°).","evidenceIds":["e1"]},"conditions":[{"text":"Only supplies not exempt under VAT Code art. 44 and not covered by art. 135(1)(a) to (g) of Directive 2006/112/EC, made for natural persons for their private use, which take place in Belgium under VAT Code arts. 14, 14bis, 15 and 21bis, or for which the tax becomes chargeable before the transaction on all or part of the price under VAT Code arts. 17, § 1, third paragraph, and 22bis, § 1, third paragraph.","evidenceIds":["e1"]},{"text":"Construction items: 3° the operations listed in art. 20, § 2 of the decree, which covers all work in immovable property within VAT Code art. 19, § 2 (and further listed operations to the extent they are not work in immovable property); 4° supplies of goods and services intended for the erection of a building within VAT Code art. 64, § 4.","evidenceIds":["e2","e3","e4"]},{"text":"The other listed supplies: 1° new or second-hand land vehicles (above the engine thresholds), yachts and pleasure boats, and aircraft; 2° supplies of goods within VAT Code art. 1, § 9, and the creation, transfer and re-transfer of rights in rem in them not exempt under art. 44, § 3, 1°; 5° hire-purchase and instalment sales; 6° supplies of goods evidently intended for economic use, or of a kind the customer trades in or normally uses in his economic activity; 7° supplies in establishments or places not normally open to private persons; 8° supplies by producers or wholesalers; 9° parts, accessories and equipment for the goods under 1°, and work on them other than washing, above EUR 125 including VAT; 10° removals and furniture storage; 11° the supplies within VAT Code art. 42, § 3, first paragraph, 1° to 8°; 12° supplies of investment gold above EUR 2,500.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]}],"exceptions":[{"text":"A taxable person referred to in VAT Code art. 50, § 4 is relieved of issuing an invoice for the services it performs (art. 1, second paragraph).","evidenceIds":["e18"]}],"timing":[{"text":"The introductory sentence of art. 1, first paragraph, was replaced by the royal decree of 8 July 2025, art. 2, in force 1 January 2026.","evidenceIds":["e19"]}],"quantities":[{"text":"EUR 125 including VAT (item 9°) and EUR 2,500 (investment gold, item 12°).","evidenceIds":["e14","e17"]}],"limitations":["Verify the current VAT Code, implementing decrees and applicability; distinguish the operative text from the explanatory report.","This is a distinct invoicing obligation, not a general B2C structured electronic invoicing mandate. The list of art. 1, first paragraph, 1° to 12°, and the second paragraph are quoted from the consolidated royal decree no. 1 (vat-royal-decree-1-1992, Justel updates to 31 December 2025); the passages have no version ID and later amendments were not checked. VAT Code arts. 19, § 2, 64, § 4 and 50, § 4 were not read for this proposition, so the exact reach of items 3° and 4° and of the exemption is not set out here; the 3° summary rests on the first sentences of art. 20, § 2.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the listed supplies of art. 1, first paragraph, 1° to 12° (with 3°, work in immovable property under art. 20, § 2, and 4°, erection of a building, stated separately), the second-paragraph exemption and the 1 January 2026 date of the new introductory sentence were added from the archived royal decree no. 1; the advance-chargeability branch moved from timing to conditions. The original evidence e1 is kept.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08, vat-royal-decree-1-1992 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e19"],"note":"Latest marker in the quoted parts of Art. 1 of Royal Decree no. 1 on VAT (Royal Decree of 8 July 2025). Other quoted parts are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3344835-16b1-417e-99c4-cffb595d03d0

- inputSha256: `8729f4cfb723efcb86babde074d4b67ce1ca1e401544477c6bff8c70ba20cb05`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), e-invoicing-royal-decree-2025-07-08/p-cb2e19b764a62a143df717d4 (cited), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context), e-invoicing-royal-decree-2025-07-08/p-de072463f7d587d8321cb110 (context), e-invoicing-royal-decree-2025-07-08/p-71399a57e858cec7c46288aa (cited), e-invoicing-royal-decree-2025-07-08/p-537b3b9f6fbbc93c22c2d25d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3344835-16b1-417e-99c4-cffb595d03d0","kind":"exception","title":"Agreed European-standard alternative to Peppol","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"In afwijking van het eerste lid en overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek, mag de in het eerste lid bedoelde belastingplichtige, mits akkoord tussen de betrokken partijen, een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en desgevallend op enigerlei andere digitale wijze dan via een in het eerste lid, 2°, bedoeld transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU."},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-71399a57e858cec7c46288aa","quote":"Dit besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"Taxable person covered by article 13ter first paragraph.","evidenceIds":["e1"]},"action":{"text":"May issue in a different format and where appropriate another digital transmission method.","evidenceIds":["e1"]},"conditions":[{"text":"Agreement of the parties and conformity with European standard and syntax list.","evidenceIds":["e1"]}],"limitations":["Verify VAT Code article 53 §2bis, current amendments, technical specifications, scope and any transitional administrative measures. Article 6 states 1 January 2026; no independent applicability review.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Royal decree of 8 July 2025 on structured electronic invoices, art. 6: in force on 1 January 2026. Where the record quotes the explanatory report, the date is that of the decree it explains."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d7e5b888-c01e-4d13-b322-099301f2c4b0

- inputSha256: `5a2ad8ae9404725333e61bbd1800e15d8113e390de2f539f84f6f20b7ca74f46`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-de072463f7d587d8321cb110 (context), e-invoicing-royal-decree-2025-07-08/p-71399a57e858cec7c46288aa (cited), e-invoicing-royal-decree-2025-07-08/p-537b3b9f6fbbc93c22c2d25d (context), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context), e-invoicing-royal-decree-2025-07-08/p-4867f58bde16a3b16bc21d9e (cited), vat-royal-decree-2025-12-17/p-8327c79033a12f2ce2455064 (context), vat-royal-decree-2025-12-17/p-1818cdd815e78e481c157441 (cited), vat-royal-decree-2025-12-17/p-97d4ad30523fd3fb1f7690ea (context), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7e5b888-c01e-4d13-b322-099301f2c4b0","kind":"deadline","title":"Structured e-invoicing decree commencement","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-71399a57e858cec7c46288aa","quote":"Dit besluit treedt in werking op 1 januari 2026."},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-4867f58bde16a3b16bc21d9e","quote":"<Opgeheven bij KB 2025-12-17/06, art. 11, 002; Inwerkingtreding : 01-01-2026>"},{"id":"e3","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-1818cdd815e78e481c157441","quote":"Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven."},{"id":"e4","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e5","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Publicatie: 31 december 2025"}],"actor":{"text":"Royal decree of 8 July 2025.","evidenceIds":["e1"]},"action":{"text":"The archived decree states its commencement date.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 4 of the decree (rounding, amending royal decree no. 8) was repealed by the royal decree of 17 December 2025, art. 11, before it applied: art. 33 of that decree brings art. 11 into force on its publication day (published 31 December 2025), while the Justel note on art. 4 gives 1 January 2026. Either way art. 4 never applied; the other articles apply from 1 January 2026.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"1 January 2026.","evidenceIds":["e1"]}],"limitations":["Verify the VAT Code, current consolidated decree no. 44, administrative transition measures and applicability. Archived source only.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the repeal of art. 4 by the royal decree of 17 December 2025, art. 11, was added. The two archived dates for that repeal (publication day under art. 33, or 1 January 2026 in the Justel note) differ but change nothing, since both precede or coincide with the decree's commencement."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"The Royal Decree of 8 July 2025 on e-invoicing states (Art. 6) that it enters into force on 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59

- inputSha256: `12b515054e9a331a69c33046a7f639286482cc3bd1df479efbd911ee5da2566c`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), e-invoicing-royal-decree-2025-07-08/p-cb2e19b764a62a143df717d4 (cited), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (cited), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59","kind":"obligation","title":"Default Peppol structured invoice format and network","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"De belastingplichtige die er overeenkomstig artikel 53, § 2bis, eerste lid, van het Wetboek toe gehouden is een gestructureerde elektronische factuur uit te reiken, reikt die factuur uit:"},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"in overeenstemming met de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU zoals geconcretiseerd in het formaat Peppol BIS in de UBL-versie;"},{"id":"e3","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"via het Peppol-transmissienetwerk."},{"id":"e4","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"mits akkoord tussen de betrokken partijen"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen."},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2."},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-c9b411e2e9d0e3a98e4a8e2c","quote":"Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"}],"actor":{"text":"Taxable person required to issue structured invoices under VAT Code article 53 §2bis first paragraph.","evidenceIds":["e1"]},"action":{"text":"Issue in the European-standard Peppol BIS UBL format and via Peppol.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Article 13ter second paragraph allows alternatives by mutual agreement subject to European standard and syntax requirements; see separate proposition.","evidenceIds":["e4"]},{"text":"Under VAT Code art. 53, § 2bis, last paragraph, in the text from 20 February 2026 (law of 10 February 2026), the issuer need not issue a structured electronic invoice where the recipient cannot, for technical reasons, receive it itself or through a third party; an ordinary invoice under § 2 is still due. The duty that triggers this format rule is then absent.","evidenceIds":["e5","e6","e7"]}],"limitations":["Verify VAT Code article 53 §2bis, current amendments, technical specifications, scope and any transitional administrative measures. Article 6 states 1 January 2026; no independent applicability review.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-a, the VAT Code art. 53, § 2bis, last-paragraph exception (recipient technically unable to receive) was added from the archived FisconetPlus text from 20 February 2026.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e7"],"note":"VAT Code, art. 53: current wording, with the exception added by the Act of 10 February 2026, applies from 20 February 2026. The basic format duty has applied since 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0

- inputSha256: `d34c26fd5b5d4e4dab81f8cc5171e9094fa7f20c27b855a7a956d12410911b16`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-0a8552754d8e7984d3b5efc0 (context), economic-law-code-2013/p-9633cc39458e5ac7a79f5922 (cited), economic-law-code-2013/p-cd624a594323484348e4f2e8 (context), price-indication-order-form-royal-decree-1996-06-30/p-fccb047e2925b48aeefc69e7 (context), price-indication-order-form-royal-decree-1996-06-30/p-b3548b807026874df61e4b5b (cited), price-indication-order-form-royal-decree-1996-06-30/p-2cfdf5687e519acd0c23b55f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0","kind":"obligation","title":"When delivery of goods or a service is deferred and the consumer pays an advance (voorschot), the enterprise issues an order form whose terms bind it regardless of conflicting general conditions (Code of Economic Law art. VI.88)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-9633cc39458e5ac7a79f5922","quote":"Bij verkoop is elke onderneming verplicht een bestelbon af te geven wanneer de levering van het goed of de verlening van de dienst, of een deel daarvan, uitgesteld wordt en er door de consument een voorschot wordt betaald."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-9633cc39458e5ac7a79f5922","quote":"De gegevens van de bestelbon binden hem die de bon heeft opgemaakt, ongeacht algemene of bijzondere, andere of strijdige voorwaarden."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-9633cc39458e5ac7a79f5922","quote":"De Koning kan de vermeldingen vaststellen die op de bestelbon moeten voorkomen."},{"id":"e4","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"De bestelbon vermeldt ondermeer :"},{"id":"e5","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de datum en het volgnummer van die bon;"},{"id":"e6","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de eenheidsprijs, de hoeveelheid en de totale prijs;"},{"id":"e7","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"het bedrag van het betaalde voorschot;"},{"id":"e8","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de datum of termijn van de levering van het produkt of van het verlenen van de dienst;"},{"id":"e9","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de handtekening van de verkoper."},{"id":"e10","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de naam of de benaming, het adres en in voorkomend geval het inschrijvingsnummer van de verkoper in het handelsregister of in het ambachtsregister;"},{"id":"e11","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"een beschrijving die een zekere identificatie van het produkt of de dienst mogelijk maakt;"},{"id":"e12","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"het saldo;"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-9633cc39458e5ac7a79f5922","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise selling to a consumer where delivery of the goods or provision of the service, or part of it, is deferred and the consumer pays an advance.","evidenceIds":["e1"]},"action":{"text":"Issues an order form (bestelbon); the data on the order form bind the enterprise that drew it up, regardless of other or conflicting general or special conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The King may set the particulars that must appear on the order form.","evidenceIds":["e3"]},{"text":"The particulars set by art. 19 of the royal decree of 30 June 1996 (a non-exhaustive list: seller identity, form date and serial number, description, prices, advance paid, balance, delivery date or period, seller's signature) are stated and maintained in lk-e50cc514-7fc7-469a-96d2-f49651165cec, which owns that list and its limits (Justel text updated only to 1 October 2004; continued effect under the Code assumed, not verified); the quotations are kept here as the implementing evidence.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Research package rq-75b08a008cd9829f652b6e21b16aa0fc. The article opens with 'Bij verkoop'; whether a pure works contract (aanneming) with an advance is a 'sale' here was not analysed, although the text names the provision of a service.","For Flie: a deposit invoice for a private customer's project could be linked to a signed quotation or order form stating the agreed terms; Flie does not decide whether that document is an order form within art. VI.88.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","8 December 2026 follow-up: the royal decree of 30 June 1996 is now archived (price-indication-order-form-royal-decree-1996-06-30); its art. 19 is cited above and also stated as a separate proposition. The Justel text is updated only to 1 October 2004 and still names the trade and craft registers, which the Crossroads Bank for Enterprises replaced; the decree was adopted under the Act of 14 July 1991, and whether it still has effect under art. VI.88 was not verified. “Ondermeer” (among others) means the list is not exhaustive.","LR5 improvement 2026-12-11: after review A of lp-cd067dce60502866e1be7bf7 (Opus p106-a, MINOR ATOMICITY), the art. 19 particulars are no longer restated in full here: the condition points to lk-e50cc514-7fc7-469a-96d2-f49651165cec, which owns the list; the enabling sentence of art. VI.88 is a separate condition. No evidence was removed.","LR5 improvement 2026-12-11: after review B of lp-ed403b57026f1b55e15cc9a8 (Opus r86-b, MINOR EVIDENCE), 'voorschot' is translated as 'advance' instead of 'deposit' in the title and the art. 19 summary (evidence e1, e7), matching the actor text.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e13"],"note":"Art. VI.88 of the Code of Economic Law was inserted by the Act of 21 December 2013 with effect from 31 May 2014, according to the marker in the archived consolidation. A similar duty in earlier law may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec

- inputSha256: `03989a29ea76677a7a3104ab1c7c0132b6953818d931597d3e1befbf794459cf`
- dependencyDigests: `{}`
- passages: eea-joint-committee-decision-76-2011/p-877e7effb3fa9aea000dbd08 (context), eea-joint-committee-decision-76-2011/p-524a558205bc2f314b2c933c (cited), eea-joint-committee-decision-76-2011/p-05f12fc28c6b8c5930d836c3 (context), eea-joint-committee-decision-76-2011/p-e2dfdcc77986a7e470ce08cd (context), eea-joint-committee-decision-76-2011/p-1aec6a282459b6e7b2c41acd (cited), eea-joint-committee-decision-76-2011/p-4f13175e8aaeb3139728361e (cited), eea-joint-committee-decision-76-2011/p-1f62866f2c7ce9484676c085 (context), eea-joint-committee-decision-76-2011/p-c5672d8627fde45ac2640e08 (context), eea-joint-committee-decision-76-2011/p-78d0b1f24d6aa61dcf2be2f3 (cited), eea-joint-committee-decision-76-2011/p-68441650c3e72169a0dffd37 (context), eea-joint-committee-decision-76-2011/p-630111affda3be787499a7f6 (context), eea-joint-committee-decision-76-2011/p-f7466f32d9657b2031955a42 (cited), eea-joint-committee-decision-76-2011/p-cc3af708b4960f499bfb43d6 (cited), eea-joint-committee-decision-76-2011/p-e3f6fff19f1534d9e8dbb3de (context), eea-joint-committee-decision-76-2011/p-9a2658698247537d84ff1620 (cited), eea-constitutional-requirements-fulfilled-notice-2012-c-394-12/p-636cba52d3666b4c3a5c5250 (cited), eea-constitutional-requirements-fulfilled-notice-2012-c-394-12/p-f8d877208da58291d34dcdf1 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec","kind":"reference","title":"EEA Joint Committee Decision No 76/2011 arts. 1 and 4: Annex VI to the EEA Agreement is replaced so that Regulations 883/2004 (as amended by 988/2009) and 987/2009 apply in the EEA, with Iceland, Liechtenstein and Norway counted as 'Member States'; entry into force depended on constitutional requirements; the saved notice 2012/C 394/12 gives 1 June 2012","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-524a558205bc2f314b2c933c","quote":"Bijlage VI bij de Overeenkomst wordt gewijzigd overeenkomstig de bijlage bij dit besluit."},{"id":"e2","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-1aec6a282459b6e7b2c41acd","quote":"De tekst van bijlage VI bij de Overeenkomst komt als volgt te luiden:"},{"id":"e3","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-4f13175e8aaeb3139728361e","quote":"32004 R 0883: Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels"},{"id":"e4","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-4f13175e8aaeb3139728361e","quote":"32009 R 0988: Verordening (EG) nr. 988/2009"},{"id":"e5","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-78d0b1f24d6aa61dcf2be2f3","quote":"32009 R 0987: Verordening (EG) nr. 987/2009"},{"id":"e6","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-4f13175e8aaeb3139728361e","quote":"tevens IJsland, Liechtenstein en Noorwegen."},{"id":"e7","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-f7466f32d9657b2031955a42","quote":"wordt bij Verordening (EG) nr. 883/2004 ingetrokken en dient derhalve uit de Overeenkomst te worden geschrapt."},{"id":"e8","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-f7466f32d9657b2031955a42","quote":"wordt met ingang van 1 mei 2010 bij Verordening (EG) nr. 987/2009 ingetrokken en dient derhalve uit de Overeenkomst te worden geschrapt."},{"id":"e9","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-cc3af708b4960f499bfb43d6","quote":"van 1 juli 2011"},{"id":"e10","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-cc3af708b4960f499bfb43d6","quote":"6.10.2011"},{"id":"e11","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-9a2658698247537d84ff1620","quote":"Dit besluit treedt in werking op de dag volgende op die van de laatste kennisgeving aan het Gemengd Comité van de EER zoals bedoeld in artikel 103, lid 1, van de Overeenkomst (*1)."},{"id":"e12","sourceId":"eea-joint-committee-decision-76-2011","passageId":"p-1aec6a282459b6e7b2c41acd","quote":"(*1) Grondwettelijke vereisten aangegeven."},{"id":"e13","sourceId":"eea-constitutional-requirements-fulfilled-notice-2012-c-394-12","passageId":"p-636cba52d3666b4c3a5c5250","quote":"De datum van inwerkingtreding van de besluiten wordt hieronder vermeld."},{"id":"e14","sourceId":"eea-constitutional-requirements-fulfilled-notice-2012-c-394-12","passageId":"p-f8d877208da58291d34dcdf1","quote":"76/2011 | 1.7.2011 | 6.10.2011 PB L 262, blz. 33"},{"id":"e15","sourceId":"eea-constitutional-requirements-fulfilled-notice-2012-c-394-12","passageId":"p-f8d877208da58291d34dcdf1","quote":"die een beroepswerkzaamheid uitoefent in een andere dan de bevoegde staat | 1.6.2012"}],"actor":{"text":"The EEA Joint Committee and the Contracting Parties to the EEA Agreement (the EU Member States and Iceland, Liechtenstein and Norway).","evidenceIds":["e1","e6"]},"action":{"text":"Replaces Annex VI (social security) to the EEA Agreement so that it refers to Regulation 883/2004, as amended by Regulation 988/2009, and Regulation 987/2009, with adaptations; in those acts 'Member State(s)' also covers Iceland, Liechtenstein and Norway.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Regulations 1408/71 and 574/72, which were part of the Agreement, are to be deleted from it because Regulations 883/2004 and 987/2009 repeal them.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Adopted on 1 July 2011 and published on 6 October 2011; it enters into force on the day after the last notification under art. 103(1) of the EEA Agreement, and a footnote states that constitutional requirements were indicated. The decision's own text does not give the date.","evidenceIds":["e9","e10","e11","e12"]},{"text":"Notice 2012/C 394/12 of EEA Joint Committee decisions whose constitutional requirements were fulfilled lists Decision 76/2011 with 1 June 2012 as its date of entry into force.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source: EEA Joint Committee Decision No 76/2011 of 1 July 2011 (OJ L 262 of 6 October 2011, p. 33, Dutch text; eea-joint-committee-decision-76-2011). Art. 1 is passage p-524a558205bc2f314b2c933c and art. 4 is p-9a2658698247537d84ff1620; the replaced Annex VI begins in p-1aec6a282459b6e7b2c41acd.","The decision's own text does not give its date of entry into force; the date of 1 June 2012 comes from the saved notice 2012/C 394/12 (eea-constitutional-requirements-fulfilled-notice-2012-c-394-12). Later EEA Joint Committee decisions taking in Regulation (EU) No 465/2012 and later amendments (including Regulation (EU) 2026/2359) were not searched, so whether those amendments apply with Iceland, Liechtenstein and Norway is unknown. The EEA-specific adaptations in Annex VI were not read.","For Flie: postings between Belgium and Iceland, Liechtenstein or Norway follow the coordination regulations as taken into the EEA Agreement; Flie records the certificate period as provided by the administrator and does not decide the applicable legislation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Review 2026-12-10 (Fable, against the saved texts): added the entry-into-force date from the saved notice 2012/C 394/12. Later EEA decisions on Annex VI are saved in the archive but were not read for this proposition."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-06-01","evidenceIds":["e13","e14","e15"],"note":"The notice on constitutional requirements gives 1 June 2012 as the entry into force of EEA Joint Committee Decision 76/2011. Later decisions on Annex VI are archived but were not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dpa-dpia-list-2019 p-e44a31f99e795318033d2914 (cited by lk-9cc308c2-6940-439e-bc0b-caa4951d488a, lk-9cd4c355-ef74-4eb4-b2c6-3d860faef08d, lk-c1f62b96-9e66-4f21-a493-e8c95417569e, lk-d89e89c3-6805-4aed-9243-c8c5e8f2d7d3, lk-e21cfd72-188c-456c-ab96-95b1081397e3, lk-ee2fdccf-2707-4742-9e85-d90d6bc56818)

```text
Artikel 4(14) van de AVG definieert “biometrische gegevens” als persoonsgegevens die het resultaat zijn van een specifieke
technische verwerking met betrekking tot de fysieke, fysiologische of gedragsgerelateerde kenmerken van een natuurlijke
persoon op grond waarvan eenduidige identificatie van die natuurlijke persoon mogelijk is of wordt bevestigd, zoals
gezichtsafbeeldingen of vingerafdrukgegevens.
2
Het gaat om elke actieve medische voorziening die is ontworpen om geheel of gedeeltelijk te worden ingeplant in het menselijk
lichaam of in een natuurlijke opening en bedoeld is om er te blijven na de interventie.
3
De bijzondere categorieën gegevens omvatten, overeenkomstig artikel 9 van de AVG, in het bijzonder persoonsgegevens over
ras of etnische afkomst, politieke opvattingen, religieuze of levensbeschouwelijke overtuigingen, lidmaatschap van een vakbond,
alsook de verwerking van genetische gegevens, biometrische gegevens met het oog op de unieke identificatie van een
natuurlijke persoon, gegevens over de gezondheid of gegevens met betrekking tot iemands seksueel gedrag of seksuele
gerichtheid.
Beslissing AS 01/2019 - 4/5
huishoudelijke apparaten, connected toys, smart cities, slimme energiemeters, enz.) en deze
verwerking dient om de economische situatie, de gezondheid, de persoonlijke voorkeuren of
interesses, betrouwbaarheid of gedrag, locatie of verplaatsingen van natuurlijke personen te
analyseren of te voorspellen;
7) wanneer er sprake is van een grootschalige en/of systematische verwerking van telefonie-,
internet- of andere communicatiegegevens, metagegevens of locatiegegevens van of
```

### dpa-dpia-list-2019 p-85e7f21af37880d130053f61 (cited by lk-9cc308c2-6940-439e-bc0b-caa4951d488a, lk-9cd4c355-ef74-4eb4-b2c6-3d860faef08d, lk-c1f62b96-9e66-4f21-a493-e8c95417569e, lk-d89e89c3-6805-4aed-9243-c8c5e8f2d7d3, lk-e21cfd72-188c-456c-ab96-95b1081397e3, lk-ee2fdccf-2707-4742-9e85-d90d6bc56818)

```text
herleidbaar tot natuurlijke personen (bijvoorbeeld wifi-tracking of verwerking van
locatiegegevens van reizigers in het openbaar vervoer) wanneer de verwerking niet strikt
noodzakelijk is voor een door de betrokkene gevraagde dienst;
8) wanneer er sprake is van grootschalige verwerkingen van persoonsgegevens waarbij op
systematische wijze via geautomatiseerde verwerking gedrag 4 van natuurlijke personen
geobserveerd, verzameld, vastgelegd of beïnvloed wordt, inclusief voor
advertentiedoeleinden.
7. Deze lijst gaat als bijlage bij de Aanbeveling 01/2018 en vervangt de ontwerplijst die voorheen
was bijgevoegd.
8. De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de
inwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan
te vatten.
9. Het Algemeen secretariaat vestigt de aandacht van de verwerkingsverantwoordelijken op het feit
dat het ontbreken van een type verwerkingsactiviteit in de bovenstaande lijst, niet uitsluit dat een
GEB dient te worden uitgevoerd. Het gaat erom rekening te houden met de artikelen 35.1 en 35.3.
10. Het Algemeen secretariaat vestigt er nog de aandacht op dat deze lijsten evolutief zijn en
aangepast kunnen worden wanneer blijkt dat zij hun beoogde doel niet bereiken. Artikel 10 van
het RIO bepaalt immers « Zesmaandelijks wordt de lijst desgevallend geactualiseerd, o.m. in
functie van de evolutie van nieuwe technologieën ».
4
```

### dpa-dpia-list-2019 p-9dec58f51e4ce26b19c9112d (cited by lk-9cc308c2-6940-439e-bc0b-caa4951d488a, lk-9cd4c355-ef74-4eb4-b2c6-3d860faef08d, lk-c1f62b96-9e66-4f21-a493-e8c95417569e, lk-d89e89c3-6805-4aed-9243-c8c5e8f2d7d3, lk-e21cfd72-188c-456c-ab96-95b1081397e3, lk-ee2fdccf-2707-4742-9e85-d90d6bc56818)

```text
Bijv. kijk-, luister-, surf-, klik-, fysiek-, of aankoopgedrag.
Beslissing AS 01/2019 - 5/5
11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in
werking treden op 1 april 2019.
(get.) An Machtens (get.) Willem Debeuckelaere
Wnd. administrateur Voorzitter
Directeur van het algemeen secretariaat
```

### dpa-dpia-list-2019 p-2bbc310631ed9488a643713d (cited by lk-9cc308c2-6940-439e-bc0b-caa4951d488a, lk-c1f62b96-9e66-4f21-a493-e8c95417569e, lk-d89e89c3-6805-4aed-9243-c8c5e8f2d7d3, lk-ee2fdccf-2707-4742-9e85-d90d6bc56818)

```text
dienen die opnieuw werd herwerkt, rekening houdend met de verkregen feedback en met artikel
35 en de richtsnoeren van de Groep 29. Zodoende kon zij op 28 februari 2018 haar aanbeveling .
01/2018 goedkeuren waarbij onder meer een ontwerplijst was gevoegd met .
verwerkingsactiviteiten die de verplichte uitvoering van een GEB impliceren. .
3. De Autoriteit heeft dit ontwerp vervolgens geratificeerd teneinde het voor advies voor te leggen
aan het Comité, conform de procedure van artikel 64 van de AVG.
4. Op 25 september 2018 heeft het Comité een advies uitgebracht dat wijzigingen impliceert aan de
ontwerplijst die door de Commissie werd goedgekeurd en vervolgens door de Autoriteit
geratificeerd.
Beslissing AS 01/2019 - 3/5
5. Het Algemeen secretariaat, overeenkomstig artikel 20, §1, 2° van de WOG belast met het opstellen
van de lijst betreffende de GEB, heeft aldus rekening gehouden met de door het Comité in zijn
advies geformuleerde opmerkingen en bedenkingen, alsook met de door de Groep 29 in zijn
richtsnoeren weerhouden criteria en legde een aangepaste ontwerplijst voor aan het Comité.
6. Na validering door dit laatste en raadpleging van het Directiecomité van de Autoriteit, keurt het
Algemeen secretariaat met onderhavige beslissing de volgende lijst goed:
1) wanneer de verwerking gebruik maakt van biometrische gegevens1 met het oog op de unieke
identificatie van betrokkenen die zich in een openbare ruimte bevinden of in privéruimten die
toegankelijk zijn voor het publiek;
2) wanneer persoonsgegevens ingezameld worden bij derden om vervolgens in aanmerking te
```

### dpa-dpia-list-2019 p-2bd2595cbfb4a8d325c24e23 (cited by lk-9cc308c2-6940-439e-bc0b-caa4951d488a, lk-c1f62b96-9e66-4f21-a493-e8c95417569e, lk-d89e89c3-6805-4aed-9243-c8c5e8f2d7d3, lk-ee2fdccf-2707-4742-9e85-d90d6bc56818)

```text
worden genomen bij de beslissing om een welbepaalde dienstverleningsovereenkomst met
een natuurlijke persoon te weigeren of stop te zetten;
3) wanneer gezondheidsgegevens van een betrokkene op geautomatiseerde wijze worden
ingezameld aan de hand van een actieve inplantbare medische voorziening 2 ;
4) wanneer er op grote schaal gegevens ingezameld worden bij derden teneinde de
economische situatie, gezondheid, persoonlijke voorkeuren of interesses, betrouwbaarheid
of gedrag, locatie of verplaatsingen van natuurlijke personen te analyseren of voorspellen;
5) wanneer er op systematische wijze bijzondere categorieën van persoonsgegevens in de zin
van artikel 9 van de AVG3 of gegevens van zeer persoonlijke aard (zoals gegevens over
armoede, werkloosheid, betrokkenheid van jeugdzorg of maatschappelijk werk, gegevens
omtrent huishoudelijke en privé-activiteiten, locatiegegevens) systematisch worden
uitgewisseld tussen meerdere verwerkingsverantwoordelijken;
6) wanneer er sprake is van een grootschalige verwerking van gegevens die gegeneerd worden
door middel van toestellen met sensoren die via het internet of via een ander medium
gegevens versturen (‘internet of things’- toepassingen, zoals slimme televisies, slimme
1
```

### dpa-dpia-list-2019 p-c89fd233f131afe18971aa5e (context by lk-c1f62b96-9e66-4f21-a493-e8c95417569e, lk-ee2fdccf-2707-4742-9e85-d90d6bc56818)

```text
artikel 10 (hierna « RIO ») ;
Beslissing AS 01/2019 - 2/5
Gelet op het advies 2/2018 van 25 september 2018 van het Europees Comité voor
Gegevensbescherming over de lijst van de Belgische Gegevensbeschermingsautoriteit betreffende de
categorieën verwerkingen waarvoor een gegevensbeschermingseffectbeoordeling dient te worden
uitgevoerd overeenkomstig artikel 35.4 van de Algemene Verordening Gegevensbescherming (hierna
"het advies" en "het Comité ");
Gelet op de richtsnoeren van de Groep Gegevensbescherming Artikel 29 van 4 oktober 2017 over de
Gegevensbeschermingseffectbeoordeling (hierna: "Richtsnoeren GEB" en "Groep 29");
Gelet op de aanbeveling uit eigen beweging van de Commissie nr. 01/2018 van 28 februari 2018 met
betrekking tot de gegevensbeschermingseffectbeoordeling en voorafgaande raadpleging
Gelet op het verslag van Willem Debeuckelaere;
Beslist op 16 januari 2019 als volgt:
1. Overeenkomstig artikel 35.4 van de AVG dient elke Gegevensbeschermingsautoriteit een lijst op
te stellen en te publiceren met de verwerkingsactiviteiten waarvoor een
gegevensbeschermingseffectbeoordeling is vereist. Alvorens deze lijst te publiceren dient de
Autoriteit deze voor te leggen aan het Comité opdat dit een advies zou kunnen uitbrengen.
2. In afwachting van de oprichting van de Autoriteit heeft de Commissie voor de bescherming van
de persoonlijke levenssfeer een aanbeveling goedgekeurd over de GEB. Hiertoe heeft zij
voorafgaand een openbare raadpleging gehouden door een eerste ontwerpaanbeveling in te
```

### e-invoicing-act-2024-02-06 p-e170a4554de73e6f41a2b130 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 2. Artikel 1, § 13, van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 17 december 2012 en vervangen bij de wet van 16 oktober 2022 wordt aangevuld met de bepaling onder 3°, luidende:
"3° "gestructureerde elektronische factuur": een elektronische factuur die is opgesteld, verzonden en ontvangen in een gestructureerde elektronische vorm die automatische en elektronische verwerking ervan mogelijk maakt.".
```

### e-invoicing-act-2024-02-06 p-d87d3365b15a57a74670e78f (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 3. In artikel 53 van hetzelfde Wetboek, vervangen bij de wet van 28 januari 2004 en laatstelijk gewijzigd bij de wet van 27 december 2021, worden de volgende wijzigingen aangebracht:
1° de inleidende zin van paragraaf 2, eerste lid, wordt vervangen als volgt:
" § 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:";
2° een paragraaf 2bis wordt ingevoegd, luidende:
" § 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2 in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.";
3° paragraaf 3 wordt vervangen als volgt:
" § 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.".
```

### e-invoicing-act-2024-02-06 p-1324021cb3b7c19d3b0b302b (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
HOOFDSTUK 3. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992
```

### e-invoicing-act-2024-02-06 p-cdb45f336a50b1ec11c7c9fe (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijzigingen van het Wetboek van de belasting over de toegevoegde waarde
```

### e-invoicing-act-2024-02-06 p-2dd6b3b1019db7057dcf42f5 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 5. In artikel 194octies van hetzelfde Wetboek, ingevoegd bij de wet van 26 maart 2018 en laatstelijk gewijzigd bij de wet van 5 juli 2022, worden de volgende wijzigingen aangebracht:
1° de woorden "en 64ter" worden vervangen door de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid,";
2° het artikel wordt aangevuld met een lid, luidende:
"Artikel 64ter, eerste lid, 1°, is slechts van toepassing ten name van vennootschappen die als kleine vennootschap worden aangemerkt.";
3° in het eerste lid worden de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid" vervangen door de woorden "en 64ter";
4° het tweede lid wordt opgeheven.
HOOFDSTUK 4. - Inwerkingtreding
```

### e-invoicing-act-2024-02-06 p-c19f7a0b73d1a65801fa0749 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 6.Deze wet treedt in werking op 1 januari 2026.
[1 ...]1
In afwijking van het eerste lid, treden de artikelen 4, 1°, en 5, 1° en 2°, in werking op 1 januari 2024 en zijn van toepassing vanaf aanslagjaar 2025 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2024.
In afwijking van het eerste lid, treden de artikelen 4, 2°, en 5, 3° en 4°, in werking op 1 januari 2028 en zijn van toepassing vanaf aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
----------
(1)<W 2026-02-10/04, art. 6, 002; Inwerkingtreding : 02-03-2026>
```

### e-invoicing-act-2024-02-06 p-d9fc305190d6bf5f734416c2 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : K55-3743 Integraal verslag: 1 februari 2024.
```

### e-invoicing-act-2024-02-06 p-38022d1c9a73939346b63967 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2024020602
Naar boven
Naar boven
```

### e-invoicing-act-2024-02-06 p-319c7fd70fb47c8991670cf3 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Titel
2024001635
6 FEBRUARI 2024. - Wet tot wijziging van het Wetboek van de belasting over de toegevoegde waarde en het Wetboek van de inkomstenbelastingen 1992 wat de invoering van de verplichting tot elektronische facturering betreft(NOTA : Raadpleging van vroegere versies vanaf 20-02-2024 en tekstbijwerking tot 20-02-2026)
Bron: Financiën
Publicatie: 20 februari 2024
Nummer: 2024001635
bladzijde: 24025
Dossiernummer: 2024-02-06/02
Inwerkingtreding : 1 januari 2026
Deze tekst wijzigt de volgende tekst:
1969070305
1 gearchiveerde versie
```

### e-invoicing-act-2024-02-06 p-3836f7dbba274702a4f4308f (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### vat-code-art-53 p-052e48d15b0e5f08c85e3cfc (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een levering van goederen heeft verricht bedoeld in artikel 15, §§ 1, 2 of 2bis, voor elke niet-belastingplichtige natuurlijke persoon, behalve wanneer hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 3, van de richtlijn 2006/112/EG;
3° wanneer hij een levering van goederen, zoals bedoeld in artikel 39bis, eerste lid, 2°, heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht.
De uitreiking van facturen door de medecontractant, in naam en voor rekening van de leverancier of de dienstverrichter, wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur.
Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
```

### vat-code-art-53 p-72f5aef3b5b710f5b8d1cbdc (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.
```

### vat-code-art-53 p-ebd5ebb2410ca74994b04280 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
Historiek van de wijzigingen
```

### vat-act-2026-02-10 p-949ff5293894432b66514bd2 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 3. Artikel 1bis van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 16 oktober 2022 en laatstelijk gewijzigd bij de wet van 23 november 2023, wordt aangevuld met de bepaling onder 12°, luidende:
"12° Richtlijn 2014/55/EU: de Richtlijn 2014/55/EU van het Europees Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten.".
```

### vat-act-2026-02-10 p-d9d5b6332b4e8f674b6b1eaa (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 4. In artikel 53, § 2bis, van hetzelfde Wetboek, ingevoegd bij de wet van 6 februari 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, a), worden de woorden "of 3° " opgeheven;
2° in het tweede lid, worden de woorden "de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2" vervangen door de woorden "de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU";
3° in het vijfde lid, worden de woorden "of 3° " opgeheven;
4° de paragraaf wordt aangevuld met een lid, luidende:
"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.".
```

### vat-act-2026-02-10 p-ba4eeb05295827d8b3a1607b (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 5. In artikel 53quater, § 1, tweede lid, ingevoegd bij de wet van 7 maart 2002 en vervangen bij de wet van 23 november 2023, wordt de bepaling onder 3° vervangen als volgt:
"3° de leveringen van goederen en de diensten die plaatsvinden in België maar die uitsluitend worden verricht voor een buiten België gevestigde inrichting van de in het eerste lid bedoelde belastingplichtigen, tenzij die belastingplichtigen in België zijn gevestigd;".
```

### vat-act-2026-02-10 p-73004f4e18877244839cbedf (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 21. In de Nederlandse tekst van rubriek XXXVII, § 7, derde lid, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij de wet van 27 december 2006 en vervangen bij de wet van 18 juli 2025, worden de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project" vervangen door de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project".
HOOFDSTUK 8. - Inwerkingtreding
```

### vat-act-2026-02-10 p-8bd2777ad890a4792ee54968 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1°, treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
```

### vat-act-2026-02-10 p-1bec9bfa82f88c052b0a04fe (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers ( www.dekamer.be ) Stukken : K56-1205 Integraal verslag: 5 februari 2026.
```

### vat-act-2026-02-10 p-d249ef38fefd9ee28450a294 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2026021004
Naar boven
Naar boven
```

### vat-act-2026-02-10 p-4b897e01956cfb4b2be81cb2 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Titel
2026001291
10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 20 februari 2026
Nummer: 2026001291
bladzijde: 8927
Dossiernummer: 2026-02-10/04
Inwerkingtreding : 2 maart 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969121005 2024001635 1970072012 1969070305
```

### vat-act-2026-02-10 p-90b4e65f5c88de141a3c65d9 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### vat-code-art-53 p-930807156088e5c12bd18567 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 53
Tekst met ingang van 20.02.2026 [historiek]
```

### vat-code-art-53 p-4d2f6444f87e62a8312e3cf7 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
§ 1. De belastingplichtige, met uitzondering van degene die geen enkel recht op aftrek heeft, is gehouden :
1° een aangifte in te dienen bij de aanvang, de wijziging of de stopzetting van zijn werkzaamheid;
2° iedere maand een aangifte in te dienen waarin hij vermeldt :
a) het bedrag der in dit Wetboek bedoelde handelingen die hij heeft verricht of die aan hem werden verstrekt gedurende de vorige maand in het kader van zijn economische activiteit;
b) het bedrag van de opeisbare belasting, van de te verrichten aftrek en van de te verrichten herzieningen;
c) de gegevens die de Koning noodzakelijk acht om te voldoen aan de door de Gemeenschap uitgevaardigde regelgeving inzake statistieken en om de controle op de toepassing van de belasting te waarborgen;
3° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 2° voorgeschreven aangifte.
In afwijking van het eerste lid is de in de artikelen 56bis tot en met 56undecies, bedoelde belastingplichtige gehouden tot de in het eerste lid, 1°, bepaalde verplichtingen.
```

### vat-code-art-53 p-64c2b918c9e2b7746d02a419 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
§ 1bis. Paragraaf 1, eerste lid, 1°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 2 of 4, van de richtlijn 2006/112/EG.
Paragraaf 1, eerste lid, 2° en 3°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van een bijzondere regeling bedoeld in titel XII, hoofdstuk 6, van de richtlijn 2006/112/EG.
```

### vat-royal-decree-2025-12-17 p-58b4d3b92841bde9a7607a14 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 33, eerste lid, van dit besluit legt de datum van inwerkingtreding van hoofdstuk 4 van dit besluit vast op 1 januari 2026.
De keuze voor de inwerkingtreding van hoofdstuk 4 op 1 januari 2026 is een gevolg van het feit dat het uitvoeringsmaatregelen betreft met betrekking tot de wettelijke verplichting die is opgenomen in artikel 53, § 2bis, van het Wetboek en die in werking treedt op 1 januari 2026, zodat het noodzakelijk is dat die uitvoeringsmaatregelen op dezelfde datum in werking treden.
Ten slotte bepaalt artikel 33, tweede lid, van dit besluit dat artikel 11 van dit besluit in werking treedt op de datum van bekendmaking van dit besluit in het Belgisch Staatsblad, zodat de wijziging aangebracht bij artikel 4 van voormeld koninklijk besluit van 8 juli 2025 in geen geval in werking kan treden.
Ik heb de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaar,
De Minister van Financiën,
J. JAMBON
RAAD VAN STATE afdeling Wetgeving advies 78.498/3 van 15 december 2025
over een ontwerp van koninklijk besluit `tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde'
Op 18 november 2025 is de Raad van State, afdeling Wetgeving, door de Minister van Financiën verzocht binnen een termijn van dertig dagen een advies te verstrekken over een ontwerp van koninklijk besluit `tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde'.
Het ontwerp is door de derde kamer onderzocht op 9 december 2025. De kamer was samengesteld uit Jeroen VAN NIEUWENHOVE, kamervoorzitter, Koen MUYLLE en Elly VAN DE VELDE, staatsraden, Jan VELAERS en Bruno PEETERS, assessoren, en Yves DEPOORTER, griffier.
De verslagen zijn uitgebracht door Dries VAN EECKHOUTTE, eerste auditeur-afdelingshoofd, en Allan MAGEROTTE, adjunct-auditeur.
De overeenstemming tussen de Franse en de Nederlandse tekst van het advies is nagezien onder toezicht van Elly VAN DE VELDE, staatsraad.
Het advies, waarvan de tekst hierna volgt, is gegeven op 15 december 2025.
*
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of aan de te vervullen vormvereisten is voldaan.
*
STREKKING VAN HET ONTWERP
```

### vat-royal-decree-2025-12-17 p-4c03bd477a1f891072dcf986 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed; excerpt; retrieve the complete passage with source.passages)

```text
2. Zoals uit het opschrift ervan blijkt, strekt het om advies voorgelegde ontwerp van koninklijk besluit `tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde' tot wijziging van veertien koninklijke besluiten met betrekking tot de belasting over de toegevoegde waarde (hierna: btw).
RECHTSGROND
3. Voor de bepalingen van het ontwerp kan rechtsgrond worden gevonden in de in de aanhef vermelde bepalingen, onder voorbehoud van wat volgt.
4. De artikelen 27 en 28 van het ontwerp hebben betrekking op de situatie van cumul tussen de bijzondere regeling voor landbouwondernemers en andere regelingen (zoals de normale regeling, de forfaitaire regeling of de vrijstellingsregeling voor kleine ondernemingen), waarbij wordt bepaald dat in dat geval de belastingplichtige wordt geacht de werkzaamheid onder twee sectoren uit te oefenen. Daartoe wordt telkens het eerste lid van artikel 6 respectievelijk artikel 7 van het koninklijk besluit nr. 22 van 15 september 1970 `met betrekking tot de bijzondere regeling voor landbouwondernemers inzake belasting over de toegevoegde waarde' (hierna: koninklijk besluit nr. 22) vervangen.
Blijkens de door de gemachtigde bezorgde rechtsgrondentabel wordt voor die bepalingen rechtsgrond gezocht in artikel 57, § 7, eerste lid, van het Wetboek van de belasting over de toegevoegde waarde (hierna: Btw-wetboek), dat de Koning machtigt om de toepassingsmodaliteiten te bepalen met betrekking tot de forfaitaire compensatiepercentages, de vermeldingen en de uitreikingsmodaliteiten van het door de belastingplichtige koper of ontvanger uitgereikte document aan de landbouwondernemer en de administratieve formaliteiten die noodzakelijk zijn om de toepassing van deze regeling doeltreffend te controleren.
Hierbij valt de volgende opmerking te maken.
Luidens het verslag aan de Koning is de ontworpen regeling onder meer het gevolg van de beoogde invoegingen van de ontworpen artikelen 56bis, § 4, en 57, § 1quater, van het Btw wetboek bij de artikelen 15 respectievelijk 18, 2°, van het wetsontwerp `houdende diverse bepalingen inzake belasting over de toegevoegde waarde' dat op 3 december 2025 werd ingediend in de Kamer van volksvertegenwoordigers.(1) Naar luid van he
[... 275 characters]
van de belasting, niet in aftrek brengen.(2) Luidens het ontworpen artikel 57, § 1quater, van het Btw-wetboek mag de landbouwondernemer andere handelingen verrichten wanneer hij voor die handelingen aan de in artikel 56ter, § 1, van het Btw-wetboek bedoelde bijzondere regeling is onderworpen, zonder het voordeel van de bijzondere regeling te verliezen voor de in paragraaf 1 bedoelde handelingen die hij in de uitoefening van zijn economische activiteit verricht.
De afdeling Wetgeving van de Raad van State had in haar advies 77.174/3 van 3 december 2024 bij het destijds ontworpen artikel 7 van het koninklijk besluit nr. 22 opgemerkt dat een beroep op artikel 57, § 7, van het Btw-wetboek als rechtsgrond hiervoor niet overtuigt, omdat een dergelijke regeling de draagwijdte van die bepaling te buiten gaat.(3) De afdeling Wetgeving concludeerde dat het principe van een cumul tussen de bijzondere regeling voor landbouwondernemers en elke andere regeling voldoende duidelijk uit het Btw-wetboek zelf moet voortvloeien. Het ontworpen artikel 57, § 1quater, van het Btw-wetboek komt aan die opmerking tegemoet. Hierover om nadere toelichting gevraagd, antwoordde de gemachtigde het volgende:
"Conformément aux points 5.3.2. à 5.3.4. de l'avis 77/174/3 précité relatif au projet d'arrêté royal `modifiant les arrêtés royaux nos 1, 2, 3, 4, 7, 22, 23, 41, 44 et 56 en matière de taxe sur la valeur ajoutée', le principe du cumul entre le régime agricole prévu à l'article 57 du Code et d'une part, le régime forfaitaire prévu à l'article 56 du Code et d'autre part, le régime de la franchise de la taxe prévu aux article 56bis à 56undecies du Code sera ancré directement dans le Code. C'est en effet l'objet respectivement de l'article 57, § 1erter, du Code et du nouveau paragraphe 1erquater inséré à cet article 57 du Code (voir la question précédente) qui stipule que :
` § 1erquater. Sans pour autant perdre le bénéfice du présent régime particulier pour les opérations visées au paragraphe 1er qu'il réalise dans l'exercice de son activité économique, l'exploitant agricole peut réaliser d'autres opérations lorsque, pour ces opérations, il est soumis au régime particulier visé à l'article 56ter, § 1er.'.
Partant, comme vous le préconisez et dès lors qu'il existera une base légale au principe de ce double cumul, une référence à l'habilitation générale prévue à l'article 108 de la Constitution sera ajoutée au préambule du présent projet puisque l'habilitation prévue à l'article 57, § 7, alinéa 1er, du Code semble ne pas convaincre."
De rechtsgrond voor de bepalingen in de thans ontworpen artikelen 6, eerste lid, en 7, eerste lid, van het koninklijk besluit nr. 22 (artikelen 27 en 28 van het ontwerp) dient dan ook te worden gezocht in de algemene uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet, gelezen in samenhang met artikel 57, § 1ter, en de ontworpen artikelen 56bis, § 4, en 57, § 1quater, van het Btw-wetboek.
Die laatste bepalingen zijn evenwel nog niet aangenomen door de Kamer van volksvertegenwoordigers. Hierover bevraagd, gaf de gemachtigde de volgende toelichting:
"En raison de la deman
[... 1851 characters after]
```

### vat-royal-decree-2025-12-17 p-9063aa21e38d8d60521a8afc (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Aanhef
5. Artikel 57, § 7, eerste lid, van het Btw-wetboek dient als rechtsgrondbiedende bepaling uit de aanhef te worden weggelaten (opmerking 4).
6. Men schrijve in de aanhef de vermelding "Gelet op het advies nr. 126/2025 van 26 november 2025 van de Gegevensbeschermingsautoriteit;" in plaats van de vermelding "Gelet op de beslissing van de Gegevensbeschermingsautoriteit (referentie: CO-A-2025-XXX) van XX XX 2025[, waarin wordt verwezen naar het standaardadvies nr. 65/2023 van 24 maart 2023 betreffende de redactie van normatieve teksten];".
```

### vat-circular-2026-c-65 p-0c707c999096dd70bcb42927 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 31 van het koninklijk besluit van 17.12.2025 past de bepaling onder A van afdeling 2, II, van de bijlage bij het koninklijk besluit nr. 44 in de vereiste zin aan.
6.2.4. Vaststelling van de omzet voor de leveringen van goederen onderworpen aan de bijzondere regeling van belastingheffing over de winstmarge
```

### vat-circular-2026-c-65 p-017285ab0be381d6a725d583 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 4 van het koninklijk besluit nr. 53 bepaalt dat 'Voor de leveringen van goederen onderworpen aan de bijzondere regeling van belastingheffing over de winstmarge […] de omzet [wordt] gevormd door de totale winstmarge die de belastingplichtige wederverkoper realiseert in de loop van een jaar, verminderd met het bedrag van de belasting die in de winstmarge is begrepen.'. In werkelijkheid is deze opvatting van de omzet onjuist, omdat de omzet noodzakelijkerwijs bestaat uit het totale bedrag van de door de belastingplichtige verrichte uitgaande handelingen. Het feit dat deze omzet geheel of gedeeltelijk wordt gerealiseerd onder de regeling van de winstmarge, doet geen afbreuk aan dit beginsel.
De vaststelling van de omzet is bijzonder belangrijk in het kader van de toepassing van de bijzondere vrijstellingsregeling van belasting waarin de artikelen 56bis tot en met 56undecies van het Btw-Wetboek voorzien.
```

### vat-circular-2026-c-65 p-01ca55602f2ddb2e5fa8375c (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 56bis, § 1, 1°, van het Btw-Wetboek definieert overigens 'jaaromzet in België' als 'het totale jaarlijkse bedrag van de leveringen van goederen en diensten, exclusief btw, die door een belastingplichtige gedurende een kalenderjaar in België worden verricht', ongeacht welke belastingregeling de belastingplichtige geniet.
Het Hof van Justitie van de Europese Unie heeft deze analyse overigens bevestigd in zijn arrest van 29.07.2019, zaak C-388/18, B., EU:C:2019:642, waarin het voor recht heeft verklaard dat:
'Artikel 288, eerste alinea, punt 1, van richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde moet aldus worden uitgelegd dat het zich verzet tegen een nationale regeling of bestuurspraktijk op grond waarvan bij de berekening van de omzet die als maatstaf dient voor de toepasselijkheid van de bijzondere regeling voor kleine ondernemingen op een belastingplichtige die onder de bijzondere winstmargeregeling voor belastingplichtige wederverkopers valt, overeenkomstig artikel 315 van die richtlijn uitsluitend rekening wordt gehouden met de gerealiseerde winstmarge. Die omzet moet worden vastgesteld op basis van alle door die belastingplichtige wederverkoper ontvangen of te ontvangen bedragen, de belasting over de toegevoegde waarde niet inbegrepen, ongeacht de wijze waarop die bedragen daadwerkelijk zullen worden belast.'
De administratie past deze rechtspraak sindsdien ook toe.
Derhalve heft artikel 32 van het koninklijk besluit van 17.12.2025 artikel 4 van het koninklijk besluit nr. 53, dat irrelevant is geworden, op.
7. Inwerkingtreding
Het koninklijk besluit van 17.12.2025 treedt in werking op de tiende dag na de publicatie in het Belgisch Staatsblad, d.w.z. op 10.01.2026.
Hoofdstuk 4 ('Gestructureerde elektronische facturen') van dat besluit treedt evenwel in werking op 01.01.2026.
```

### e-invoicing-public-procurement-royal-decree-2022 p-fb7bb414c7d2a4264551b150 (context by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Wijziging(en)
Koninklijk Besluit van 04-09-2023 gepubliceerd op 21-09-2023
Gewijzigd artikel :1
```

### e-invoicing-public-procurement-royal-decree-2022 p-1c608ba8895c76e681ef39a6 (cited by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Verslag aan de Koning
Verslag aan de Koning
Sire,
Het opzet van het onderhavige ontwerp bestaat erin sommige bepalingen uit te voeren van de wet van 7 april 2019 tot wijziging van de wet van 17 juni 2016 inzake overheidsopdrachten, de wet van 17 juni 2016 betreffende de concessieovereenkomsten en de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied. Deze wet werd bekend gemaakt in het Belgisch Staatsblad van 16 april 2019.
De voormelde wet verplicht aanbesteders om vanaf 1 april 2019 elektronische facturen die hen door de ondernemers worden toegezonden, te ontvangen en te verwerken.
In de artikelen 6, 14 en 20 van deze wet worden de ondernemers eveneens verplicht hun facturen elektronisch te versturen naar de aanbesteders. De bepaling van de inwerkingtreding van deze verplichting werd echter gedelegeerd aan de Koning.
Het onderhavige besluit geeft uitvoering aan deze machtigingsbepaling. Het voorziet in een gespreide inwerkingtreding. Voor overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempelwaarde bepaald voor Europese bekendmaking, gaat deze verplichting in op de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat op de dag na de bekendmaking van het koninklijk besluit in het Belgisch Staatsblad. Voor opdrachten en concessieovereenkomsten waarvan de geraamde waarde onder deze drempel valt, gaat de verplichting in op de eerste dag van de maand die volgt op het verstrijken van een termijn van twaalf maanden die ingaat op de dag na de bekendmaking van het koninklijk besluit in het Belgisch Staatsblad. Voor de opdrachten en concessieovereenkomsten waarvan de geraamde waarde echter lager is dan 30 000 euro exclusief belasting over de toegevoegde waarde, gaat de verplichting echter pas in op de eerste dag van de maand die volgt op het verstrijken van een termijn van achttien maanden die ingaat op de dag na de bekendmaking van het koninklijk besluit in het Belgisch Staatsblad.
Daarnaast wordt in de wet in een uitzondering voorzien op deze verplichting in hoofde van de ondernemers. Het overmaken van facturen op elektronische wijze kan vermeden worden voor de opdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan of gelijk aan bepaalde bedragen. In de wet wordt de Koning gemachtigd om deze bedragen te bepalen.
In het onderhavige besluit wordt dit bedrag bepaald op 3 000 euro, exclusief belasting over de toevoegde waarde zowel voor de opdrachten in de klassieke en de speciale sectoren en voor de concessieovereenkomsten als voor de opdrachten op defensie- en veiligheidsgebied.
Hieruit volgt dat de ondernemers in beginsel niet genoodzaakt zijn hun facturen op elektronische wijze over te maken aan de aanbesteders wanneer de geraamde waarde lager is dan of gelijk is aan 3 000 euro.
Wat de verenigbaarheid van deze regels met het beginsel van vrij verkeer betreft, wordt erop gewezen dat richtlijn 2014/55/EU in overweging 35 de lidstaten de mogelijkheid biedt te besluiten dat in het kader van overheidsopdrachten alleen elektronische facturen worden uitgereikt, een mogelijkheid waarvan ook door andere EU-lidstaten gebruik werd gemaakt. Frankrijk bijvoorbeeld verplicht bedrijven hun facturen aan de overheidssector in elektronisch formaat toe te zenden. Voorts heeft een harmonisatie plaatsgevonden om grensoverschrijdende aanbestedingen mogelijk te maken. In het verleden werden in de EU-lidstaten verschillende normen inzake elektronische facturatie aangewend, waardoor deze niet interoperabel waren. Richtlijn 2014/55/EU heeft hierin verandering gebracht. Er is inderdaad een semantische norm ontwikkeld waarin de structuur van de elektronische factuur wordt gedefinieerd. Deze norm helpt het probleem van de versnippering van oplossingen inzake elektronische facturatie op te lossen. Het vormt een aanvulling op de bestaande sectorale normen, door middel van een sectoroverschrijdende en pan-Europese norm. Bijgevolg beantwoordt e-facturering niet alleen aan de behoeften van de aanbestedende overheden, maar biedt zij ook een oplossing voor de problemen van sectoroverschrijdende en grensoverschrijdende facturering. Deze gemeenschappelijke Europese norm maakt een grotere interoperabiliteit tussen de lidstaten mogelijk. Tenslotte is er een oplossing gevonden voor marktdeelnemers die niet over de passende IT-apparatuur beschikken. Het Mercurius portaal biedt een gratis oplossing. Via een internetformulier kunnen ondernemers hun facturen die gericht zijn aan aanbesteders die om elektronische facturen verzoeken ingeven, hetgeen hen de tijd verschaft een product te zoeken dat beter aan hun behoeften voldoet of, indien zij niet wensen te investeren, aangezien het gebruik van elektronische facturering bijvoorbeeld beperkt is tot één opdracht, toch van een basisoplossing gebruik te kunnen maken. Om deze redenen lijkt elektronische facturatie het vrije verkeer niet te beperken of het moeilijker te maken voor ondernemers om daadwerkelijk toegang te krijgen tot overheidsopdrachten.
Tot slot wordt eraan herinnerd dat het de aanbesteders of hun voogdijinstanties vrij staat om strengere maatregelen te nemen op het vlak van elektronische facturering. Zo zouden zij bijvoorbeeld kunnen beslissen om het temporeel toepassingsgebied aan te passen (waarbij ze een datum voorzien vroeger dan de datum van inwerkingtreding) of om het materieel toepassingsgebied aan te passen (waarbij de elektronische factuur van toepassing verklaard wordt op de opdrachten die uitgesloten worden van het toepassingsgebied van de wet). Echter zal de aanbesteder die gebruik wenst te maken van strengere maatregelen dit moeten aangeven in zijn opdrachtdocumenten.
Wij hebben de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaars,
De Eerste Minister,
A. DE CROO
De Minister van Ambtenarenzaken,
P. DE SUTTER
```

### e-invoicing-public-procurement-royal-decree-2022 p-d7e503c75f422d98a1da9b7a (context by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
De Minister van KMO's,
D. CLARINVAL
De Staatssecretaris voor Digitalisering,
belast met Administratieve Vereenvoudiging,
M. MICHEL
Raad van State
afdeling Wetgeving
Advies 70.734/1 van 18 januari 2022 over
een ontwerp van koninklijk besluit `inzake elektronische facturering'
Op 20 december 2021 is de Raad van State, afdeling Wetgeving, door de Eerste Minister verzocht binnen een termijn van dertig dagen een advies te verstrekken over een ontwerp van koninklijk besluit `inzake elektronische facturering'.
Het ontwerp is door de eerste kamer onderzocht op 13 januari 2022. De kamer was samengesteld uit Marnix Van Damme, kamervoorzitter, Wouter Pas en Inge Vos, staatsraden, Michel Tison en Johan Put, assessoren, en Wim Geurts, griffier.
Het verslag is uitgebracht door Arne Carton, auditeur.
De overeenstemming tussen de Franse en de Nederlandse tekst van het advies is nagezien onder toezicht van Inge Vos, staatsraad.
Het advies, waarvan de tekst hierna volgt, is gegeven op 18 januari 2022.
*
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of aan de te vervullen vormvereisten is voldaan.
STREKKING EN RECHTSGROND VAN HET ONTWERP
2. Het om advies voorgelegde ontwerp van koninklijk besluit strekt tot het vaststellen van de inwerkingtreding van de regels inzake elektronische facturering die gelden voor ondernemers die deelnemen aan overheidsopdrachten en concessieovereenkomsten, evenals van vrijstellingen op deze regels.
```

### public-procurement-act-2016 p-33abca544092245cea878e27 (context by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Art. 14/1. [1 Elektronische facturering
```

### public-procurement-act-2016 p-1816f8fc2e943a7cd09f740b (cited by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Art. 14/1. De ondernemers moeten hun facturen elektronisch naar de aanbesteders versturen. Deze laatsten vermelden deze verplichting in de opdrachtdocumenten.
De aanbesteders ontvangen en verwerken de elektronische facturen die naar hen worden verstuurd.
Het eerste lid is niet van toepassing op de opdrachten geplaatst door autonome overheidsbedrijven als bedoeld in artikel 54/1 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven of door personen die genieten van bijzondere of exclusieve rechten. Het eerste lid is evenmin van toepassing op de opdrachten die worden geplaatst in het kader van ontwikkelingssamenwerking, die worden geplaatst door diplomatieke vertegenwoordigingen of consulaten of die worden geplaatst in het kader van de deelname aan een internationale tentoonstelling van het Internationaal Bureau van Tentoonstellingen.
Dit artikel is niet van toepassing op opdrachten waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning.]1
----------
(1)<Ingevoegd bij W 2019-04-07/03, art. 6, 002; Inwerkingtreding : 01-03-2024>
```

### public-procurement-act-2016 p-a3c1ad27dba4ef74531ec7b5 (context by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Art. 14/2. [1 De elektronische facturen moeten voldoen aan de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017.
Indien de Europese Commissie overeenkomstig artikel 5 van richtlijn 2014/55/EU een geactualiseerde norm vaststelt moet de verwijzing naar de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017 worden gelezen als een verwijzing naar de geactualiseerde norm.
Een elektronische factuur bevat minimaal de volgende kernelementen:
1° proces- en factuurkenmerken;
2° factuurperiode;
3° informatie over de verkoper;
4° informatie over de koper;
5° informatie over de begunstigde van de betaling;
6° informatie over de fiscaal vertegenwoordiger van de verkoper;
7° verwijzing naar de overeenkomst;
8° leveringsdetails;
9° betalingsinstructies;
10° informatie over kortingen of toeslagen;
11° informatie over de factuurposten;
12° totalen op de factuur;
13° uitsplitsing van de btw per tarief.]1
----------
(1)<Ingevoegd bij W 2019-04-07/03, art. 7, 002; Inwerkingtreding : 26-04-2019>
Voorbehouden opdrachten
```

### e-invoicing-public-procurement-royal-decree-2022 p-ffc9154f30d59ed16bcafce7 (cited by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Artikel 1.De artikelen 6, 14 en 20 van de wet van 7 april 2019 tot wijziging van de wet van 17 juni 2016 inzake overheidsopdrachten, de wet van 17 juni 2016 betreffende de concessieovereenkomsten, de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied en tot wijziging van de wet van 4 mei 2016 inzake het hergebruik van overheidsinformatie treden in werking op :
1° de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat op de dag na de bekendmaking van het onderhavige besluit in het Belgisch Staatsblad, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor Europese bekendmaking, die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsmede voor de overheidsopdrachten en concessieovereenkomsten waarvoor, bij gebreke van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte. Voor deze overheidsopdrachten en concessieovereenkomsten is de in aanmerking te nemen datum van bekendmaking deze van de bekendmaking in het Bulletin der Aanbestedingen;
2° de eerste dag van de maand die volgt op het verstrijken van een termijn van twaalf maanden die ingaat op de dag na de bekendmaking van het onderhavige besluit in het Belgisch Staatsblad, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan de drempel voor Europese bekendmaking maar hoger of gelijk is aan 30 000 euro exclusief belasting over de toegevoegde waarde, die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsmede voor de overheidsopdrachten en concessieovereenkomsten waarvoor, bij gebreke van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte;
3° [1 op 1 maart 2024, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan 30 000 euro exclusief belasting over de toegevoegde waarde en waarbij:
a) vanaf die datum wordt uitgenodigd tot het indienen van een offerte; of
b) vanaf die datum een bestelling wordt verstuurd, bij gebreke van een uitnodiging tot het indienen van een offerte.]1
----------
(1)<KB 2023-09-04/06, art. 4, 002; Inwerkingtreding : 31-10-2023>
```

### e-invoicing-public-procurement-royal-decree-2022 p-b9c52176bf7a38c65868b57b (cited by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Art. 2. Het bedrag bedoeld in artikel 14/1, vierde lid, van de wet van 17 juni 2016 inzake overheidsopdrachten, ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde.
```

### e-invoicing-public-procurement-royal-decree-2022 p-718bb590f1515bed62e45ee8 (cited by lk-14062e7f-e05c-424e-ae14-b3b95c7adb14, lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Art. 3. Het bedrag bedoeld in artikel 32/1, vierde lid, van de wet van 17 juni 2016 betreffende de concessieovereenkomsten, ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde.
```

### e-invoicing-public-procurement-royal-decree-2022 p-ab9503db35d49f94bffd82af (cited by lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 1 van het ontwerp regelt de inwerkingtreding van de artikelen 6, 14 en 20 van de wet van 7 april 2019 `tot wijziging van de wet van 17 juni 2016 inzake overheidsopdrachten, de wet van 17 juni 2016 betreffende de concessieovereenkomsten, de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied en tot wijziging van de wet van 4 mei 2016 inzake het hergebruik van overheidsinformatie', die de verplichtingen voor ondernemers inzake elektronische facturering bepalen. De artikelen 1, 1°, tot 1, 3°, van het ontwerp stellen daarbij een gefaseerde inwerkingtreding vast in functie van de geraamde waarde van de opdracht.
De artikelen 2 tot 4 van het ontwerp voorzien in een vrijstelling van de voormelde verplichtingen inzake elektronische facturering voor overheidsopdrachten en concessieovereenkomsten met een geraamde waarde tot en met 3.000 euro (exclusief belasting over de toegevoegde waarde).
Uit artikel 5 gelezen in samenhang met artikel 1 van het ontwerp volgt dat het ontworpen koninklijk besluit in werking treedt op de eerste dag van de maand die volgt op het verstrijken van een termijn van achttien maanden die ingaat op de dag na de bekendmaking van het besluit in het Belgisch Staatsblad, behalve artikel 1, 1°, (dat in werking treedt op de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat op de dag na de bekendmaking) en artikel 1, 2°, (dat in werking treedt op de eerste dag van de maand die volgt op het verstrijken van een termijn van twaalf maanden die ingaat op de dag na de bekendmaking).
3. Rechtsgrond voor het ontwerp wordt geboden door het in de aanhef van het ontwerp vermelde artikel 14/1, vierde lid, van de wet van 17 juni 2016 `inzake overheidsopdrachten', artikel 32/1, vierde lid, van de wet van 17 juni 2016 `betreffende de concessieovereenkomsten', artikel 11/1, vierde lid, van de wet van 13 augustus 2011 `inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied' en artikel 26, derde lid, van de wet van 7 april 2019.
Meer bepaald vindt artikel 1 van het ontworpen besluit rechtsgrond in artikel 26, derde lid, van de wet van 7 april 2019, dat de Koning machtigt om voor de artikelen 6, 14 en 20 de datum van inwerkingtreding te bepalen.
De artikelen 2, 3 en 4 van het ontwerp vinden respectievelijk rechtsgrond in artikel 14/1, vierde lid, van de wet van 17 juni 2016 `inzake overheidsopdrachten', artikel 32/1, vierde lid, van de wet van 17 juni 2016 `betreffende de concessieovereenkomsten' en artikel 11/1, vierde lid, van de wet van 13 augustus 2011, luidens welke bepalingen het betrokken artikel niet van toepassing is op opdrachten of concessies waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning.(1)
ONDERZOEK VAN DE TEKST
Opschrift
4. Het opschrift van de tekst moet duidelijk, nauwkeurig, volledig en beknopt zijn.(2) Het opschrift moet zo worden gesteld dat het onderwerp van de tekst onmiddellijk duidelijk is voor de lezer, en elk aspect van het onderwerp moet erin aan bod komen zodat bij de lezer geen verwarring ontstaat omtrent het onderwerp van de tekst.
In dit geval wekt het opschrift van het ontwerp de indruk dat algemene regels inzake elektronische facturering worden bepaald. Er wordt niet vermeld dat de inhoud van het ontwerp beperkt is tot de reglementering van elektronische facturering door ondernemers bij overheidsopdrachten en concessieovereenkomsten. Het opschrift moet in het licht hiervan worden herwerkt.
Artikelen 2 tot 4
5. De artikelen 2 tot 4 van het ontwerp voorzien in een vrijstelling van de voormelde verplichtingen inzake elektronische facturering voor overheidsopdrachten en concessieovereenkomsten met een geraamde waarde tot en met 3.000 euro (exclusief belasting over de toegevoegde waarde).
In het advies van de afdeling Wetgeving van de Raad van State 64.100/1/V van 20 september 2018 over een voorontwerp dat geleid heeft tot de wet van 7 april 2019 wordt gesteld:
"4. Het ontworpen artikel 14/1 van de wet van 17 juni 2016 `inzake overheidsopdrachten' (artikel 6 van het ontwerp), het ontworpen artikel 32/1 van de wet van 17 juni 2016 `betreffende de concessieovereenkomsten' (artikel 14 van het ontwerp) en het ontworpen artikel 11/1 van de wet van 
[... 1021 characters]
 indien die verplichting verantwoord kan worden door een niet-economische reden van algemeen belang en proportioneel is aan het nagestreefde doel.
In dat verband kan echter worden opgemerkt dat, hoewel richtlijn 2014/55/EU het gebruik van elektronische facturen niet verplicht stelt, overweging 35 ervan niettemin stelt dat deze richtlijn de lidstaten niet mag beletten te bepalen dat er in het kader van overheidsopdrachten uitsluitend elektronische facturen kunnen worden ingediend, wat er minstens op wijst dat een dergelijke mogelijkheid door de Europese wetgever allerminst moet worden uitgesloten. Het probleem lijkt vooral te kunnen rijzen bij kleinere contracten. In de mate dat bij het aannemen van het koninklijk besluit waarmee de verplichting wordt opgelegd niet enkel rekening zou worden gehouden met de situatie op de Belgische markt, maar ook met de positie van potentiële kandidaten uit andere lidstaten, en er in redelijke uitzonderingen voor kleine contracten wordt voorzien - wat de ontworpen delegaties mogelijk maken - lijkt ook aan de proportionaliteit te kunnen worden voldaan.
Indien de Koning gebruik maakt van de delegatie die hem is verleend om de inwerkingtreding van de verplichting te bepalen (artikel 25, derde lid, van het ontwerp) en in uitzonderingen erop te voorzien (het vierde lid van de ontworpen artikelen 14/1, 32/1 en 11/1) en dit in het licht van de hierboven vermelde overwegingen, lijken deze bepalingen te kunnen worden verzoend met het vrij verkeer.(3)"
Daarnaast wordt in de adviezen van de Hoge Raad voor de Zelfstandigen en de KMO en de Commissie voor de overheidsopdrachten bij het ontwerp onder meer gesteld dat deze drempel "zeer laag" is. Beide adviesorganen stellen een hogere drempel voor. De Hoge Raad meent dat het gebruik van gestructureerde e-facturen in het jaar 2020 slechts beperkt was en niet alle ondernemingen over specifieke en aangepaste software beschikken, waardoor de ontworpen regelgeving tot een verhoogde administratieve en financiële last aanleiding zou geven.
6. Gevraagd om, rekening houdend met de voormelde adviezen, de gekozen drempel van 3.000 euro te verantwoorden in het licht van het beginsel van het vrij verkeer, stelde de gemachtigde onder meer:
"Il est important d'avoir à l'esprit que de nombreux adjudicateurs imposent déjà la facturation électronique sans que cela ne pose de problème pour les opérateurs économiques et ce, quel que soit le montant du marché.
```

### e-invoicing-public-procurement-royal-decree-2022 p-dd5ab5a29e06e83e4d669a2c (context by lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Le marché semble prêt pour une transition vers le format électronique. De plus, le Gouvernement fédéral a dédié des moyens pour sensibiliser le marché à l'utilisation de la facture électronique. Il a également pris une mesure fiscale pour inciter les entreprises à investir dans un logiciel de facturation électronique.
La facturation électronique se fait au bénéfice des entreprises puisque la facturation au format papier a bien souvent pour conséquence d'allonger les délais de paiement, particulièrement pour les opérateurs économiques étrangers qui ne devront plus subir les délais postaux, ce qui peut être préjudiciable pour l'accès des entreprises aux marchés publics.
Elle améliorera également la détection de la fraude, au bénéfice des opérateurs économiques de bonne foi.
Ensuite, la directive 2014/55/UE permet, en son considérant 35, aux Etats membres de décider que seules des factures électroniques sont émises dans le cadre des marchés publics, possibilité qui a par ailleurs été utilisée par d'autres Etats membres de l'Union européenne. La France par exemple oblige les entreprises à envoyer leurs factures à destination du secteur public au format électronique.
En outre, une harmonisation a eu lieu pour permettre les marchés transfrontaliers. Par le passé, différentes normes relatives à la facture électronique étaient utilisées dans les Etats membres de l'Union européenne, ce qui ne les rendaient pas interopérables. La directive 2014/55/UE a modifié la donn[é]. En effet, une norme sémantique définissant la structure de la facture électronique a été élaborée. Cette norme contribue à résoudre le problème de fragmentation des solutions de la facture électronique. Elle complète les standards sectoriels existants, au moyen d'une norme intersectorielle et pan-européenne. De ce fait, non seulement la facture électronique s'accorde aux besoins des adjudicateurs, mais elle résout également les difficultés de facturation intersectorielle et transnationale. Cette norme européenne commune permet une plus grande interopérabilité entre les Etats membres.
Enfin, une solution a été trouvée pour les opérateurs économiques qui ne disposent pas de l'équipement informatique approprié. Le portail Mercurius propose une solution gratuite. Grâce à un formulaire internet, les opérateurs économiques peuvent saisir leurs factures destinées aux adjudicateurs qui demandent des factures électroniques, le temps de trouver le cas échéant un produit plus adapté à leurs besoins ou s'il ne désire pas investir dans la mesure où l'utilisation de la facture électronique se limite à un marché.
Pour ces raisons, la facturation électronique ne semble donc pas avoir pour conséquence de restreindre la libre circulation ou de compliquer l'accès effectif des entreprises aux marchés publics."
7. Aldus blijkt rekening te zijn gehouden met de positie van potentieel geïnteresseerde ondernemingen uit andere lidstaten en kan in het licht van voormelde verantwoording, waarbij onder meer gewezen wordt op het gratis ter beschikking stellen van een oplossing voor elektronische facturatie via het Mercurius platform, worden aangenomen dat voormelde drempel verzoenbaar is met het vrij verkeer. Het verdient niettemin aanbeveling om voormelde verantwoording op te nemen in het verslag aan de Koning.
```

### e-invoicing-public-procurement-royal-decree-2022 p-47c17432b9b12367a44beca2 (cited by lk-27879d01-4a2c-4451-9df3-196f584928a2)

```text
Artikel 5
8. Met het oog op de overeenstemming tussen de Nederlandse en de Franse tekst schrijve men in de Nederlandse tekst "behalve wat betreft de toepassing van" in de plaats van "tenzij wat de toepassing van".
De griffier, De voorzitter,
Wim GEURTS Marnix VAN DAMME
Nota's
(1) Gelet op de inhoud van deze rechtsgrondbiedende bepalingen waarin sprake is van opdrachten en concessies "waarvan het geraamde bedrag lager is dan of gelijk is aan" het bedrag bepaald door de Koning dient het verslag aan de Koning te worden aangepast waar vermeld wordt: "(...) Het overmaken van facturen op elektronische wijze kan vermeden worden voor de opdrachten en concessieovereenkomsten waarvan de waarde lager is dan bepaalde bedragen."
(2) Zie Beginselen van de wetgevingstechniek. Handleiding voor het opstellen van wetgevende en reglementaire teksten, Raad van State, 2008, nr. 14, te raadplegen op de internetsite van de Raad van State (www.raadvst-consetat.be).
(3) Voetnoot 3 van het aangehaalde advies: Dit zal pas bij de aanneming van het uitvoeringsbesluit kunnen worden beoordeeld.
```

### e-invoicing-public-procurement-royal-decree-2022 p-6a7b106157457430cd89c2f0 (context by lk-27879d01-4a2c-4451-9df3-196f584928a2)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2022/03/09/2022020506/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### e-invoicing-public-procurement-royal-decree-2022 p-0c71a679d886f7a2caf3ea2a (cited by lk-27879d01-4a2c-4451-9df3-196f584928a2)

```text
Art. 4. Het bedrag bedoeld in artikel 11/1, vierde lid, van de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied, ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde.
```

### e-invoicing-public-procurement-royal-decree-2022 p-ba965535245aab8f1d28ed83 (cited by lk-27879d01-4a2c-4451-9df3-196f584928a2)

```text
Art. 5. Het onderhavige koninklijk besluit treedt in werking op de dag bepaald in artikel 1, 3°, behalve wat betreft de toepassing van :
1° artikel 1, 1°, dat in werking treedt op de dag bepaald in artikel 1, 1° ;
2° artikel 1, 2°, dat in werking treedt op de dag bepaald in artikel 1, 2°.
```

### e-invoicing-public-procurement-royal-decree-2022 p-e5fa7ac974d9e7eb28439c8d (context by lk-27879d01-4a2c-4451-9df3-196f584928a2)

```text
Art. 6. De Eerste Minister, de minister bevoegd voor Ambtenarenzaken, de minister bevoegd voor Kleine en Middelgrote Ondernemingen en de minister bevoegd voor Digitalisering zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### e-invoicing-public-procurement-royal-decree-2022 p-9d945952a1f81b30327cd8b5 (context by lk-27879d01-4a2c-4451-9df3-196f584928a2, lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Tekst
```

### e-invoicing-public-procurement-royal-decree-2022 p-dcf5c7781a2e4d8e337dcc5e (context by lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2022030909
Naar boven
Naar boven
```

### e-invoicing-public-procurement-royal-decree-2022 p-28770c8259d45b15ccfffa3c (cited by lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Titel
2022020506
9 MAART 2022. - Koninklijk besluit tot vaststelling van de modaliteiten aangaande de verplichting voor de ondernemers op het gebied van de elektronische facturering in het kader van overheidsopdrachten en concessieovereenkomsten(NOTA : Raadpleging van vroegere versies vanaf 31-03-2022 en tekstbijwerking tot 21-09-2023)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 maart 2022
Nummer: 2022020506
bladzijde: 26240
Dossiernummer: 2022-03-09/09
Inwerkingtreding : 1 november 2023
1 gearchiveerde versie
1 uitvoeringbesluit
```

### e-invoicing-public-procurement-royal-decree-2022 p-941a229e458a9782636e5493 (context by lk-ab851672-8b75-44b9-89f1-367735f80a65)

```text
Inhoudstafel
```

### e-invoicing-royal-decree-2025-07-08 p-b3ca8a9011ff5ff7bdc8e2a9 (context by lk-483ce8a9-c6d3-4f83-893b-5fae7fc8550f)

```text
Artikel 4
Het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 8") legt de afrondingsregels vast inzake btw.
Aldus bepaalt artikel 1 van het voormelde besluit dat wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, die fractie op de hogere of op de lagere cent wordt afgerond, naargelang de derde decimaal al dan niet 5 bereikt.
Overeenkomstig artikel 1, tweede lid, 1°, van dat besluit moet dergelijke afronding van de verschuldigde btw opgenomen op facturen "per stuk" worden verricht telkens wanneer het bedrag van de belasting moet worden vermeld op een factuur. Dit houdt in dat de afronding aldus enkel gebeurt op het totale bedrag van de verschuldigde btw opgenomen op de factuur, ook als er daarnaast nog andere bedragen aan verschuldigde btw zijn opgenomen, bv. per tarief of per productgroep.
Tot slot voorziet artikel 1, derde lid, van het koninklijk besluit nr. 8 in een afwijking op de principiële verplichting om enkel het totale bedrag aan verschuldigde btw op een factuur af te ronden: om redenen van boekhoudorganisatie mag het verschuldigde btw-bedrag met name worden afgerond per goed of per dienst, per tarief of anderszins, als die afronding maar gebeurt overeenkomstig de basisregel opgenomen in artikel 1, eerste lid, van het koninklijk besluit nr. 8.
Overeenkomstig de Europese semantische en syntactische normen inzake elektronische facturering (zie hoger) is er voor gestructureerde elektronische facturen die aan die normen voldoen evenwel alleen afronding mogelijk van het totaalbedrag van de belasting dat op die facturen is opgenomen, en niet per lijn (per handeling) van de gestructureerde elektronische factuur.
Om die reden past artikel 4 van dit besluit artikel 1, derde lid, van het koninklijk besluit nr. 8 in die zin aan dat de mogelijkheid om de verschuldigde btw af te ronden anders dan op het totaalbedrag niet geldt voor een gestructureerde elektronische factuur uitgereikt in een formaat dat voldoet aan de Europese semantische en syntactische normen inzake elektronische facturering (zie hoger).
```

### e-invoicing-royal-decree-2025-07-08 p-c8c45c93000381fff7711ee3 (cited by lk-483ce8a9-c6d3-4f83-893b-5fae7fc8550f; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 5
De invoering van de verplichtingen met betrekking tot het uitreiken en ontvangen van gestructureerde elektronische facturen heeft niet alleen een intrinsieke waarde op zich, maar zal op termijn ook een cruciale rol vervullen als grondslag van een systeem van elektronische rapportering. Het is derhalve belangrijk dat belastingplichtigen dergelijke cruciale verplichtingen correct vervullen. Daarom is het essentieel dat er een adequaat sanctioneringsmechanisme wordt ingesteld om belastingplichtigen effectief aan te moedigen die verplichtingen correct te vervullen en, zo nodig, te sanctioneren wanneer dat niet het geval is.
De sanctionering van de verplichtingen met betrekking tot het uitreiken en ontvangen van gestructureerde elektronische facturen zullen nagenoeg volledig gegrond zijn op de reeds bestaande bepalingen inzake de sanctionering van overtredingen met betrekking tot facturen. Gestructureerde elektronische facturen zijn immers een specifieke verschijningsvorm (subgroep) van facturen. Overtredingen met betrekking tot de verplichtingen inzake gestructureerde elektronische facturen zijn dus tegen die achtergrond, behoudens de specifieke uitzondering die hierna wordt toegelicht, onderworpen aan de fiscale geldboeten en de schalen voor vermindering of vaststelling van die geldboeten die al voorzien zijn voor facturen, zonder dat de bestaande bepalingen ter zake daarvoor specifiek moeten worden aangepast.
Voor de overtredingen bedoeld in artikel 70, § 2, van het Wetboek, is, wanneer die betrekking hebben op gestructureerde elektronische facturen, aldus de in dat artikel bedoelde proportionele fiscale geldboete van toepassing, rekening houdend met de schalen voor de vermindering ervan zoals voorzien in tabel C van de bijlage van het koninklijk besluit nr. 41 van 30 januari 1987 tot vaststelling van het bedrag van de proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde.
Voor de overtredingen bedoeld in artikel 70, § 4, van het Wetboek, is, wanneer die betrekking hebben op gestructureerde elektronische facturen, aldus de in dat artikel bedoelde niet-proportionele fiscale geldboete van toepassing, rekening houdend met de schalen voor de vaststelling ervan zoals voorzien in rubriek I (Factuur en als zodanig geldend stuk) van afdeling 2 (Facturen en andere stukken voorzien door of krachtens de regelgeving) van de bijlage bij het koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde hierna : " koninklijk besluit nr. 44 ") en rekening houdend met de hierna toegelichte wijziging van die rubriek voorzien bij dit besluit (toevoeging van een bepaling onder punt C).
De aangepaste rubriek I van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 omvat, ingevolge de toevoeging van het punt C zoals voorzien in dit besluit, voorta
[... 5868 characters after]
```

### e-invoicing-royal-decree-2025-07-08 p-a11f5ce4a7ef5ca8344eeaa7 (context by lk-483ce8a9-c6d3-4f83-893b-5fae7fc8550f)

```text
Artikel 6
De bepalingen van dit besluit treden in werking op 1 januari 2026, in overeenstemming met de datum van inwerkingtreding van de bepalingen van de voormelde wet van 6 februari 2024 waarvan ze de uitvoering vormen.
Ik heb de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaar,
De Minister van Financiën,
J. JAMBON
ADVIES 77.769/3 VAN 19 JUNI 2025 OVER EEN ONTWERP VAN KONINKLIJK BESLUIT `TOT WIJZIGING VAN DE KONINKLIJKE BESLUITEN NRS. 1, 8 EN 44 MET BETREKKING TOT DE BELASTING OVER DE TOEGEVOEGDE WAARDE WAT GESTRUCTUREERDE ELEKTRONISCHE FACTUREN BETREFT'
Op 21 mei 2025 is de Raad van State, afdeling Wetgeving, door de Minister van Financiën verzocht binnen een termijn van dertig dagen een advies te verstrekken over een ontwerp van koninklijk besluit `tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft'.
Het ontwerp is door de derde kamer onderzocht op 10 juni 2025. De kamer was samengesteld uit Jeroen Van Nieuwenhove, kamervoorzitter, Koen Muylle en Elly Van de Velde, staatsraden, Jan Velaers en Bruno Peeters, assessoren, en Yves Depoorter
Het verslag is uitgebracht door Dries Van Eeckhoutte, eerste auditeur-afdelingshoofd.
De overeenstemming tussen de Franse en de Nederlandse tekst van het advies is nagezien onder toezicht van Elly Van de Velde, staatsraad.
Het advies, waarvan de tekst hierna volgt, is gegeven op 19 juni 2025.
*
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of aan de te vervullen vormvereisten is voldaan.
*
Strekking van het ontwerp
2. Het om advies voorgelegde ontwerp van koninklijk besluit strekt ertoe het koninklijk besluit nr. 1 van 29 december 1992 `met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde' (artikelen 2 en 3 van het ontwerp), het koninklijk besluit nr. 8 van 12 maart 1970 `tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde' (artikel 4) en het koninklijk besluit nr. 44 van 9 juli 2012 `tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde' (artikel 5) te wijzigen, teneinde nadere uitvoering te geven aan de wet van 6 februari 2024 `tot wijziging van het Wetboek van de belasting over de toegevoegde waarde en het Wetboek van de inkomstenbelastingen 1992 wat de invoering van de verplichting tot elektronische facturering betreft'.
Luidens artikel 1 van het ontwerp voorziet het voorliggende ontwerp daarbij in de gedeeltelijke omzetting van richtlijn 2006/112/EG van de Raad van 28 november 2006 `betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde' (hierna: btw-richtlijn).
```

### e-invoicing-royal-decree-2025-07-08 p-de072463f7d587d8321cb110 (cited by lk-483ce8a9-c6d3-4f83-893b-5fae7fc8550f, lk-5a1874a9-333b-46fc-bd3d-f98ec5c0298d, lk-61500d54-6e57-4df6-aa6c-2dab83479fec, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 5. Rubriek I van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde, wordt aangevuld met de bepaling onder C, luidende:
" C. Non-disposition des moyens techniques permettant d'émettre et de recevoir une facture électronique structurée - 1ère infraction : 1.500 EUR
- 2ème infraction : 3.000 EUR
- infractions suivantes : 5.000 EUR "C. Het niet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen - 1ste overtreding: 1.500 EUR - 2de overtreding: 3.000 EUR
- volgende overtredingen: 5.000 EUR
Voor de toepassing van het eerste lid kan een inbreuk slechts als een tweede of volgende inbreuk worden beschouwd, wanneer deze inbreuk door de administratie is vastgesteld ten vroegste drie maanden nadat de vorige inbreuk die aanleiding gaf tot een administratieve geldboete, door de administratie is vastgesteld.".
```

### e-invoicing-royal-decree-2025-07-08 p-71399a57e858cec7c46288aa (cited by lk-483ce8a9-c6d3-4f83-893b-5fae7fc8550f, lk-5a1874a9-333b-46fc-bd3d-f98ec5c0298d, lk-61500d54-6e57-4df6-aa6c-2dab83479fec, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 6. Dit besluit treedt in werking op 1 januari 2026.
```

### e-invoicing-royal-decree-2025-07-08 p-537b3b9f6fbbc93c22c2d25d (context by lk-483ce8a9-c6d3-4f83-893b-5fae7fc8550f, lk-5a1874a9-333b-46fc-bd3d-f98ec5c0298d, lk-61500d54-6e57-4df6-aa6c-2dab83479fec, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 7. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
Nota's
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 3 juli 1969, Belgisch Staatsblad van 17 juli 1969;
Programmawet van 22 juni 2012, Belgisch Staatsblad van 28 juni 2012;
Wet van 17 december 2012, Belgisch Staatsblad van 21 december 2012, ed. 2;
Wet van 15 december 2013, Belgisch Staatsblad van 31 december 2013, ed. 1;
Wet van 30 juli 2018, Belgisch Staatsblad van 10 augustus 2018;
Wet van 6 februari 2024, Belgisch Staatsblad van 20 februari 2024;
Koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, Belgisch Staatsblad van 31 december 1992, ed. 4;
Koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, Belgisch Staatsblad van 18 maart 1970;
Koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde, Belgisch Staatsblad van 17 juli 2012;
Koninklijk besluit van 20 juli 2000, Belgisch Staatsblad van 30 augustus 2000, ed. 1;
Koninklijk besluit van 19 december 2012, Belgisch Staatsblad van 31 december 2012, ed. 1;
Koninklijk besluit van 18 december 2015, Belgisch Staatsblad van 28 december 2015, ed. 2;
Koninklijk besluit van 15 december 2024, Belgisch Staatsblad van 24 december 2024;
Gecoördineerde wetten op de Raad van State, koninklijk besluit van 12 januari 1973, Belgisch Staatsblad van 21 maart 1973.
```

### e-invoicing-royal-decree-2025-07-08 p-3493bfdcd7320d734aac9e7c (context by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad)

```text
Artikel 3
```

### e-invoicing-royal-decree-2025-07-08 p-30c96474815fe956e63b1e7c (cited by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad)

```text
Artikel 3 voegt in hoofdstuk I van het koninklijk besluit nr. 1 een nieuwe afdeling 6 met betrekking tot gestructureerde elektronische facturen in, die twee onderscheiden artikelen omvat (de artikelen 13ter en 13quater).
Zoals aangegeven in de algemene toelichting van de wet van 6 februari 2024 is één van de belangrijkste struikelstenen voor de doorbraak van gestructureerde elektronische facturen het huidige gebrek aan semantische (inhoud van de factuur), syntactische (gebruikte formaat of taal) en technische (wijze van transmissie) interoperabiliteit, wat essentieel is om tussen bedrijfssystemen, ongeacht hun technologie, toepassing of platform, op consistente wijze informatie aan te bieden en te verwerken.
Semantische interoperabiliteit houdt in dat de elektronische factuur een bepaalde hoeveelheid vereiste informatie bevat, en dat de precieze betekenis van de uitgewisselde informatie behouden blijft en op ondubbelzinnige wijze wordt begrepen, onafhankelijk van de wijze waarop zij fysiek wordt weergegeven of doorgegeven. Syntactische interoperabiliteit houdt in dat de verschillende gegevensonderdelen van een elektronische factuur worden voorgesteld in een elektronisch formaat dat rechtstreekse uitwisseling tussen de zender en ontvanger en automatische verwerking ervan mogelijk maakt.
De wet van 6 februari 2024 neemt als uitgangspunt dat dit probleem moet worden opgelost door te kiezen voor gemeenschappelijke regels inzake semantiek, syntax en wijze van transmissie, die overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek in dit besluit meer in detail worden vastgelegd.
Er wordt in herinnering gebracht dat overeenkomstig artikel 53, § 3, tweede lid, van het Wetboek de leden van een btw-eenheid de facturen of bijzondere stukken voor hun handelingen ten aanzien van andere leden van die btw-eenheid overeenkomstig de in dit besluit opgenomen normen moeten uitreiken, als zij er overeenkomstig artikel 53, § 2bis, van het Wetboek gehouden waren geweest om voor die handeling een gestructureerde elektronische factuur uit te reiken wanneer de bestemmeling geen lid was geweest van dezelfde btw-eenheid.
```

### e-invoicing-royal-decree-2025-07-08 p-a9427ac4fee4c078a29760f0 (context by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 13ter, nieuw, van het koninklijk besluit nr. 1 legt de normen vast waaraan gestructureerde elektronische facturen moeten voldoen op het vlak van semantiek en syntax en op het vlak van transmissie.
Het eerste lid van dit artikel legt op dat belastingplichtigen die er overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek toe gehouden zijn een gestructureerde elektronische factuur uit te reiken, in principe gestructureerde elektronische facturen moeten uitreiken in overeenstemming met de Europese semantische en syntactische normen inzake elektronische facturering (zie hierna), zoals geconcretiseerd in het formaat Peppol BIS (Pan-european public procurement online - Business Interoperability Specification) in de UBL-versie en via het Peppol-transmissienetwerk. Peppol BIS omvat als formaat alle documenten in de aankoopketting, maar wordt hier uiteraard, overeenkomstig de wettelijke verplichting waarop het formaat betrekking heeft, uitsluitend als referentie gehanteerd voor facturen en documenten die aan die facturen wijzigingen aanbrengen, zoals in het bijzonder creditnota's.
Het tweede lid van dit artikel vult die basisregel aan met een voorwaardelijke en geleide flexibiliteit: mits akkoord tussen de betrokken partijen, mag een belastingplichtige een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en die desgevallend versturen op enigerlei andere digitale wijze dan over het Peppol-transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU van het Europese Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten (hierna: "Richtlijn 2014/55/EU"). Dit betreft concreet een dynamische verwijzing naar de Europese semantische en syntactische normen EN 16931 (meest recente versie momenteel EN 16931-1:2017+A1:2019/AC:2020).
Met betrekking tot punten 11 en 11.1. van het voormelde advies 77.769/3 van de Raad van State over de bekendmaking van deze normen, wordt verwezen naar het aan de Raad van State gegeven antwoord in het kader van dit advies.
In aanvulling op de basisregels inzake het formaat zoals opgenomen in artikel 13ter, nieuw, van het koninklijk besluit nr. 1 bepaalt artikel 13quater, nieuw, van het koninklijk besluit nr. 1 uitdrukkelijk dat een belastingplichtige die overeenkomstig artikel 53, § 2bis, van het Wetboek en artikel 13ter, tweede lid, van het koninklijk besluit nr. 1 gestructureerde elektronische facturen uitreikt in een ander formaat dan Peppol BIS dat weliswaar voldoet aan de voormelde Europese norm, moet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen in het formaat Peppol BIS.
Inzake semantiek en syntax van gestructureerde elektronische facturen zijn globaal genomen de Europese semantische en syntactische normen maatgevend en moeten die altijd worden gerespecteerd, waarbij er binnen de formaten die daaraan voldoen principieel de voorkeur moet uitgaan naar Peppol BIS in de UBL-versie (basisnorm), tenzij de betrokken partijen in onderlinge overeenstemming voor een alternatief formaat opteren dat ook voldoet aan de Europese norm (subsidiaire norm). Dit impliceert dat een belastingplichtige andere formaten kan hanteren dan degene die voldoen aan de Europese norm, maar enkel voor zover die worden omgezet in één van de formaten die voldoen aan de Europese norm vooraleer hij tot uitreiking overgaat in uitvoering van zijn wettelijke verplichting om een gestructureerde elektronische factuur uit te reiken, aangezien de bestemmeling altijd het recht heeft om een gestructureerde elektronische factuur te ontvangen in een formaat dat voldoet aan de Europese norm (dat vormt trouwens ook onderdeel van de basisfilosofie die zal gelden vanaf 1 juli 2030 krachtens de wijzigingen die worden aangebracht in Richtlijn 2006/12/EG door de ViDA-richtlijn met ingang van die datum).
Het is belastingplichtigen derhalve niet toegelaten zich volledig af te sluiten van de basisnorm inzake semantiek en syntax wat gestructureerde elektronische facturen betreft om zich exclusief te richten op de subsidiaire norm: belastingplichtigen mogen facturen uitreiken in een ander formaat (als dat voldoet aan de voormelde Europese norm en mits akkoord tussen de betrokken partijen), maar ze moeten wel technisch in staat zijn om gestructureerde elektronische facturen in het formaat Peppol BIS uit te reiken en te ontvangen.
Die benadering is een logisch gevolg van het feit dat een belastingplichtige, noch als uitreiker van een factuur, noch als ontvanger van een factuur, in principe nooit eenzijdig zal kunnen beslissen om de basisregel opzij te schuiven. A contrario moet hij dus in staat zijn om facturen overeenkomstig de basisregel uit te reiken of te ontvangen, met name telkens zijn medecontractant (al naar gelang het geval de bestemmeling van de factuur of de belastingplichtige die hem de factuur uitreikt) vasthoudt aan een gestructureerde elektronische factuur overeenkomstig de basisregel.
Wanneer belastingplichtigen op rechtmatige wijze, overeenkomstig het tweede spoor, onderling afspreken om tussen hen een van de basisregel afwijkend formaat te hanteren, wordt aldus gegarandeerd dat belastingplichtigen hun medecontractanten niet eenzijdig kunnen verplichten om dat afwijkende formaat over te nemen. Mocht dat laatste wel mogelijk zijn, zouden voor die laatsten immers bijkomende kosten ontstaan omdat tegelijkertijd facturen zouden moeten worden uitgereikt of ontvangen die aan uiteenlopende normen inzake semantiek en syntax voldoen. In dat verband is het immers aangewezen te vermijden dat bepaalde belastingplichtigen hun medecontracten zonder meer zouden kunnen dwingen om mee te stappen in het tweede spoor en zo het nuttige effect van de basisregel feitelijk uit te hollen.
Inzake transmissie moet in principe beroep
[... 4783 more characters]
```

### vat-code-art-53 p-c9b411e2e9d0e3a98e4a8e2c (cited by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### vat-code-art-53 p-e4fca6f1cff90b5854bc330c (context by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026 (Art. 6, eerste lid, W 06.02.2024).
```

### e-invoicing-royal-decree-2025-07-08 p-cb2e19b764a62a143df717d4 (cited by lk-5a1874a9-333b-46fc-bd3d-f98ec5c0298d, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 13ter. De belastingplichtige die er overeenkomstig artikel 53, § 2bis, eerste lid, van het Wetboek toe gehouden is een gestructureerde elektronische factuur uit te reiken, reikt die factuur uit:
1° in overeenstemming met de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU zoals geconcretiseerd in het formaat Peppol BIS in de UBL-versie;
2° via het Peppol-transmissienetwerk.
In afwijking van het eerste lid en overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek, mag de in het eerste lid bedoelde belastingplichtige, mits akkoord tussen de betrokken partijen, een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en desgevallend op enigerlei andere digitale wijze dan via een in het eerste lid, 2°, bedoeld transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU.
```

### e-invoicing-royal-decree-2025-07-08 p-3524c84a6cabb8144b60d526 (cited by lk-5a1874a9-333b-46fc-bd3d-f98ec5c0298d, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-d7e5b888-c01e-4d13-b322-099301f2c4b0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 13quater. De in artikel 13ter, tweede lid, bedoelde belastingplichtige beschikt over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen overeenkomstig artikel 13ter, eerste lid.".
```

### e-invoicing-royal-decree-2025-07-08 p-4867f58bde16a3b16bc21d9e (cited by lk-5a1874a9-333b-46fc-bd3d-f98ec5c0298d, lk-61500d54-6e57-4df6-aa6c-2dab83479fec, lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 4.
<Opgeheven bij KB 2025-12-17/06, art. 11, 002; Inwerkingtreding : 01-01-2026>
```

### vat-royal-decree-44-annex-section-2-rubric-1 p-1b6287b534b2adc35978cdad (context by lk-61500d54-6e57-4df6-aa6c-2dab83479fec)

```text
Afdeling 2, I
(Actuele tekst, met ingang van 01.01.2026) [historiek]
AFDELING 2 :
FACTUREN EN ANDERE STUKKEN VOORZIEN DOOR OF KRACHTENS DE REGELGEVING
I.
Factuur en als zodanig geldend stuk
A.
Niet opgemaakt of uitgereikt binnen de termijn voorzien door of krachtens de regelgeving
Per factuur of als zodanig geldend stuk:
-
1ste overtreding: 50 EUR met een maximum van 500 EUR
-
2de overtreding: 125 EUR met een maximum van 1.250 EUR
-
volgende overtredingen: 250 EUR met een maximum van 5.000 EUR
B.
Voldoet niet aan een andere door of krachtens de regelgeving voorziene verplichting, de in de andere afdelingen bedoelde overtredingen uitgezonderd
Per factuur of als zodanig geldend stuk:
-
1ste overtreding
```

### vat-royal-decree-44-annex-section-2-rubric-1 p-02019e363946f3bd4bca5735 (cited by lk-61500d54-6e57-4df6-aa6c-2dab83479fec)

```text
*
Louter toevallig of doet geen afbreuk aan de belangen van de Schatkist: 25 EUR met een minimum van 50 EUR en een maximum van 250 EUR
*
Overige: 50 EUR met een maximum van 500 EUR
-
2de overtreding: 125 EUR met een maximum van 1.250 EUR
-
volgende overtredingen: 250 EUR met een maximum van 5.000 EUR
C.
Het niet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen
-
1ste overtreding: 1.500 EUR
-
2de overtreding: 3.000 EUR
-
volgende overtredingen: 5.000 EUR
Voor de toepassing van het eerste lid kan een inbreuk slechts als een tweede of volgende inbreuk worden beschouwd, wanneer deze inbreuk door de administratie is vastgesteld ten vroegste drie maanden nadat de vorige inbreuk die aanleiding gaf tot een administratieve geldboete, door de administratie is vastgesteld.
[Top]
Historiek van de wijzigingen
Bijlage, Afdeling 2, Rubriek I, met ingang van 01.01.2026 (actuele versie) [de rubriek werd aangevuld met de bepaling onder C) (Art. 5, KB 08.07.2025, B.S.14.07.2025, pg. 59264, Numac: 2025005169)]
```

### vat-royal-decree-44-annex-section-2-rubric-1 p-05193d274eb616811b6e5d2a (context by lk-61500d54-6e57-4df6-aa6c-2dab83479fec)

```text
Bijlage, Afdeling 2, Rubriek I, met ingang van 01.07.2012 [de rubriek werd ingevoerd (Art. 1, KB 09.07.2012, B.S. 17.07.2012)]
Afdeling 2, Rubriek I (actuele versie)
(De tekst van KB nr. 44 (2012), Bijlage, Afdeling 2, Rubriek I, werd aangevuld met de bepaling onder C) (Art. 5, KB 08.07.2025, B.S.14.07.2025, pg. 59264, Numac: 2025005169) met ingang van 01.01.2026 (Art. 6, KB 08.07.2025))
I.
Factuur en als zodanig geldend stuk
A.
Niet opgemaakt of uitgereikt binnen de termijn voorzien door of krachtens de regelgeving
Per factuur of als zodanig geldend stuk:
-
1ste overtreding: 50 EUR met een maximum van 500 EUR
-
2de overtreding: 125 EUR met een maximum van 1.250 EUR
-
volgende overtredingen: 250 EUR met een maximum van 5.000 EUR
B.
Voldoet niet aan een andere door of krachtens de regelgeving voorziene verplichting, de in de andere afdelingen bedoelde overtredingen uitgezonderd
Per factuur of als zodanig geldend stuk:
-
1ste overtreding
*
```

### e-invoicing-royal-decree-2025-07-08 p-086da93baca3684ce27ff62c (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Artikel 1. Dit koninklijk besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde.
```

### e-invoicing-royal-decree-2025-07-08 p-83555dafe009e9aae7826c73 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 2. Artikel 1, eerste lid, inleidende zin, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, vervangen bij koninklijk besluit van 19 december 2012 en gewijzigd bij koninklijk besluit van 18 december 2015, wordt vervangen als volgt:
"De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek : ".
```

### e-invoicing-royal-decree-2025-07-08 p-41f6ccd18aa15f7864c2368c (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 3. In hoofdstuk I van hetzelfde besluit, laatstelijk gewijzigd bij het koninklijk besluit van 15 december 2024, wordt een afdeling 6 ingevoegd die de artikelen 13ter en 13quater bevat, luidende:
"Afdeling 6. - Gestructureerde elektronische facturen
```

### vat-royal-decree-1-1992 p-df4126039c4e159c195e1fea (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Tekst
Eerste hoofdstuk. - [1 Facturering]1
----------
(1)<KB 2012-12-19/03, art. 1, 033; Inwerkingtreding : 01-01-2013>
Afdeling 1. [1 - Uit te reiken facturen en op te stellen stukken]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 2, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-a0031e0ab454b41e5ed8269e (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Artikel 1.[1 [4 De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek :]4
1° de leveringen :
a) van voor personen- of goederenvervoer bestemde nieuwe of tweedehandse landvoertuigen, voorzien van een motor met een cilinderinhoud van meer dan 48 kubieke centimeter of met een vermogen van meer dan 7,2 kilowatt, alsmede hun aanhangwagens, met inbegrip van de auto's voor dubbel gebruik en de kampeerwagens;
b) van jachten en plezierboten;
c) van vliegtuigen, watervliegtuigen, hefschroefvliegtuigen, zweefvliegtuigen, vrije of bestuurbare luchtballons en andere dergelijke luchtvaartuigen, ongeacht of ze zwaarder of lichter zijn dan de lucht, met of zonder motor;
2° de leveringen van goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
3° de in artikel 20, § 2, vermelde handelingen;
4° de leveringen van goederen en de diensten bestemd voor de oprichting van een gebouw bedoeld in artikel 64, § 4, van het Wetboek;
5° de verkopen op afbetaling en de huurkopen;
6° de leveringen die betrekking hebben op goederen die, gelet op de aard ervan, de wijze waarop zij worden aangeboden, de verkochte hoeveelheden of de toegepaste prijzen, kennelijk bestemd zijn voor een economisch gebruik, alsook de leveringen van goederen van de soort waarin de verkrijger handel drijft of die hij normaal bestemt voor de uitoefening van zijn economische activiteit;
7° de leveringen verricht in inrichtingen of op plaatsen die normaal niet toegankelijk zijn voor particulieren;
8° de leveringen verricht door voortbrengers- of grossiersbedrijven;
9° de leveringen van onderdelen, toebehoren en uitrustingsstukken voor de onder 1° vermelde goederen, alsook de werken, het wassen uitgezonderd, verricht aan deze goederen, met inbegrip van de levering van de goederen die worden verbruikt voor de uitvoering van deze werken, wanneer de prijs, met inbegrip van de belasting over de toegevoegde waarde, meer bedraagt dan 125 euro;
10° de verrichtingen van verhuizing of meubelbewaring en de bij die handelingen behorende prestaties;
11° de in artikel 42, § 3, eerste lid, 1° tot 8°, van het Wetboek bedoelde leveringen van goederen en diensten;
12° leveringen van beleggingsgoud, gedefinieerd in artikel 1, § 8, van het Wetboek, waarvan het bedrag meer dan 2.500 euro bedraagt, waaronder beleggingsgoud dat belichaamd is in certificaten voor toegewezen of niet-toegewezen goud of dat verhandeld wordt op goudrekeningen, en waaronder, in het bijzonder, goudleningen en swaps, die een eigendoms- of vorderingsrecht op beleggingsgoud belichamen, evenals voor handelingen betreffende beleggingsgoud bestaande in future- en termijncontracten die leiden tot de overdracht van een eigendoms- of vorderingsrecht met betrekking tot beleggingsgoud.]1
[3 In afwijking van het eerste lid, is de belastingplichtige bedoeld in artikel 50, § 4, van het Wetboek ervan ontheven een factuur uit te reiken voor de diensten die hij verricht.]3
----------
(1)<KB 2012-12-19/03, art. 3, 033; Inwerkingtreding : 01-01-2013>
(2)<KB 2015-12-18/13, art. 1, 042; Inwerkingtreding : 01-01-2016>
```

### vat-royal-decree-1-1992 p-abdad900221c584351f5d345 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
(3)<KB 2019-11-07/03, art. 1, 045; Inwerkingtreding : 05-12-2019>
(4)<KB 2025-07-08/02, art. 2, 054; Inwerkingtreding : 01-01-2026>
```

### vat-royal-decree-1-1992 p-2100b2b27bd83043d5e82ec8 (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 19.
<Opgeheven bij KB 2021-03-29/01, art. 1, 047; Inwerkingtreding : 10-04-2021>
```

### vat-royal-decree-1-1992 p-f8b1565de284a285ec7c2821 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 20.§ 1. [2 In afwijking van artikel 51, § 1, 1°, van het Wetboek, voldoet de medecontractant van de in België gevestigde belastingplichtige die één van de in paragraaf 2 bedoelde handelingen verricht, de over die handeling verschuldigde belasting, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte. Hij voldoet de belasting op de in paragraaf 4 bedoelde manier.
De overeenkomstig artikel 50, § 1, eerste lid, 1°, van het Wetboek voor btw-doeleinden geïdentificeerde medecontractant die niet gehouden is tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte, brengt de dienstverrichter ervan op de hoogte dat hij de in het eerste lid bedoelde voorwaarden niet vervult wanneer hij aan laatstgenoemde zijn btw-identificatienummer meedeelt overeenkomstig artikel 53quater, § 1, eerste lid, 1°, van het Wetboek.]2
§ 2. Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek.
Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn :
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw :
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen.
§ 3. [2 De door de in paragraaf 1 bedoelde dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, met betrekking tot de paragraaf 2 bedoelde handelingen, maken melding van het voorhanden zijn van de verschillende elementen die de toepassing van dit artikel rechtvaardigen en maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting, maar bevatten de volgende vermelding wanneer de afnemer de in paragraaf 1, tweede lid bedoelde informatie niet heeft verstrekt:
"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist.]2
§ 4. [3 De in paragraaf 1 bedoelde medecontractant neemt de over die handelingen verschuldigde belasting op in de aangifte met betrekking tot het tijdvak waarin de belasting opeisbaar wordt.]3
----------
(1)<KB 2012-12-19/03, art. 22, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-a7574ae21846d3b590af5bbc (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
(2)<KB 2022-10-26/04, art. 13, 049; Inwerkingtreding : 01-01-2023>
(3)<KB 2023-12-17/15, art. 2, 051; Inwerkingtreding : 01-01-2024>
```

### vat-royal-decree-1-1992 p-d6795ae1143340511547914e (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 2.[1 De belastingplichtige stelt een stuk en een kopie daarvan op voor de in artikel 39bis, eerste lid, 4°, van het Wetboek bedoelde leveringen van goederen.]1
----------
(1)<KB 2012-12-19/03, art. 4, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-2025-12-17 p-8327c79033a12f2ce2455064 (context by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 10. Artikel 1 van het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 20 februari 2004, wordt aangevuld met een lid, luidende:
"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.".
```

### vat-royal-decree-2025-12-17 p-1818cdd815e78e481c157441 (cited by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 11. Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven.
HOOFDSTUK 5. - Aangiftesysteem voor de uitvoer van goederen
```

### vat-royal-decree-2025-12-17 p-97d4ad30523fd3fb1f7690ea (context by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 12. Artikel 2 van het koninklijk besluit nr. 18 van 29 december 1992 met betrekking tot de vrijstellingen ten aanzien van de uitvoer van goederen en diensten naar een plaats buiten de Gemeenschap, op het stuk van de belasting over de toegevoegde waarde wordt vervangen als volgt:
"Art. 2. De verkoper die zich beroept op de in artikel 39, § 1, 1°, van het Wetboek bedoelde vrijstelling, neemt in de overeenkomstig de douanereglementering inzake uitvoer ingediende aangifte ten uitvoer een referentie op naar de verkoopfactuur of, bij ontstentenis van een verkoopfactuur, naar een verzendingsstuk met betrekking tot de uitgevoerde goederen dat alle gegevens van een verkoopfactuur bevat.
De in het eerste lid bedoelde verkoper legt op ieder verzoek van de ambtenaren van de administratie belast met douane en accijnzen, de factuur of het verzendingsstuk, bedoeld in het eerste lid, voor.".
```

### vat-royal-decree-2025-12-17 p-30443adcd3e7263ffa111c65 (context by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 32. Artikel 4 van het koninklijk besluit nr. 53 van 23 december 1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### vat-royal-decree-2025-12-17 p-5d92e9d8e6bb36917069d1f6 (cited by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026.
In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### vat-royal-decree-2025-12-17 p-48445c5e7dbca5a043e5a67a (context by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Art. 34. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2025121706
Naar boven
Naar boven
```

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Titel
2025009888
17 DECEMBER 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 31 december 2025
Nummer: 2025009888
bladzijde: 99208
Dossiernummer: 2025-12-17/06
Inwerkingtreding : 10 januari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969122905 1970031203 1970091501 1973062603 1987003130 1992003823 1992003826 1992003830 1994003760 2012003213 2018015734 2020041182 2024011567 2025005169 1969121005
```

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-d7e5b888-c01e-4d13-b322-099301f2c4b0)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### economic-law-code-2013 p-0a8552754d8e7984d3b5efc0 (context by lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0)

```text
Art. VI.87.[1 � 1. De [2 bijzondere raadgevende commissie]2 beveelt aan :
1� de schrapping of wijziging van bedingen en voorwaarden die haar kennelijk het evenwicht tussen de rechten en verplichtingen van de partijen lijken te verstoren, ten nadele van de consument;
2� de invoeging van vermeldingen, bedingen en voorwaarden die haar voor de voorlichting van de consument noodzakelijk lijken of waarvan de ontstentenis haar kennelijk het evenwicht tussen de rechten en verplichtingen van de partijen lijkt te verstoren, ten nadele van de consument;
3� de bedingen en voorwaarden zo op te stellen en op te maken dat de consument de betekenis en de draagwijdte ervan kan begrijpen.
Interprofessionele en bedrijfsgroeperingen of consumentenorganisaties kunnen de [2 bijzondere raadgevende commissie]2 om advies verzoeken over ontwerpen van bedingen of voorwaarden die in tekoopaanbiedingen en in verkopen van producten tussen ondernemingen en consumenten voorkomen.
� 2. In het raam van haar bevoegdheden stelt de [2 bijzondere raadgevende commissie]2 aan de minister wijzigingen in de wetten of verordeningen voor die haar wenselijk lijken.
� 3. De [2 bijzondere raadgevende commissie]2 stelt jaarlijks een verslag op over haar werkzaamheden en maakt dit verslag bekend. Dat verslag omvat onder meer de volledige tekst van de aanbevelingen en voorstellen die zij in de loop van het jaar gedaan heeft.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<KB 2017-12-13/13, art. 10, 055; Inwerkingtreding : 01-01-2018>
HOOFDSTUK 7. - [1 Bestelbon]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-9633cc39458e5ac7a79f5922 (cited by lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0)

```text
Art. VI.88. [1 Bij verkoop is elke onderneming verplicht een bestelbon af te geven wanneer de levering van het goed of de verlening van de dienst, of een deel daarvan, uitgesteld wordt en er door de consument een voorschot wordt betaald.
De gegevens van de bestelbon binden hem die de bon heeft opgemaakt, ongeacht algemene of bijzondere, andere of strijdige voorwaarden.
De Koning kan de vermeldingen vaststellen die op de bestelbon moeten voorkomen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 8. - [1 Bewijsstukken]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-cd624a594323484348e4f2e8 (context by lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0)

```text
Art. VI.89.[1 � 1. Elke onderneming die diensten verleent aan de consument is verplicht aan de consument die erom verzoekt, gratis een bewijsstuk af te geven. Deze verplichting vervalt indien de prijs van de dienst werd medegedeeld overeenkomstig artikel VI.3, � 2, of indien een bestek of factuur die de in paragraaf 2 genoemde vermeldingen bevat, wordt afgegeven.
Onder de toepassing van dit artikel vallen niet de overeenkomsten die onder de benaming "forfaitair bedrag" of onder enige andere gelijkwaardige benaming zijn aangegaan en die het verlenen van een dienst tot voorwerp hebben voor een vast totaalbedrag dat v��r de dienstverlening is overeengekomen en dat op deze dienst in zijn geheel betrekking heeft.
� 2. De Koning :
- bepaalt, hetzij op algemene wijze, hetzij voor de diensten of categorie�n van diensten die Hij aanwijst, de vermeldingen die op het bewijsstuk moeten voorkomen;
- kan de diensten of categorie�n van diensten die Hij aanwijst, ontheffen van de toepassing van deze afdeling;
- kan de goederen of categorie�n van goederen aanwijzen waarop deze afdeling van toepassing zal zijn;
- kan, in afwijking van paragraaf 1, voor de diensten of categorie�n van diensten die Hij bepaalt, de onderneming verplichten aan de consument gratis een bewijsstuk af te geven waarvan Hij de vermeldingen en de nadere regels bepaalt.
� 3. De besluiten uitgevaardigd met toepassing van paragraaf 2, vierde gedachtenstreep, worden door de minister onderworpen aan het advies van de [2 bijzondere raadgevende commissie Verbruik]2 en van de Hoge Raad voor de Zelfstandigen en de K.M.O. De minister bepaalt de redelijke termijn waarbinnen het advies moet verstrekt worden. Indien het advies niet verstrekt werd binnen de bepaalde termijn, is het niet meer vereist.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<KB 2017-12-13/14, art. 11,11�, 056; Inwerkingtreding : 01-01-2018>
```

### price-indication-order-form-royal-decree-1996-06-30 p-fccb047e2925b48aeefc69e7 (context by lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0)

```text
Art. 18. Alvorens een bestek opgesteld wordt, moet de consument ingelicht worden over de prijs van het bestek, tenzij dat kosteloos is.
HOOFDSTUK IV. - De bestelbon.
```

### price-indication-order-form-royal-decree-1996-06-30 p-b3548b807026874df61e4b5b (cited by lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0)

```text
Art. 19. De bestelbon vermeldt ondermeer :
1. de naam of de benaming, het adres en in voorkomend geval het inschrijvingsnummer van de verkoper in het handelsregister of in het ambachtsregister;
2. de datum en het volgnummer van die bon;
3. een beschrijving die een zekere identificatie van het produkt of de dienst mogelijk maakt;
4. de eenheidsprijs, de hoeveelheid en de totale prijs;
5. het bedrag van het betaalde voorschot;
6. het saldo;
7. de datum of termijn van de levering van het produkt of van het verlenen van de dienst;
8. de handtekening van de verkoper.
HOOFDSTUK V. - Slotbepalingen.
```

### price-indication-order-form-royal-decree-1996-06-30 p-2cfdf5687e519acd0c23b55f (context by lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0)

```text
Art. 20. Worden opgeheven :
1° het koninklijk besluit van 10 juli 1972 betreffende de prijsaanduiding gewijzigd door het koninklijk besluit van 30 januari 1975, met uitzondering van artikel 6;
2° het ministerieel besluit van 12 februari 1975 tot gedeeltelijke inwerkingtreding van het koninklijk besluit van 30 januari 1975 betreffende de prijs- en hoeveelheidsaanduiding, gewijzigd door de ministeriële besluiten van 19 januari 1975 en van 25 augustus 1975;
3° het koninklijk besluit van 22 januari 1976 betreffende de meervoudige prijsaanduiding van de te koop aangeboden produkten;
4° het koninklijk besluit van 29 januari 1979 betreffende de aanduiding van prijzen en tarieven in Belgische frank;
5° het koninklijk besluit van 27 februari 1991 betreffende de prijsaanduiding van de produkten die los of voorverpakt in variabele hoeveelheden worden verkocht.
```

### eea-joint-committee-decision-76-2011 p-877e7effb3fa9aea000dbd08 (context by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Alle besluiten onder „Besluiten waarvan de overeenkomstsluitende partijen goede nota nemen” en „Besluiten waarvan de overeenkomstsluitende partijen nota nemen” zijn achterhaald en dienen derhalve uit de Overeenkomst te worden geschrapt,
BESLUIT:
```

### eea-joint-committee-decision-76-2011 p-524a558205bc2f314b2c933c (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Artikel 1
Bijlage VI bij de Overeenkomst wordt gewijzigd overeenkomstig de bijlage bij dit besluit.
```

### eea-joint-committee-decision-76-2011 p-05f12fc28c6b8c5930d836c3 (context by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Artikel 2
De tekst van punt 5 („Administratieve Commissie voor de sociale zekerheid van migrerende werknemers”) van Protocol nr. 37 (met de in artikel 101 bedoelde lijst) bij de Overeenkomst wordt vervangen door:
„Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels (Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad).”.
```

### eea-joint-committee-decision-76-2011 p-e2dfdcc77986a7e470ce08cd (context by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Artikel 5
Dit besluit wordt bekendgemaakt in het EER-gedeelte van en in het EER-supplement bij het Publicatieblad van de Europese Unie.
Gedaan te Brussel, 1 juli 2011.
Voor het Gemengd Comité van de EER
De voorzitter
Kurt JÄGER
(1) PB L 277 van 22.10.2009, blz. 34.
(2) PB L 277 van 21.10.2010, blz. 46.
(3) PB L 166 van 30.4.2004, blz. 1.
(4) PB L 284 van 30.10.2009, blz. 43.
(5) PB L 284 van 30.10.2009, blz. 1.
(6) PB C 106 van 24.4.2010, blz. 1.
(7) PB C 106 van 24.4.2010, blz. 5.
(8) PB C 106 van 24.4.2010, blz. 9.
(9) PB C 106 van 24.4.2010, blz. 11.
(10) PB C 106 van 24.4.2010, blz. 13.
(11) PB C 106 van 24.4.2010, blz. 17.
(12) PB C 106 van 24.4.2010, blz. 21.
(13) PB C 106 van 24.4.2010, blz. 23.
(14) PB C 106 van 24.4.2010, blz. 26.
```

### eea-joint-committee-decision-76-2011 p-1aec6a282459b6e7b2c41acd (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
(15) PB C 106 van 24.4.2010, blz. 40.
(16) PB C 106 van 24.4.2010, blz. 42.
(17) PB C 106 van 24.4.2010, blz. 43.
(18) PB C 106 van 24.4.2010, blz. 45.
(19) PB C 106 van 24.4.2010, blz. 47.
(20) PB C 106 van 24.4.2010, blz. 49.
(21) PB C 106 van 24.4.2010, blz. 51.
(22) PB L 149 van 5.7.1971, blz. 2.
(23) PB L 74 van 27.3.1972, blz. 1.
(*1) Grondwettelijke vereisten aangegeven.
BIJLAGE
De tekst van bijlage VI bij de Overeenkomst komt als volgt te luiden:
„INLEIDING
Wanneer de in deze bijlage genoemde besluiten begrippen bevatten of betrekking hebben op procedures die specifiek zijn voor de rechtsorde van de Unie, zoals:
—
preambules;
—
degenen tot wie de communautaire besluiten zijn gericht;
—
verwijzingen naar gebieden of talen van de EU;
```

### eea-joint-committee-decision-76-2011 p-4f13175e8aaeb3139728361e (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
—
verwijzingen naar rechten en verplichtingen van lidstaten van de EU, hun overheidsorganen, ondernemingen of personen in relatie tot elkaar, en
—
verwijzingen naar informatie- en kennisgevingsprocedures;
is Protocol nr. 1 betreffende horizontale aanpassingen van toepassing, tenzij in deze bijlage anders is bepaald.
SECTORALE AANPASSINGEN
I.
In deze bijlage en onverminderd de bepalingen van Protocol nr. 1, omvat de in de genoemde besluiten voorkomende term „lidsta(a)t(en)”, behalve de lidstaten van de EU, tevens IJsland, Liechtenstein en Noorwegen.
II.
Bij de toepassing van de bepalingen van de in deze bijlage genoemde besluiten met het oog op deze Overeenkomst worden de rechten en plichten verleend aan de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels bij de Europese Commissie en de rechten en plichten verleend aan de Rekencommissie bij genoemde Administratieve Commissie overeenkomstig het bepaalde in deel VII van de Overeenkomst uitgeoefend door het Gemengd Comité van de EER.
I. ALGEMENE COÖRDINATIE VAN DE SOCIALE ZEKERHEID
BESLUITEN WAARNAAR WORDT VERWEZEN
1.
32004 R 0883: Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 166 van 30.4.2004, blz. 1), zoals gerectificeerd in PB L 200 van 7.6.2004, blz. 1 en PB L 204 van 4.8.2007, blz. 30, gewijzigd bij:
—
32009 R 0988: Verordening (EG) nr. 988/2009 van het Europees Parlement en de Raad van 16 september 2009 (PB L 284 van 30.10.2009, blz. 43).
Voor de toepassing van deze overeenkomst worden de bepalingen van Verordening (EG) nr. 883/2004 als volgt aangepast:
a)
aan artikel 87, lid 10, wordt de volgende alinea toegevoegd:
„Voor Liechtenstein gelden de bepalingen van artikel 65, lid 2, tweede zin, en artikel 65, lid 3, tweede zin, uiterlijk vanaf 1 mei 2012.”;
```

### eea-joint-committee-decision-76-2011 p-1f62866f2c7ce9484676c085 (context by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
b)
aan bijlage I, sectie I, wordt het volgende toegevoegd:
„IJSLAND
Voorschotten op de onderhoudsverplichtingen krachtens socialezekerheidswet nr. 100/2007.
LIECHTENSTEIN
Voorschotten op onderhoudsverplichtingen krachtens de wet van 21 juni 1989 inzake de toekenning van voorschotten op onderhoudsverplichtingen, als gewijzigd.
NOORWEGEN
Voorschotten op kinderbijslag krachtens wet nr. 2 van 17 februari 1989 inzake de voorschotten op kinderbijslag.”;
c)
aan bijlage I, sectie II, wordt het volgende toegevoegd:
„IJSLAND
Eenmalige uitkeringen in verband met de kosten van internationale adoptie, krachtens wet nr. 152/2006 inzake uitkeringen bij adoptie.
NOORWEGEN
Eenmalige uitkeringen bij geboorte krachtens de nationale wet op de sociale verzekering.
Eenmalige uitkeringen bij adoptie krachtens de nationale wet op de sociale verzekering.”;
d)
aan bijlage II wordt het volgende toegevoegd:
„IJSLAND — DENEMARKEN
```

### eea-joint-committee-decision-76-2011 p-c5672d8627fde45ac2640e08 (context by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
is van toepassing op alle gezinsleden die in dezelfde staat wonen.
2.
Op de personen die in Liechtenstein werken, maar er niet wonen en die op grond van punt 1, onder b), aangesloten zijn bij de wettelijke ziektekostenverzekering van hun woonland, alsmede op hun gezinsleden, is tijdens hun verblijf in Liechtenstein artikel 19 van de verordening van toepassing.
3.
Voor de toepassing van de artikelen 18, 19, 20 en 27 van de verordening in Liechtenstein draagt de bevoegde verzekeraar alle gefactureerde kosten.
4.
Wanneer een persoon op wie uit hoofde van titel II van de verordening de Liechtensteinse wettelijke bepalingen van toepassing zijn, uit hoofde van punt 1, onder b), bij de ziektekostenverzekering aangesloten is van een andere staat waarop deze overeenkomst van toepassing is, dan worden de kosten van verstrekkingen bij niet-arbeidsongevallen gelijkelijk verdeeld tussen het orgaan van de Liechtensteinse verzekering voor arbeidsongevallen, niet-arbeidsgebonden ongevallen en beroepsziekten, en het bevoegde orgaan van de ziektekostenverzekering van de andere staat, als er aanspraak kan worden gemaakt op verstrekkingen van beide organen. Wanneer er bij een arbeidsongeval, een ongeval op weg van of naar het werk, of bij een beroepsziekte, ook recht zou bestaan op prestaties van het orgaan van de ziektekostenverzekering van het woonland, dan worden deze kosten niettemin betaald door de Liechtensteinse verzekeraar tegen (arbeids)ongevallen en beroepsziekten.
NOORWEGEN
1.
De overgangsbepalingen van de Noorse wetgeving die leiden tot verkorting van het tijdvak van verzekering dat vereist wordt voor een volledig aanvullend pensioen voor personen die voor 1937 geboren zijn, zijn van toepassing op personen die onder de verordening vallen, mits zij na hun zestiende verjaardag en voor 1 januari 1967 gedurende het vereiste aantal jaren in Noorwegen hebben gewoond of daar in loondienst of als zelfstandige hebben gewerkt. Voor elk jaar dat de betrokkene vóór 1937 geboren is, dient dit één jaar te zijn.
2.
Iemand die krachtens de nationale wet op de sociale verzekering verzekerd is en verzekerde hulpbehoevende bejaarden, invaliden of zieken verzorgt, krijgt volgens bepaalde voorwaarden pensioenpunten voor dergelijke tijdvakken. Evenzo en onverminderd artikel 44 van Verordening (EG) nr. 987/2009 krijgt een persoon die kleine kinderen verzorgt pensioenpunten wanneer hij verblijft in een andere staat waarop deze verordening van toepassing is, mits de belanghebbende onder de Noorse arbeidswet ouderschapsverlof geniet.
3.
a)
Onverminderd artikel 6 hebben personen die geen betaald werk hebben verricht in een of meer EU-lidstaten of EVA-staten alleen recht op een Noors sociaal pensioen als zij ten minste drie jaar permanent in Noorwegen wonen of hebben gewoond, met inachtneming van de in de Noorse wetgeving bepaalde leeftijdsgrenzen.
b)
Bovengenoemde bepalingen zijn niet van toepassing op het recht op een Noors sociaal pensioen, verworven door gezinsleden van personen die in Noorwegen betaald werk verrichten of verricht hebben, of door studenten of hun gezinsleden.”.
VOORWAARDEN VOOR DE DEELNAME VAN EVA-STATEN AAN DE ADMINISTRATIEVE COMMISSIE VOOR DE COÖRDINATIE VAN DE SOCIALEZEKERHEIDSSTELSELS EN AAN DE TECHNISCHE COMMISSIE VOOR GEGEVENSVERWERKING EN DE REKENCOMMISSIE BIJ GENOEMDE ADMINISTRATIEVE COMMISSIE, OVEREENKOMSTIG ARTIKEL 101 VAN DE OVEREENKOMST:
IJsland, Liechtenstein en Noorwegen mogen elk een vertegenwoordiger met een adviserende stem (waarnemer) afvaardigen naar de vergaderingen van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels bij de Commissie en naar vergaderingen van de Technische Commissie voor gegevensverwerking en de Rekencommissie bij genoemde Administratieve Commissie.
2.
```

### eea-joint-committee-decision-76-2011 p-78d0b1f24d6aa61dcf2be2f3 (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
32009 R 0987: Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 284 van 30.10.2009, blz. 1).
Voor de toepassing van deze overeenkomst worden de bepalingen van Verordening (EG) nr. 987/2009 als volgt aangepast:
a)
aan bijlage 1 wordt het volgende toegevoegd:
„IJSLAND — DENEMARKEN
```

### eea-joint-committee-decision-76-2011 p-68441650c3e72169a0dffd37 (context by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Artikel 15 van het Noordse Verdrag betreffende de sociale zekerheid van 18 augustus 2003: Overeenkomst inzake het wederzijdse afzien van terugbetaling van kosten en uitgaven in de zin van de artikelen 36, 63 en 70 van Verordening (EEG) nr. 1408/71 (voor verstrekkingen in verband met ziekte, moederschap, arbeidsongevallen of beroepsziekten, en voor werkloosheidsuitkeringen) en artikel 105 van Verordening (EEG) nr. 574/72 (voor administratieve en medische controle).
IJSLAND — LUXEMBURG
Regeling van 30 november 2001 betreffende de terugbetaling van kosten van de sociale zekerheid.
IJSLAND — FINLAND
```

### eea-joint-committee-decision-76-2011 p-630111affda3be787499a7f6 (context by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels (5) dient in de Overeenkomst te worden opgenomen.
(6)
Besluit nr. A1 van 12 juni 2009 betreffende de instelling van een dialoog- en bemiddelingsprocedure met betrekking tot de geldigheid van documenten, het bepalen van de toepasselijke wetgeving en het verlenen van prestaties uit hoofde van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad (6) dient in de Overeenkomst te worden opgenomen.
(7)
Besluit nr. A2 van 12 juni 2009 betreffende de interpretatie van artikel 12 van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad inzake de wetgeving die van toepassing is op gedetacheerde werknemers en zelfstandigen die tijdelijk buiten de bevoegde lidstaat werken (7), dient in de Overeenkomst te worden opgenomen.
(8)
Besluit nr. E1 van 12 juni 2009 betreffende de praktische regelingen voor de overgangsperiode voor de elektronische uitwisseling van gegevens als bedoeld in artikel 4 van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad (8) dient in de Overeenkomst te worden opgenomen.
(9)
Besluit nr. F1 van 12 juni 2009 betreffende de interpretatie van artikel 68 van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad met betrekking tot prioriteitsregels bij samenloop van gezinsuitkeringen (9) dient in de Overeenkomst te worden opgenomen.
(10)
Besluit nr. H1 van 12 juni 2009 betreffende het kader voor de overgang van de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72 van de Raad naar de Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 van het Europees Parlement en de Raad en de toepassing van besluiten en aanbevelingen van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels (10) dient in de Overeenkomst te worden opgenomen.
(11)
Besluit nr. H2 van 12 juni 2009 betreffende de werkmethoden en de samenstelling van de Technische Commissie voor gegevensverwerking van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels (11) dient in de Overeenkomst te worden opgenomen.
(12)
Besluit nr. P1 van 12 juni 2009 betreffende de interpretatie van artikel 50, lid 4, artikel 58, en artikel 87, lid 5, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad voor de toekenning van invaliditeitsuitkeringen en ouderdoms- en nabestaandenpensioenen (12) dient in de Overeenkomst te worden opgenomen.
(13)
Besluit nr. S1 van 12 juni 2009 betreffende de Europese ziekteverzekeringskaart (13) dient in de Overeenkomst te worden opgenomen.
(14)
Besluit nr. S2 van 12 juni 2009 betreffende de technische specificaties voor de Europese ziekteverzekeringskaart (14) dient in de Overeenkomst te worden opgenomen.
(15)
```

### eea-joint-committee-decision-76-2011 p-f7466f32d9657b2031955a42 (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Besluit nr. S3 van 12 juni 2009 tot vaststelling van de verstrekkingen die onder artikel 19, lid 1, en artikel 27, lid 1, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad en artikel 25, onder A) 3, van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad vallen (15), dient in de Overeenkomst te worden opgenomen.
(16)
Besluit nr. U1 van 12 juni 2009 betreffende artikel 54, lid 3, van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad met betrekking tot verhoging van werkloosheidsuitkeringen wegens gezinsleden ten laste (16) dient in de Overeenkomst te worden opgenomen.
(17)
Besluit nr. U2 van 12 juni 2009 betreffende de werkingssfeer van artikel 65, lid 2, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad inzake het recht op werkloosheidsuitkeringen van volledig werklozen die geen grensarbeiders zijn en die tijdens het verrichten van hun laatste werkzaamheden, al dan niet in loondienst, op het grondgebied van een andere dan de bevoegde lidstaat woonden (17), dient in de Overeenkomst te worden opgenomen.
(18)
Besluit nr. U3 van 12 juni 2009 betreffende de draagwijdte van het begrip gedeeltelijke werkloosheid zoals dat van toepassing is op de in artikel 65, lid 1, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad bedoelde werklozen (18), dient in de Overeenkomst te worden opgenomen.
(19)
Aanbeveling nr. P1 van 12 juni 2009 betreffende de toepassing van de jurisprudentie in de zaak-Gottardo, volgens welke de voordelen van een bilaterale overeenkomst inzake sociale zekerheid tussen een lidstaat en een derde staat die voor de nationale werknemers bedoeld is, ook moeten worden toegekend aan de werknemers die onderdaan zijn van andere lidstaten (19), dient in de Overeenkomst te worden opgenomen.
(20)
Aanbeveling nr. U1 van 12 juni 2009 betreffende de wetgeving welke van toepassing is op werklozen die in deeltijd beroeps- of handelsactiviteiten verrichten op het grondgebied van een andere lidstaat dan die op het grondgebied waarvan zij wonen (20), dient in de Overeenkomst te worden opgenomen.
(21)
Aanbeveling nr. U2 van 12 juni 2009 betreffende de toepassing van artikel 64, lid 1, onder a), van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad op werklozen die hun echtgeno(o)t(e) of partner vergezellen die een beroepswerkzaamheid uitoefent in een andere dan de bevoegde staat (21), dient in de Overeenkomst te worden opgenomen.
(22)
Voor de goede werking van de Overeenkomst dient Protocol nr. 37 daarbij te worden uitgebreid met de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels, opgericht bij Verordening (EG) nr. 883/2004, en dienen in bijlage VI de procedures voor associatie met deze commissie en de daaraan verbonden organen te worden vastgesteld.
(23)
De in de Overeenkomst opgenomen Verordening (EEG) nr. 1408/71 van de Raad (22) wordt bij Verordening (EG) nr. 883/2004 ingetrokken en dient derhalve uit de Overeenkomst te worden geschrapt.
(24)
De in de Overeenkomst opgenomen Verordening (EEG) nr. 574/72 van de Raad (23) wordt met ingang van 1 mei 2010 bij Verordening (EG) nr. 987/2009 ingetrokken en dient derhalve uit de Overeenkomst te worden geschrapt.
(25)
```

### eea-joint-committee-decision-76-2011 p-cc3af708b4960f499bfb43d6 (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
6.10.2011
NL
Publicatieblad van de Europese Unie
L 262/33
BESLUIT VAN HET GEMENGD COMITÉ VAN DE EER
Nr. 76/2011
van 1 juli 2011
tot wijziging van bijlage VI (Sociale zekerheid) en Protocol nr. 37 bij de EER-overeenkomst
HET GEMENGD COMITÉ VAN DE EER,
Gezien de Overeenkomst betreffende de Europese Economische Ruimte, gewijzigd bij het Protocol tot aanpassing van de Overeenkomst betreffende de Europese Economische Ruimte, hierna „de Overeenkomst” genoemd, en met name de artikelen 98 en 101,
Overwegende hetgeen volgt:
(1)
Bijlage VI bij de Overeenkomst werd gewijzigd bij Besluit nr. 82/2009 van het Gemengd Comité van de EER van 3 juli 2009 (1).
(2)
Protocol nr. 37 bij de Overeenkomst werd gewijzigd bij Besluit nr. 92/2010 van het Gemengd Comité van de EER van 2 juli 2010 (2).
(3)
Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels (3), zoals gerectificeerd in PB L 200 van 7.6.2004, blz. 1, en PB L 204 van 4.8.2007, blz. 30, dient in de Overeenkomst te worden opgenomen.
(4)
Verordening (EG) nr. 988/2009 van het Europees Parlement en de Raad van 16 september 2009 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels, en tot vaststelling van de inhoud van de bijbehorende bijlagen (4) dient in de Overeenkomst te worden opgenomen.
(5)
```

### eea-joint-committee-decision-76-2011 p-e3f6fff19f1534d9e8dbb3de (context by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Artikel 3
De in het EER-supplement bij het Publicatieblad van de Europese Unie bekend te maken teksten van Verordening (EG) nr. 883/2004, zoals gerectificeerd in PB L 200 van 7.6.2004, blz. 1 en PB L 204 van 4.8.2007, blz. 30, Verordening (EG) nr. 987/2009, Verordening (EG) nr. 988/2009, Besluiten nrs. A1, A2, E1, F1, H1, H2, P1, S1, S2, S3, U1, U2 en U3 en Aanbevelingen nrs. P1, U1 en U2, in de IJslandse en de Noorse taal zijn authentiek.
```

### eea-joint-committee-decision-76-2011 p-9a2658698247537d84ff1620 (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec)

```text
Artikel 4
Dit besluit treedt in werking op de dag volgende op die van de laatste kennisgeving aan het Gemengd Comité van de EER zoals bedoeld in artikel 103, lid 1, van de Overeenkomst (*1).
```

### eea-constitutional-requirements-fulfilled-notice-2012-c-394-12 p-636cba52d3666b4c3a5c5250 (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec; excerpt; retrieve the complete passage with source.passages)

```text
<?xml version="1.0" encoding="UTF-8"?> <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
20.12.2012 | NL | Publicatieblad van de Europese Unie | C 394/27
Besluiten van het Gemengd Comité van de EER waarvoor aan de in artikel 103 van de EER-overeenkomst bedoelde grondwettelijke vereisten is voldaan
2012/C 394/12
Sedert maart 2000 wordt voor de besluiten van het Gemengd Comité van de EER in een voetnoot vermeld of voor de inwerkingtreding van deze besluiten door de overeenkomstsluitende partijen eerst aan grondwettelijke vereisten moet worden voldaan. Voor onderstaande besluiten werd aldus op het bestaan van dergelijke vereisten gewezen. De betrokken overeenkomstsluitende partijen hebben thans de andere overeenkomstsluitende partijen in kennis gesteld van de afronding van hun interne procedures. De datum van inwerkingtreding van de besluiten wordt hieronder vermeld.
Nummer besluit | Datum goedkeuring | Publicatiegegevens | In de EER-overeenkomst opgenomen wetgeving | Datum inwerkingtreding
132/2007 | 26.10.2007 | 10.4.2008 PB L 100, blz. 1 EER-supplement nr. 19, blz. 1 | Verordening (EG) nr. 1792/2006 van de Commissie van 23 oktober 2006 tot aanpassing van bepaalde verordeningen, beschikkingen en besluiten op het gebied van het vrije verkeer van goederen en personen, het mededingingsbeleid, de landbouw (veterinaire en fytosanitaire wetgeving), de visserij, het vervoersbeleid, de belastingen, de statistiek, het sociale beleid en de werkgelegenheid, het milieu, de douane-unie en externe betrekkingen, in verband met de toetreding van Bulgarije en Roemenië Verordening (EG) nr. 1791/2006 van de Raad van 20 november 2006 tot aanpassing van bepaalde verordeningen, besluiten en beschikkingen op het gebied van vrij verkeer van goederen, vrij verkeer van personen, vennootschapsrecht, mededingingsbeleid, landbouw (met inbegrip van veterinaire en fytosanitaire wetgeving), vervoersbeleid, belastingen, statistieken, energie, milieu, samenwerking op het gebied van justitie en binnenlandse zaken, douane-unie, externe betrekkingen, gemeenschappelijk buitenlands en veiligheidsbeleid en instellingen, in verband met de toetreding van Bulgarije en Roemenië Verordening (EG) nr. 2016/2006 van de Commissie van 19 december 2006 tot aanpassing van verscheidene verordeningen betreffende de wijnmarkt in verband met de toetreding van Bulgarije en Roemenië tot de Eu
[... 15320 characters after]
```

### eea-constitutional-requirements-fulfilled-notice-2012-c-394-12 p-f8d877208da58291d34dcdf1 (cited by lk-f239fd15-b5ab-4a70-9dc7-3ca8a3c8eaec; excerpt; retrieve the complete passage with source.passages)

```text
76/2011 | 1.7.2011 | 6.10.2011 PB L 262, blz. 33 EER-supplement nr. 54, blz. 46 | Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels Verordening (EG) nr. 988/2009 van het Europees Parlement en de Raad van 16 september 2009 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels, en tot vaststelling van de inhoud van de bijbehorende bijlagen Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels Besluit nr. A1 van 12 juni 2009 betreffende de instelling van een dialoog- en bemiddelingsprocedure met betrekking tot de geldigheid van documenten, het bepalen van de toepasselijke wetgeving en het verlenen van prestaties uit hoofde van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad Besluit nr. A2 van 12 juni 2009 betreffende de interpretatie van artikel 12 van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad inzake de wetgeving die van toepassing is op gedetacheerde werknemers en zelfstandigen die tijdelijk buiten de bevoegde lidstaat werken Besluit nr. E1 van 12 juni 2009 betreffende de praktische regelingen voor de overgangsperiode voor de elektronische uitwisseling van gegevens als bedoeld in artikel 4 van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad 
[... 1756 characters]
kloosheidsuitkeringen wegens gezinsleden ten laste Besluit nr. U2 van 12 juni 2009 betreffende de werkingssfeer van artikel 65, lid 2, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad inzake het recht op werkloosheidsuitkeringen van volledig werklozen die geen grensarbeiders zijn en die tijdens het verrichten van hun laatste werkzaamheden, al dan niet in loondienst, op het grondgebied van een andere dan de bevoegde lidstaat woonden Besluit nr. U3 van 12 juni 2009 betreffende de draagwijdte van het begrip gedeeltelijke werkloosheid zoals dat van toepassing is op de in artikel 65, lid 1, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad bedoelde werklozen Aanbeveling nr. P1 van 12 juni 2009 betreffende de toepassing van de jurisprudentie in de zaak-Gottardo, volgens welke de voordelen van een bilaterale overeenkomst inzake sociale zekerheid tussen een lidstaat en een derde staat die voor de nationale werknemers bedoeld is, ook moeten worden toegekend aan de werknemers die onderdaan zijn van andere lidstaten Aanbeveling nr. U1 van 12 juni 2009 betreffende de wetgeving welke van toepassing is op werklozen die in deeltijd beroeps- of handelsactiviteiten verrichten op het grondgebied van een andere lidstaat dan die op het grondgebied waarvan zij wonen Aanbeveling nr. U2 van 12 juni 2009 betreffende de toepassing van artikel 64, lid 1, onder a), van Verordening (EG) nr. 883/2004 op werklozen die hun echtgeno(o)t(e) of partner vergezellen die een beroepswerkzaamheid uitoefent in een andere dan de bevoegde staat | 1.6.2012
83/2011 | 1.7.2011 | 6.10.2011 PB L 262, blz. 54 EER-supplement nr. 54, blz. 68 | Verordening (EG) nr. 1150/2009 van de Commissie van 10 november 2009 tot wijziging van Verordening (EG) nr. 1564/2005 wat betreft de standaardformulieren voor de bekendmaking van aankondigingen in het kader van overheidsopdrachten overeenkomstig de Richtlijnen 89/665/EEG en 92/13/EEG van de Raad Verordening (EG) nr. 1177/2009 van de Commissie van 30 november 2009 tot wijziging van de Richtlijnen 2004/17/EG, 2004/18/EG en 2009/81/EG van het Europees Parlement en de Raad wat betreft hun toepassingsdrempels inzake de procedures voor het plaatsen van opdrachten Richtlijn 2007/66/EG van het Europees Parlement en de Raad van 11 december 2007 tot wijziging van de Richtlijnen 89/665/EEG en 92/13/EEG van de Raad met betrekking tot de verhoging van de doeltreffendheid van de beroepsprocedures inzake het plaatsen van overheidsopdrachten | 1.11.2012
85/2011 | 1.7.2011 | 6.10.2011 PB L 262, blz. 57 EER-supplement nr. 54, blz. 71 | Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen | 1.11.2012
97/2011 | 30.9.2011 | 1.12.2011 PB L 318, blz. 35 EER-supplement nr. 65, blz. 7 | Besluit 2010/425/EU van de Commissie van 28 juli 2010 tot wijziging van Beschikking 2009/767/EG wat betreft het opstellen, bijwerken en publiceren van vertrouwenslijsten van certificatiedienstverleners die onder toezicht staan of zijn geaccr
[... 6609 characters after]
```

