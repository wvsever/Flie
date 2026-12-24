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
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-30307aa3-155e-42b8-aecf-b52f212697e0

- inputSha256: `92638b9855c1b7a54199eabd6186faa35956728c3241850725e0d0e3d6429b52`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c1e867213a6a4b2897152894 (context), flemish-vlarem-ii-1995/p-f4479e4d1bd332b9c636c2ea (cited), flemish-vlarem-ii-1995/p-db3f60af493a6444c6573ef5 (context), flemish-vlarem-ii-1995/p-0d14201849589d34d5902ecc (context), flemish-vlarem-ii-1995/p-6d955f18dd8a3486c41e54da (cited), flemish-vlarem-ii-1995/p-9d5b8db765e4625fdbbf4195 (cited), flemish-vlarem-ii-1995/p-c0ebbb91eeef8868e78c4a0b (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-7b7d59c9bc4c308dcc9379fb (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-1ae450f7aacb3d9786fd9473 (cited), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-5fed1e84ae23034b34f2798d (cited), flemish-vlarem-ii-1995/p-13425bd33f9607c34f93a1eb (context), flemish-vlarem-ii-1995/p-6b2a4070f280e8cbac16ed84 (cited), flemish-vlarem-ii-1995/p-3f2c53b2bd5e63a355cdf2ec (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-2c70b77fd2076f40bbceebdf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-30307aa3-155e-42b8-aecf-b52f212697e0","kind":"prohibition","title":"VLAREM II art. 5.38.0.3 § 4 (version from 1 October 2019), classified explosives installations (rubric 38, chapter 5.38): storing other easily combustible materials, or products bearing hazard pictogram GHS01 or GHS02 under the CLP Regulation, in rooms where explosives are stored is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4479e4d1bd332b9c636c2ea","versionStart":"2019-10-01","quote":"§ 4. Het opslaan van andere gemakkelijk brandbare materialen of producten gekenmerkt door het gevarenpictogram GHS01 of GHS02 volgens de CLP-verordening, in lokalen waarin springstoffen worden opgeslagen is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d955f18dd8a3486c41e54da","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrich­tin­gen bedoeld in rubriek 38 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d5b8db765e4625fdbbf4195","quote":"§ 2. De bepalingen van dit hoofdstuk laten onverlet de regle­mentaire bepalin­gen ter uitvoering van de wet van 28 mei 1956 betreffende de ontplof­bare en voor deflag­ra­tie vatbare stoffen en mengsels en de daar­mee gela­den tuigen."},{"id":"e4","sourceId":"flemish-vlarem-ii-explosives-amendment-decree-2026-09-11","passageId":"p-1ae450f7aacb3d9786fd9473","versionStart":"2026-11-03","quote":"38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 |"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b2a4070f280e8cbac16ed84","versionStart":"2019-10-01","quote":"ART. 5.38.0.3. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-explosives-amendment-decree-2026-09-11","passageId":"p-5fed1e84ae23034b34f2798d","versionStart":"2026-11-03","quote":"Dit besluit treedt in werking op 3 november 2026."}],"actor":{"text":"The operator of an installation classified under rubric 38, and anyone storing materials in its explosives storage rooms (the ban is impersonal).","evidenceIds":["e1","e2"]},"action":{"text":"Do not store other easily combustible materials, or products bearing hazard pictogram GHS01 or GHS02, in rooms where explosives are stored.","evidenceIds":["e1"]},"conditions":[{"text":"Rooms where explosives are stored.","evidenceIds":["e1"]},{"text":"Scope: chapter 5.38 applies to installations in rubric 38 of the classification list (art. 5.38.0.1 § 1) and leaves the regulations implementing the law of 28 May 1956 on explosive and deflagrable substances and mixtures intact (art. 5.38.0.1 § 2).","evidenceIds":["e2","e3"]},{"text":"Rubric 38.1, as replaced from 3 November 2026 by art. 1 of the Flemish government decree of 11 September 2026: installations for preparing, handling or processing explosives, including recovery or destruction of explosive substances, class 1, except workshops of gunsmiths and other retailers for loading hunting cartridges and rooms for making and reloading ammunition for own use or traditional or historical shooting.","evidenceIds":["e4"]}],"limitations":["Force: read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995), whose table of contents lists art. 5.38.0.3 from 1 October 2019 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) holds the same wording. Art. 5.38.0.1 carries no version date in the archive. The archived decree of 11 September 2026 on explosives (in force 3 November 2026) replaces only rubric 38.1 of annex 1 and does not amend chapter 5.38; the VLAREM II amending decrees of 12 September 2025 and 1 October 2026 do not touch art. 5.38.0.3. The authentic Gazette text was not compared.","Not archived: the other rows of rubric 38 (in particular any rubric for storing explosives) and the federal rules under the law of 28 May 1956; whether a contractor's store of explosives is a rubric 38 installation, and what the federal rules add, is unknown. No exception, permit derogation or transitional rule for existing installations is written in art. 5.38.0.3, and none was found in chapter 5.38 as archived (arts. 5.38.0.1 to 5.38.0.3 read).","Reading: 'andere gemakkelijk brandbare materialen of producten gekenmerkt door het gevarenpictogram GHS01 of GHS02' is rendered as other easily combustible materials, and products bearing GHS01 or GHS02; the text can also be read as requiring the pictogram for both materials and products. 'Andere' excludes the explosives stored there.","For Flie: an office checklist for an explosives store could mention this rule; Flie must not claim compliance.","LR5 improvement 2026-12-15: split from the compound record lk-143e0c48-1a25-49c4-92e3-b5d1f48dad00 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found its four prohibitions of art. 5.38.0.3 §§ 1 to 4 have different room scopes and addressees; this record states only the ban on storing other easily combustible materials or GHS01/GHS02 products (§ 4); the title and action now render § 4 precisely (reviewer minor findings). The chapter scope of art. 5.38.0.1 and the rubric 38.1 wording from 3 November 2026 were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-143e0c48-1a25-49c4-92e3-b5d1f48dad00","evidenceIds":["e1"],"note":"Storage part of the compound record. e1 repeats the original's e4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e4","e6"],"note":"Latest start among the parts: classification rubric 38.1, quoted for the scope, was replaced from 3 November 2026 (Flemish government decree of 11 September 2026, art. 2). VLAREM II art. 5.38.0.3 itself has stood in this wording since 1 October 2019, so for the main rule the date is later than strictly necessary. The Codex shows no start date for the scope article 5.38.0.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc

- inputSha256: `81aa241011e8bfa852446a33b8b086c8ceccc8fe6f45a7dc287f4676232ea8af`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a18d37738d655e332f8a2a0e (context), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (cited), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (context), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-dc59f818ffe4d33768c3e587 (context), flemish-vlarem-ii-1995/p-e8071f2906cef81ba7627fb7 (cited), flemish-vlarem-ii-1995/p-0c9eb4e9cc72106238b48d0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc","kind":"reference","title":"VLAREM II art. 5.17.3.2.11 (stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): subsection 5.16.4.2 (portable containers) applies to the portable containers present or stored in the installation; that subsection prohibits filling portable gas containers above the permitted load or when they do not meet the product rules that apply to them (art. 5.16.4.2.1) and has acetylene cylinders placed under a canopy or roof immediately after filling (art. 5.16.4.2.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2baa2427b24a0171c9ae06fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.11. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2baa2427b24a0171c9ae06fb","versionStart":"2015-06-01","quote":"Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;\n2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8071f2906cef81ba7627fb7","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van subafdeling 5.17.3.2 worden de acetyleengasflessen in de periode onmiddellijk volgend op het vullen, geplaatst onder een luifel of afdak teneinde ze te vrijwaren van de inwerking van zonnestralen."}],"actor":{"text":"The operator of an installation of rubric 17.1.2.1.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Applies subsection 5.16.4.2 to the portable containers present or stored in the installation.","evidenceIds":["e2"]},"conditions":[{"text":"Art. 5.16.4.2.1: portable containers filled or to be filled with compressed, liquefied or dissolved gases may not be filled above the permitted load, nor filled if they do not meet the product rules that apply to them.","evidenceIds":["e5"]},{"text":"Art. 5.16.4.2.2 (version from 1 June 2015): without prejudice to subsection 5.17.3.2, acetylene cylinders are placed under a canopy or roof in the period immediately after filling, to protect them from the sun.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 June 2015; art. 5.16.4.2.1 has no start date in the archived text.","evidenceIds":["e1","e5"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.11 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2; art. 3.2.3.3 and 3.2.3.2 (CLP adaptation of existing storage) are the only transitional rules identified, and whether they reach this article for a given store stays unknown.","Cross-reference record: the substance is in subsection 5.16.4.2, which has no record of its own in the archive set; the two articles of that subsection were read here and summarised. The rules mainly bear on whoever fills containers; for a store operator that does not fill cylinders the practical effect is limited, but the text does not say so.","For Flie: a depot's gas-cylinder store could carry a short office-configured safety note (no smoking, no open flame, staff only), off by default on worker screens; it is advice, not a rule, and Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564, which joined arts. 5.17.3.2.9 to 5.17.3.2.11 with mixed actors and stated the zone 2 rule for all electrical appliances; this record states art. 5.17.3.2.11 only. The original keeps its text and history.","Research packages rq-ae972fa64189d2e143722ade5af75d27 and rq-945dde36ae829df9afa1fb0ad0b2cccd (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564","evidenceIds":["e1","e2"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e6"],"note":"Start of the archived versions of VLAREM II arts. 5.17.3.2.11 and 5.16.4.2.2. The Codex shows no start date for art. 5.16.4.2.1, which is quoted in summary only. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6

- inputSha256: `9368a24882a94c5002ac8a599d3c7a12585c783a044d91a8d4e27ab946fa2e11`
- dependencyDigests: `{"lk-2f6c7146-471c-40f7-97d3-829e1a202221": "0ee8812502d371cedeff466303b49ab4f488c20ec250b42fc248fe85cd120a81", "lk-c8161a3e-6097-48f2-97fb-5debf126d4bc": "61e96cb766754fafc71ef814f1d27932ba0b8019472a2c2c90423e4dc096e560"}`
- passages: flemish-vlarem-ii-1995/p-2463ac3168a47ab8a3d703d1 (context), flemish-vlarem-ii-1995/p-b983a99f96f889cdfc0c4065 (cited), flemish-vlarem-ii-1995/p-f336528adab68e8ff9f9ef8a (cited), flemish-vlarem-ii-1995/p-a1e6cc5cbfe733793b75a4e3 (cited), flemish-vlarem-ii-1995/p-613f2109681f85d9a4a0f22a (cited), flemish-vlarem-ii-1995/p-9ccef12808aba448902c4ced (context), flemish-vlarem-ii-1995/p-1ba9f9e5ad6c1e3d257ebee9 (cited), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-d7bb7622496979dfc4c63119 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-691f6a9b1154ac250f77b9fa (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-e3e01938b5fe3a1c359a0a06 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-10fad79515353d4647bd3442 (context), flemish-vlarem-ii-1995/p-a98b71a80a05bbbdf036b7f4 (context), flemish-vlarem-ii-1995/p-e2042a097737732c06c73415 (cited), flemish-vlarem-ii-1995/p-09e0b96e0388221e54efb36e (context), flemish-vlarem-ii-1995/p-a1642a97111fc44b1195a540 (context), flemish-vlarem-ii-1995/p-cae31b858a531cfc312ddef3 (cited), flemish-vlarem-ii-1995/p-a977df353f32fb392cca35ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6","kind":"threshold","title":"VLAREM II art. 5.17.2.4 §§ 1 to 3 and 5 (from 23 February 2017) with table A of annex 5.17.1, aerosol stores of rubric 17.1.1: minimum separation distances apply between a storage zone of each aerosol group and the other elements of annex 5.17.1, the largest applicable distance counting, for example 3 / 5 / 7.5 m from the property boundary for group 1 by net content; a safety screen may reduce the distances measured around it, and the permit may derogate on a safety report or risk analysis; for stores permitted on 1 June 2015 the article applies from 1 June 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b983a99f96f889cdfc0c4065","versionStart":"2017-02-23","quote":"ART. 5.17.2.4. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f336528adab68e8ff9f9ef8a","versionStart":"2017-02-23","quote":"§1. Tussen een stockeringszone voor aerosolen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.2.1, §2, enerzijds en de overige elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, zoals in bijlage 5.17.1 aangegeven."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a1e6cc5cbfe733793b75a4e3","versionStart":"2017-02-23","quote":"§2 De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in bijlage 5.17.1."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613f2109681f85d9a4a0f22a","versionStart":"2017-02-23","quote":"§3. De scheidingsafstanden, vermeld in bijlage 5.17.1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm gemeten wordt, tussen de beschouwde stockeringszone en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de minimale scheidingafstanden, vermeld in bijlage 5.17.1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613f2109681f85d9a4a0f22a","versionStart":"2017-02-23","quote":"Voor de open opslagplaatsen tot en met een netto inhoud van 10.000 l volstaat een dicht en onbrandbaar scherm."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ba9f9e5ad6c1e3d257ebee9","versionStart":"2017-02-23","quote":"§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-691f6a9b1154ac250f77b9fa","versionId":"1255941","versionStart":"2015-06-01","quote":"A. Scheidingsafstanden voor opslagplaatsen voor aerosolen\nAfstand | groep 1 | groep 2 | groep 3 | groep 4\nlimieten eigendom | 1) 3 | 7,5 | 2 | 2\nlimieten eigendom | 2) 5 | 7,5 | 2 | 2\nlimieten eigendom | 3) 7,5 | 7,5 | 2 | 2\nlokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2\nlokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2\nlokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-691f6a9b1154ac250f77b9fa","versionId":"1255941","versionStart":"2015-06-01","quote":"Opslag van gevaarlijke gassen in verplaatsbare recipiënten | 2 | 2 | 2 | 2"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-e3e01938b5fe3a1c359a0a06","versionId":"1255941","versionStart":"2015-06-01","quote":"· de onder 1) vermelde minimumafstand geldt voor opslagcapaciteiten tot en met 3.000 l;\n· de onder 2) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 3.000 l tot en met 10.000 l;\n· de onder 3) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 10.000 l.\nDe voormelde opslagcapaciteiten betreffen de netto-inhouden van de aerosolen van de groep of de subgroep en niet van het totaal van de opgeslagen aerosolen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cae31b858a531cfc312ddef3","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst."}],"actor":{"text":"The operator of an aerosol store classified in rubric 17.1.1.","evidenceIds":["e11","e2"]},"action":{"text":"Keep the minimum separation distance of annex 5.17.1 between each aerosol storage zone of a given group and the other elements named in that annex, using the largest applicable distance.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Scope: section 5.17.2 applies to installations classified in rubric 17.1.1 (stores of aerosols bearing at least one hazard pictogram, combined net content from 300 l; see lk-2f6c7146-471c-40f7-97d3-829e1a202221).","evidenceIds":["e11"]},{"text":"Distances depend on the aerosol group of art. 5.17.2.1 § 2 and, for groups with banded values, on the net content of that group or subgroup, not on the total stored.","evidenceIds":["e2","e9"]}],"exceptions":[{"text":"A safety screen may reduce the distances, provided the distance measured horizontally around the screen equals at least the minimum distance; the screen is masonry at least 18 cm thick, concrete at least 10 cm thick or another material of equivalent fire resistance; for open stores up to 10,000 l net content a closed non-combustible screen suffices.","evidenceIds":["e4","e5"]},{"text":"The environmental permit may derogate from the minimum separation distances on the basis of the safety report or a risk analysis by a safety-report (VR) expert.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 23 February 2017. Art. 5.17.2.5 (from 1 June 2015): for installations whose aerosol storage was permitted on 1 June 2015, art. 5.17.2.4 (and art. 5.17.2.3 § 3) apply from 1 June 2018; that date has passed.","evidenceIds":["e1","e10"]}],"quantities":[{"text":"Table A of annex 5.17.1 (bands per group by net content: 1) up to 3,000 l, 2) over 3,000 l up to 10,000 l, 3) over 10,000 l): property boundary group 1 3 / 5 / 7.5 m, group 2 7.5 m, groups 3 and 4 2 m; rooms without an open-fire ban group 1 3 / 5 / 7.5 m, group 2 7.5 m, group 3 5 m, group 4 2 m; stores of dangerous gases in portable containers 2 m for every group.","evidenceIds":["e7","e8","e9"]}],"limitations":["Force: the Codex Vlaanderen consolidation on 9 December 2026 shows art. 5.17.2.1, 5.17.2.2 and 5.17.2.5 (from 1 June 2015), art. 5.17.2.4 (from 23 February 2017) and annex 5.17.1 (from 1 June 2015) as current, with no later or future version; the Official Gazette decrees behind these versions are not archived. None of the saved amending decrees of 12 September 2025 and 1 October 2026 amends these articles. Annex 1 (rubric 17.1.1) is quoted in the version from 3 November 2026 (version ID 1553166), where the industrial-emissions decree only added code M2 to the class 1 row and removed the annual-report column.","Annex 5.17.1 is cited from its own Codex article version (flemish-vlarem-ii-annex-5-17-1-2015-06-01, version ID 1255941); its rows on combustible materials, GHS02 and GHS03 storage and oxygen and hydrogen tanks were read and not quoted, and the cells are read by the column order of the header row. Art. 5.17.2.4 § 4 (storage zones marked by walls, screens, floor markings, chains or fixed barriers at 1 m height) is a separate rule and not stated here.","For Flie: at most an advisory note on a depot's material store; no worker-screen rule.","LR5 improvement 2026-12-15: split from the compound record lk-252b781d-e992-47f0-a5d8-201f9ad1a263 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of section 5.17.2 (arts. 5.17.2.1, 5.17.2.2, 5.17.2.4 and 5.17.2.5 and rubric 17.1.1); this record states only the separation distances with their screen reduction, permit derogation and transition (art. 5.17.2.4 §§ 1 to 3 and 5 with art. 5.17.2.5). The safety-screen reduction and the permit derogation were added from the binding text (reviewer minor finding).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-252b781d-e992-47f0-a5d8-201f9ad1a263","evidenceIds":["e2","e3","e7"],"note":"Separation-distance part of the compound record. e1, e2, e3, e7, e8, e9, e10, e11 repeat the original's e14, e15, e16, e17, e18, e19, e13, e2."},{"type":"DEPENDS_ON","target":"lk-2f6c7146-471c-40f7-97d3-829e1a202221","evidenceIds":["e11"],"note":"The rule binds only stores classified in rubric 17.1.1."},{"type":"DEPENDS_ON","target":"lk-c8161a3e-6097-48f2-97fb-5debf126d4bc","evidenceIds":["e2"],"note":"Distances are set per aerosol group of art. 5.17.2.1 § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-06-01","evidenceIds":["e10","e1","e2"],"note":"Latest start among the parts: for stores whose aerosol storage was permitted on 1 June 2015, the distances of VLAREM II art. 5.17.2.4 apply from 1 June 2018 (art. 5.17.2.5). For other stores this wording already applies from 23 February 2017, so for them the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3528d15b-a00e-4345-9908-3b3cf410626b

- inputSha256: `ccf8ad6b578bc8e4571757076dbe82b85d35052830c4912b6883cfc7ca707885`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3528d15b-a00e-4345-9908-3b3cf410626b","kind":"definition","title":"VLAREM II art. 6.13.1.1 (Part 6, non-classified installations; chapter 6.13 from 12 December 2022): chapter 6.13 on non-classified electrical equipment and electricity-storage installations applies to mobile transformers of 100 kVA or more placed on a building site for actual building, demolition or road works, other transformers of 100 kVA to 1,000 kVA, fixed batteries whose capacity (Ah) times terminal voltage (V) exceeds 10,000, fixed charging installations above 10 kW total installed power, and fixed engines below 1 MW nominal thermal input running fewer than 100 hours a calendar year that drive emergency generators or fire-water pumps","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:\n1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;\n3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;\n4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;\n5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"ART 6.13.1.1. (vanaf 2022-12-12)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"Whoever operates an installation listed in art. 6.13.1.1, including a construction company with a mobile site transformer or a charging installation.","evidenceIds":["e1"]},"action":{"text":"Defines the installations to which chapter 6.13 applies.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Covered installations: 1° mobile transformers of individual nominal power of 100 kVA or more placed on a building site for actual building, demolition or road works; 2° other transformers of 100 kVA to 1,000 kVA; 3° fixed batteries with capacity (Ah) x terminal voltage (V) above 10,000; 4° fixed charging installations (charging points and the like) above 10 kW total installed power, for batteries whether or not part of a vehicle; 5° fixed engines below 1 MW nominal thermal input, under 100 operating hours per calendar year, driving emergency generators or fire-water pumps.","evidenceIds":["e1"]},{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations; chapter 6.13 is headed non-classified electrical equipment and non-classified installations for storing electricity. Part 6 conditions apply generally unless otherwise provided (art. 6.1.0.1).","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"Thresholds: 100 kVA (mobile site transformers), 100 to 1,000 kVA (other transformers), 10,000 Ah x V (batteries), 10 kW (charging), below 1 MW and fewer than 100 hours a calendar year (engines).","evidenceIds":["e1"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force 12 December 2022 (as the archived table of contents notes); the articles carry no end date. Later amendments and the Official Gazette text were not verified.","Boundary: chapter 6 concerns installations that are not classified; transformers, batteries, charging installations and engines above the thresholds of rubric 12 are classified and follow chapter 5.12 (see lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7 on rubrics 12.1 and 12.2). The exact boundary for a given installation was not verified.","Section 6.13.2 (art. 6.13.2.1) applies only to installations 1° to 4°; its rules are in other records (for example lk-52c91f99, lk-56bae9d2, lk-ac6b03ad).","No transitional rule for existing installations is written in chapter 6.13, section 6.13.1.","For Flie: an office checklist could note that a mobile site transformer of 100 kVA or more brings chapter 6.13; Flie must not classify installations.","LR5 improvement 2026-12-15: split from the compound record lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of chapter 6.13, section 6.13.1 (arts. 6.13.1.1 to 6.13.1.5); this record states only the scope of chapter 6.13 (art. 6.13.1.1). The Part 6 heading (non-classified installations) is now stated (reviewer minor finding).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9","evidenceIds":["e1"],"note":"Scope part of the compound record, which was typed 'definition'. e1 repeats the original's e1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e5","e6","e1"],"note":"Start of the archived version of VLAREM II art. 6.13.1.1: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb

- inputSha256: `6a634533e172f42a52b10996081ab98c42ebdb4fdf75a60237d19158d7a702c3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e061048d245091fd77265e80 (context), flemish-vlarem-ii-1995/p-d73e7686a3c03e67cd8bbc35 (cited), flemish-vlarem-ii-1995/p-fab6b9f990ac15ace468fe25 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb","kind":"obligation","title":"VLAREM II art. 4.4.8.2: installation, maintenance, repair, decommissioning of electrical switchgear containing fluorinated greenhouse gases (such as SF6) and recovery of those gases may only be done by a technician recognised for electrical switchgear under VLAREL art. 6, 2°, g); trainees enrolled for the certificate may work under a recognised technician's supervision and full responsibility for at most one year","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d73e7686a3c03e67cd8bbc35","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° terugwinning van gefluoreerde broeikasgassen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d73e7686a3c03e67cd8bbc35","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d73e7686a3c03e67cd8bbc35","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d73e7686a3c03e67cd8bbc35","versionStart":"2016-09-05","quote":"Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan de hoogspanningsschakelaars."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d73e7686a3c03e67cd8bbc35","versionStart":"2016-09-05","quote":"ART 4.4.8.2. (vanaf 2016-09-05)"}],"actor":{"text":"Electrical installer or technician working on electrical switchgear that contains fluorinated greenhouse gases.","evidenceIds":["e1"]},"action":{"text":"Only a technician recognised for electrical switchgear may install, maintain, repair or decommission such switchgear and recover the fluorinated greenhouse gases from it.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 4.4.8.2 stands in part 4, the general environmental conditions for classified installations.","evidenceIds":["e5"]}],"exceptions":[{"text":"A person holding proof of enrolment in training for the VLAREL art. 17/3, 2° certificate may work under supervision of a recognised technician who bears full responsibility.","evidenceIds":["e2"]},{"text":"Manufacturing and repair at the manufacturer's sites are excluded.","evidenceIds":["e3"]}],"timing":[{"text":"The trainee exemption lasts at most one year from enrolment.","evidenceIds":["e2"]},{"text":"Until 1 July 2017 the requirement did not apply to the installation, maintenance, repair and decommissioning of switchgear with fluorinated greenhouse gases, nor to the recovery of those gases from switchgear other than high-voltage switches; that transitional period has ended.","evidenceIds":["e4"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 5 September 2016 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","Unlike art. 4.4.8.1, the quoted text does not require a recognised company for switchgear work. VLAREL is saved (source flemish-vlarel-2010) and was read at review: art. 6, 2°, g) (technician for electrical switchgear) exists in the version to 10 December 2026 and in the two later saved versions, art. 17/3 requires a certificate of competence from a recognised training centre, and the companies listed in art. 6, 7° do not include a switchgear company. Regulation (EU) 2024/573 (saved as eu-f-gas-regulation-2024-573) was not compared, and the official register of recognised technicians was not consulted. The part 4 heading is quoted from the Codex table of contents. Art. 6.8.3.1 holds the same rule for switchgear at non-classified installations (separate proposition lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4). The trainee exemption also ends when the person obtains the recognition, and the trainee shows proof of enrolment on request.","Flie can at most store a worker's recognition as the company's own unvalidated data; it cannot check it against the official register.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-07-01","evidenceIds":["e4","e1","e6"],"note":"Until 1 July 2017 the requirement did not apply to installation, maintenance, repair and decommissioning, nor to recovery from switchgear other than high-voltage switches (VLAREM II art. 4.4.8.2, last paragraph). Recovery from high-voltage switches was already covered from the start of this version, 5 September 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e

- inputSha256: `827878b403669c1450a66c592079174eb293cac0bb2efe2d93d56afb251b1dc4`
- dependencyDigests: `{"lk-3528d15b-a00e-4345-9908-3b3cf410626b": "ccf8ad6b578bc8e4571757076dbe82b85d35052830c4912b6883cfc7ca707885"}`
- passages: flemish-vlarem-ii-1995/p-fbe9584ff3924bf4dd5e585c (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (cited), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e","kind":"prohibition","title":"VLAREM II art. 6.13.1.5 (Part 6, non-classified installations; from 12 December 2022): installations that produce (technological) heat in rooms where products bearing hazard pictogram GHS02 are stored may not be in direct contact with the stored products and may not have a surface temperature above 100 °C","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-915dd7f3d986d40fde72edae","versionStart":"2022-12-12","quote":"Installaties die (technologische) warmte produceren in lokalen waar producten, gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, worden opgeslagen, mogen niet in direct contact staan met de opgeslagen producten en ook geen hogere oppervlaktetemperatuur dan 100 ° C bezitten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:\n1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;\n3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;\n4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;\n5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-915dd7f3d986d40fde72edae","versionStart":"2022-12-12","quote":"ART 6.13.1.5. (vanaf 2022-12-12)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of an installation listed in art. 6.13.1.1.","evidenceIds":["e2","e1"]},"action":{"text":"Keep heat-producing installations in rooms storing GHS02 products out of direct contact with those products and at a surface temperature of at most 100 °C.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the installations listed in art. 6.13.1.1 (mobile site transformers of 100 kVA or more; other transformers of 100 to 1,000 kVA; fixed batteries above 10,000 Ah x V; fixed charging installations above 10 kW; fixed emergency-generator or fire-pump engines below 1 MW running under 100 hours a year), in Part 6 of VLAREM II on non-classified installations (see lk-3528d15b-a00e-4345-9908-3b3cf410626b).","evidenceIds":["e2","e3","e4"]},{"text":"Only rooms where products bearing hazard pictogram GHS02 (CLP Regulation) are stored.","evidenceIds":["e1"]}],"quantities":[{"text":"Surface temperature not above 100 °C.","evidenceIds":["e1"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force 12 December 2022 (as the archived table of contents notes); the articles carry no end date. Later amendments and the Official Gazette text were not verified.","Boundary: chapter 6 concerns installations that are not classified; transformers, batteries, charging installations and engines above the thresholds of rubric 12 are classified and follow chapter 5.12 (see lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7 on rubrics 12.1 and 12.2). The exact boundary for a given installation was not verified.","Read in its chapter, the rule concerns heat-producing installations of the installations listed in art. 6.13.1.1 (for example a battery or charging installation in a room storing GHS02 products); the article itself does not restate that limit.","No transitional rule for existing installations is written in chapter 6.13, section 6.13.1.","For Flie: an office note for a depot where a charging point stands in a room with flammable products; Flie must not claim compliance.","LR5 improvement 2026-12-15: split from the compound record lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of chapter 6.13, section 6.13.1 (arts. 6.13.1.1 to 6.13.1.5); this record states only the rule for heat-producing installations in GHS02 storage rooms (art. 6.13.1.5).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9","evidenceIds":["e1"],"note":"GHS02-room part of the compound record. e1, e2 repeat the original's e5, e1."},{"type":"DEPENDS_ON","target":"lk-3528d15b-a00e-4345-9908-3b3cf410626b","evidenceIds":["e1"],"note":"The rule binds only the installations that art. 6.13.1.1 lists."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e5","e6","e1"],"note":"Start of the archived version of VLAREM II art. 6.13.1.5: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-48c19ae8-b4f4-4f60-904f-6080338bd13c

- inputSha256: `0368bbfba169fda26e9ff8c8fd9a100b727220c07f29019c58dc145e39f2a238`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (context), flemish-vlarem-ii-1995/p-c9be80d4a82f87227ffcdeb9 (cited), flemish-vlarem-ii-1995/p-87c546f5f657a7bfbdd5f52d (context), flemish-vlarem-ii-1995/p-37cda0860273520db78cf359 (cited), flemish-vlarem-ii-1995/p-3cec4284b80abde436c874fe (cited), flemish-vlarem-ii-1995/p-7b97cdaf96e1fdf778c27a7b (context), flemish-vlarem-ii-1995/p-8e9e4e230e5f9bb0d5fe61ca (context), flemish-vlarem-ii-1995/p-81ba8ca2ecfa14f064aa10fa (cited), flemish-vlarem-ii-1995/p-2cbfd3493fc2fc2aa55f4602 (context), flemish-vlarem-ii-1995/p-4cd7f8a87622a826c1a4ac89 (context), flemish-vlarem-ii-1995/p-a56bdcf2e9b4cfdf5fe07d82 (cited), flemish-vlarem-ii-1995/p-e54b1929670da5b80b7ea8d7 (context), flemish-vlarem-ii-1995/p-c97a5ee1dde2bda1758a9a6d (context), flemish-vlarem-ii-1995/p-44902fa42b579fdec8c3c1c5 (cited), flemish-vlarem-ii-1995/p-012134435d7e24cba1f99a22 (context), flemish-vlarem-ii-1995/p-35c8dbd653b321e47cb0392e (cited), flemish-vlarem-ii-1995/p-54d653da8be10204fbb416a2 (context), flemish-vlarem-ii-1995/p-ceb48453760660e40ecada07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48c19ae8-b4f4-4f60-904f-6080338bd13c","kind":"obligation","title":"VLAREM II art. 5.16.3.2 §§ 1 and 4: a classified air compressor (rubric 16.3, from 5 kW) whose pressure vessel exceeds 3,000 bar.litre (PS more than 4 bar above atmospheric) or PS above 3,000 bar must be examined at commissioning and then periodically by an environmental expert in the discipline gas and hazardous-substance containers; air compressors used temporarily for road, construction and demolition works are not classified","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9be80d4a82f87227ffcdeb9","versionStart":"2026-11-03","quote":"16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9be80d4a82f87227ffcdeb9","versionStart":"2026-11-03","quote":"2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:\n| a) 5 kW tot en met 200 kW | 3\n| b) meer dan 200 kW | 2 | T"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3cec4284b80abde436c874fe","versionStart":"2016-09-05","quote":"De bepalingen van dit artikel gelden voor luchtcompressoren, als samenstel of als ter plaatse geassembleerd geheel, die een drukvat omvatten, waarvan het product van de toelaatbare druk (PS) en het volume (V) groter is dan 3.000 bar.liter, voor zover de toelaatbare druk (PS) meer dan 4 bar hoger is dan de normale atmosferische druk (1013 mbar), of waarvan PS groter is dan 3000 bar."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81ba8ca2ecfa14f064aa10fa","versionStart":"2016-09-05","quote":"Een luchtcompressor moet bij de ingebruikname onderworpen worden aan een onderzoek door een “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”. De luchtcompressoren worden verder overeenkomstig het artikel 5.16.1.8, § 2, onderworpen aan een periodiek onderzoek door een “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81ba8ca2ecfa14f064aa10fa","versionStart":"2016-09-05","quote":"Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn, geldt de overgangsregeling voorzien in artikel 5.16.1.9, § 5."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a56bdcf2e9b4cfdf5fe07d82","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44902fa42b579fdec8c3c1c5","versionStart":"2017-02-23","quote":"4) Voor houders met samengeperste lucht waarvan het product van de toelaatbare druk (PS) en het volume (V) groter is dan 3000 bar.liter, als de toelaatbare druk (PS) meer dan 4 bar hoger is dan de normale atmosferische druk (1013 mbar), of waarvan PS groter is dan 3000 bar, is altijd een inwendig onderzoek vereist."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35c8dbd653b321e47cb0392e","versionStart":"2014-10-04","quote":"§ 5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, moet het door dit hoofdstuk voorgeschreven onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal zijn uitgevoerd uiterlijk op 1 januari 2011."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37cda0860273520db78cf359","versionStart":"2016-09-05","quote":"ART. 5.16.3.2. (vanaf 2016-09-05)"}],"actor":{"text":"Operator of a classified air compressor installation, for example at a company depot or workshop.","evidenceIds":["e1","e3"]},"action":{"text":"Have the air compressor examined at commissioning and then periodically under art. 5.16.1.8 § 2 by an environmental expert in the discipline containers for gases or hazardous substances.","evidenceIds":["e5"]},"conditions":[{"text":"The compressor is in rubric 16.3 (class 3 from 5 kW to 200 kW installed total motive power, class 2 above 200 kW).","evidenceIds":["e1","e3"]},{"text":"Its pressure vessel has PS x V above 3,000 bar.litre with PS more than 4 bar above normal atmospheric pressure, or PS above 3,000 bar.","evidenceIds":["e4"]},{"text":"For compressed-air vessels above the same thresholds the periodic examination always includes an internal examination.","evidenceIds":["e8"]}],"exceptions":[{"text":"Air compressors used temporarily for road, construction and demolition activities are not classified in rubric 16.3.","evidenceIds":["e2"]},{"text":"Installations permitted or notified on 1 January 2009 follow the transitional rule of art. 5.16.1.9 § 5.","evidenceIds":["e6"]}],"timing":[{"text":"At commissioning, then at least every five years counted from the commissioning examination, and after each major change or major repair, unless another term is set under art. 5.16.1.8 § 1 or in the following sections.","evidenceIds":["e5","e7"]},{"text":"Installations permitted or notified on 1 January 2009 for which no expert certificate was required under the rules of 1 January 2008 had to have the first examination by 1 January 2011.","evidenceIds":["e6","e9"]}],"quantities":[{"text":"PS x V above 3,000 bar.litre (PS more than 4 bar gauge), or PS above 3,000 bar.","evidenceIds":["e4"]},{"text":"Rubric 16.3, 2°: class 3 from 5 kW to 200 kW, class 2 above 200 kW.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives art. 5.16.3.2 as valid from 5 September 2016 and art. 5.16.1.8 as valid from 23 February 2017, both with no end date; art. 5.16.3.1 and art. 5.16.1.9 carry earlier or no version dates in the copy; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The construction and safety-device requirements of §§ 2 and 3 (accepted code of good practice, hydrostatic test, nameplate, safety valve, pressure gauge, pressure switch, drain cock, inspection openings) were read and are not claimed. The second paragraph of art. 5.16.1.9 § 5 (replacement rules for older installations that do not meet the construction requirements) and the option of art. 5.16.1.8 § 1 for the expert to change internal-examination intervals were read and are not claimed. The rubric 16.3 row is quoted from the classification list as extracted (passage labelled mechanically 'Art. 5.59.1.2'). Rubric 17.1.2.2 excludes the pressure vessels that are part of compressors, so chapter 5.16 governs them.","Whether a compressor kept at a depot between site uses counts as 'temporarily used for construction' was not researched.","The Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026), art. 41, 77°, adds the code M1 to column 6 of rubric 16.3, 3° (carbon dioxide liquefaction) only; the rubric 16.3 heading with the air-compressor exception and the 16.3, 2° rows quoted in e2 and e3 are not amended by it, and the archived rows (version from 3 November 2026) already show the M1 code. The decree also removed column 7 'jaarverslag' of the classification list. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e2","e3","e10","e5","e7"],"note":"Latest start among the quoted parts: classification rubric 16.3, with the exception for temporary construction compressors, stands in its version from 3 November 2026. The examination duty itself is older: VLAREM II art. 5.16.3.2 from 5 September 2016 and art. 5.16.1.8 from 23 February 2017. The date is therefore later than strictly necessary for the duty. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9

- inputSha256: `e8b1aa991e2a57337172846e24a75ea7f5f1e7baa840c6aecca57c41d40d19b1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7092cbc74343af72c257c494 (context), flemish-vlarem-ii-1995/p-57bd58de6c89a0dc0bd54b02 (cited), flemish-vlarem-ii-1995/p-e62d95ccffd0aba44f67e897 (cited), flemish-vlarem-ii-1995/p-d11404f59a251fa2544769c6 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (cited), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (context), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (cited), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9","kind":"obligation","title":"VLAREM II art. 5.17.4.3.2 § 1 (above-ground storage of dangerous liquids, rubric 17; version from 1 June 2015): fixed tanks are built according to annex 5.17.2; this construction rule does not apply to existing tanks within art. 5.17.4.3.19 §§ 1-2, including gasoil or heating-oil tanks of rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995 (a replacement tank must comply), nor to tanks newly classified from 1 June 2015 under art. 5.17.4.3.20 § 1, which are deemed existing tanks on renewal of the permit (§ 3)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57bd58de6c89a0dc0bd54b02","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.2. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e62d95ccffd0aba44f67e897","versionStart":"2015-06-01","quote":"§1. De vaste houders worden gebouwd volgens bijlage 5.17.2."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9a210e837452422877c7c3c","versionStart":"2026-12-06","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d1b6525b1e1bc812229b220","versionStart":"2017-02-23","quote":"§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"The operator of a rubric 17 installation that stores dangerous liquids in above-ground fixed tanks.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Has the fixed tanks built according to annex 5.17.2.","evidenceIds":["e2"]},"exceptions":[{"text":"Existing tanks: tanks for group 1 and 2 liquids permitted on 1 January 1993 (or with a renewal application pending then), in use on 1 September 1991 without classification under the ARAB, or notified before 1 July 1993, and group 3 tanks permitted (or with a renewal pending) at the decree's entry into force, are existing tanks (art. 5.17.4.3.19 §§ 1-2), and they remain existing tanks on renewal of the environmental permit (§ 1, second paragraph); by derogation from § 1, first paragraph, tanks for gasoil or heating oil within rubric 17.3.2.1.1, 1°, a) of the classification list that were first filled before 1 August 1995 are also existing tanks (§ 1, third paragraph). The provisions of the section on the construction and installation method of the tanks, their pipes and the filling point do not apply to existing tanks (§ 3). Building a tank under annex 5.17.2 is a rule on its construction method. On replacement, the new tank meets all provisions of the chapter except the separation distances (§ 6).","evidenceIds":["e5","e11","e12","e6","e7","e8"]},{"text":"Newly classified tanks: for above-ground tanks holding substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date, the section's provisions on the construction and installation method of the tanks, their pipes, the bund, the filling place and the filling point do not apply (art. 5.17.4.3.20 § 1); a replacement tank meets all provisions of the chapter except the distance and prohibition rules and the separation distances (§ 2); on renewal of the environmental permit these tanks are deemed existing tanks as referred to in art. 5.17.4.3.19 § 2 (§ 3). Art. 5.17.4.3.20 § 4, which by derogation from § 1 makes such tanks outside a tank park meet arts. 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 and 5.17.4.3.8 by 1 June 2020 unless the permit says otherwise, does not list art. 5.17.4.3.2.","evidenceIds":["e9","e10","e13","e14"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.4.3.2 § 1 in its version from 1 June 2015; art. 5.17.4.3.19 is quoted in its version from 6 December 2026 and art. 5.17.4.3.20 in its version from 23 February 2017. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); subsection 5.17.4.3 covers storage of dangerous liquids in above-ground tanks. The rubric 17 class thresholds of VLAREM I were not read; whether a given tank is classified, and in which class, is not established here.","Annex 5.17.2 (construction codes for tanks) was not read here; its content and any choice it leaves are not stated. Art. 5.17.4.3.19 § 5 also excludes the construction and placing of tanks from the catch-up deadlines for existing tanks, provided § 4 (first general inspection) is met; not needed here because § 3 already disapplies construction rules.","For Flie: a depot tank record could carry this rule as advice and keep the expert certificates the office enters; Flie does not judge a design, decide whether a tank is 'existing', or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-4d5b82ac-534d-4181-af60-a68009b434b2, which joined art. 5.17.4.3.2 and art. 5.17.4.3.6 with two actors and left the existing-tank rules of art. 5.17.4.3.19 out of its exceptions; this record states only art. 5.17.4.3.2 § 1, with the transitional rules for existing and newly classified tanks. The original keeps its text and history.","Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995), inherited from the original.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): added the gasoil and heating-oil category of existing tanks (art. 5.17.4.3.19 § 1, third paragraph), the rule that existing tanks stay existing on permit renewal, the deeming of newly classified tanks as existing tanks on renewal (art. 5.17.4.3.20 § 3) and the note that § 4 does not list art. 5.17.4.3.2. Art. 5.17.4.3.19 § 7 (existing tanks outside a tank park meet the pre-1 June 2015 arts. 5.17.3.6-5.17.3.8 by 1 January 2003) was read; the text of those pre-2015 articles is not archived, so whether they bore on tank construction stays unknown. Rubric 17.3.2.1.1 of VLAREM I was not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d5b82ac-534d-4181-af60-a68009b434b2","evidenceIds":["e1","e2"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e1","e15","e5","e6","e7"],"note":"Latest start among the parts the record relies on: the rule on existing tanks, art. 5.17.4.3.19, is quoted in its version from 6 December 2026. VLAREM II art. 5.17.4.3.2 itself has stood in this wording since 1 June 2015, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6

- inputSha256: `1d99a372a3c283b44d04547008b1283e0f0eec35e97825170a422cd5a63cb184`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d11404f59a251fa2544769c6 (context), flemish-vlarem-ii-1995/p-c9ed5dd257ba3d9fa7a8bb6b (cited), flemish-vlarem-ii-1995/p-b3e127f17c10b0f05f73f2cc (cited), flemish-vlarem-ii-1995/p-8445d48035b3d15a8ac0eafb (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (cited), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (cited), flemish-vlarem-ii-1995/p-03ac897c5555cebbd8f9c2c2 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (cited), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6","kind":"obligation","title":"VLAREM II art. 5.17.4.3.6 § 1 (above-ground storage of dangerous liquids, rubric 17; version from 1 June 2015): the bund and foundation of fixed tanks with an individual water capacity from 10,000 l are built according to a code of good practice under the supervision and instructions of an architect, civil engineer-architect, civil construction engineer or industrial engineer in construction, who for stores classified in class 1 or 2 certifies that he accepts the code used and that it was followed; for existing tanks (art. 5.17.4.3.19 § 1, including pre-August 1995 gasoil or heating-oil tanks of rubric 17.3.2.1.1, 1°, a), and § 2) whether § 3 disapplies this rule is unknown, and those outside a tank park had to meet the pre-2015 arts. 5.17.3.6-5.17.3.8, not archived, by 1 January 2003 (§ 7); tanks newly classified from 1 June 2015 are exempt from the section's provisions on the bund (art. 5.17.4.3.20 § 1) unless outside a tank park, where this article applies from 1 June 2020 unless the permit says otherwise (§ 4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9ed5dd257ba3d9fa7a8bb6b","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b3e127f17c10b0f05f73f2cc","versionStart":"2015-06-01","quote":"§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b3e127f17c10b0f05f73f2cc","versionStart":"2015-06-01","quote":"Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.\nAls de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.\nDie houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nIn afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca8ab011699a36bf880a2977","versionStart":"2026-12-06","quote":"§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:\n1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;\n2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-547f0786e1f04932729c69b5","versionStart":"2026-12-06","quote":"§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d1b6525b1e1bc812229b220","versionStart":"2017-02-23","quote":"§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e16","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"\"tankenpark\": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"The operator of a rubric 17 installation that stores dangerous liquids in above-ground fixed tanks of 10,000 l or more; the certificate is given by the supervising architect or engineer.","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Has the bund and foundation of fixed tanks with an individual water capacity from 10,000 l built according to a code of good practice under the supervision and instructions of a qualified architect or engineer, and for a store classified in class 1 or 2 obtains that expert's certificate that he accepts the code used and that it was followed.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to fixed tanks with an individual water capacity from 10,000 l; the certificate applies to stores classified in class 1 or 2.","evidenceIds":["e2","e3"]},{"text":"Section 5.17.4 applies to the installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1), within subsection 5.17.4.3 on storage of dangerous liquids in above-ground tanks; short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the decree, unless it takes place in stores in ports, along quays or in railway yards intended for regular short-term storage of such products (art. 5.17.4.1.2 § 2).","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Existing tanks for group 1 and 2 liquids are tanks permitted on 1 January 1993 or with a renewal application pending then, tanks in use on 1 September 1991 not classified under title I of the ARAB, and tanks notified before 1 July 1993 under title I of VLAREM, which remain existing on renewal of the permit; by derogation, gasoil or heating-oil tanks within rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995 are also existing tanks (art. 5.17.4.3.19 § 1). Existing tanks for group 3 liquids are defined in § 2 (not quoted here). The provisions of the section on the construction and installation method of the tanks, their pipes and the filling point do not apply to existing tanks (§ 3); whether the rules of this paragraph are such provisions is not settled by the text and stays unknown. A replacement tank meets all provisions of the chapter except the separation distances (§ 6).","evidenceIds":["e7","e8","e10"]},{"text":"Existing tanks outside a tank park: art. 5.17.4.3.19 § 5 sets dates (1 August 1999 to 1 January 2006) by which existing tanks meet the chapter, except the provisions on the construction and placing of the tanks and pipes (provided § 4 is met) and on the construction and liquid-tightness of the bund of tank parks; by derogation from § 5, existing tanks that are not part of a tank park (one or more above-ground tanks within one bund with a total capacity of more than 250 m3, art. 1.1.2) had to meet arts. 5.17.3.6, 5.17.3.7 and 5.17.3.8 'as applicable before 1 June 2015' by 1 January 2003 (§ 7). The text of those pre-2015 articles is not archived, so whether they imposed bund and foundation requirements comparable to this paragraph stays unknown.","evidenceIds":["e9","e11","e16"]},{"text":"Newly classified tanks: for above-ground tanks holding dangerous substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date, the section's provisions on the construction and installation method of the tanks, their pipes, the bund, the filling place and the filling point do not apply (art. 5.17.4.3.20 § 1); the bund is expressly named, while whether the foundation part of this paragraph is a provision on the construction or installation method of the tanks is not settled by the text. A replacement tank meets all provisions of the chapter except the distance and prohibition rules and the separation distances (§ 2). But by derogation from § 1, such tanks that are not part of a tank park (one or more above-ground tanks within one bund with a total capacity of more than 250 m3, art. 1.1.2) meet art. 5.17.4.3.6 by 1 June 2020 at the latest, unless the environmental permit says otherwise (§ 4). On renewal of the environmental permit, § 1 tanks are deemed existing tanks as referred to in art. 5.17.4.3.19 § 2 (§ 3).","evidenceIds":["e12","e13","e14","e15","e16"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Tanks newly classified from 1 June 2015 that are not part of a tank park: compliance with art. 5.17.4.3.6 by 1 June 2020 at the latest, unless the permit says otherwise (art. 5.17.4.3.20 § 4).","evidenceIds":["e15"]},{"text":"Existing tanks outside a tank park: compliance with the pre-1 June 2015 arts. 5.17.3.6 to 5.17.3.8 by 1 January 2003 (art. 5.17.4.3.19 § 7); their content is not archived.","evidenceIds":["e11"]}],"quantities":[{"text":"Expert-supervised bund and foundation from 10,000 l individual water capacity; tank park: more than 250 m3 in one bund.","evidenceIds":["e2","e16"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.4.3.6 in its version from 1 June 2015; art. 5.17.4.3.19 is quoted in its version from 6 December 2026, art. 5.17.4.3.20 in its version from 23 February 2017 and art. 1.1.2 in its version from 12 December 2026 (archived separately). The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions of arts. 5.17.4.3.6, 5.17.4.3.19 and 5.17.4.3.20 with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); short-term storage linked to transport, including loading and unloading, is excluded unless it takes place in stores in ports, along quays or in railway yards intended for regular short-term storage (art. 5.17.4.1.2 § 2). Subsection 5.17.4.3 covers storage of dangerous liquids in above-ground tanks. The rubric 17 class thresholds of VLAREM I were not read; whether a given store is classified, and in which class, was not verified.","The support and stability-study rule of § 2 is stated in lk-bd3436e8-b658-45d8-9577-1b3631758646; §§ 3-5 and § 6 of the article are stated in lk-a052ff94-322a-4b11-8914-ff38ddd1d847 and lk-96396793-bddd-4bcd-b56c-51f2d2905984.","The code of good practice for bunds and foundations is not identified in the text and was not read; 'code van goede praktijk' is defined in art. 1.1.2 (not quoted here).","For Flie: a contractor building bunds or tank foundations, or a depot tank record, could carry this rule as advice and keep the expert documents the office enters; Flie does not judge a design, decide whether a tank is 'existing', or block a worker.","Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995), inherited from the original.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): the final reviews found the predecessor lk-7fb9da2f-f061-4d37-95d4-514a72f91369 compound (art. 5.17.4.3.6 § 1 and § 2 have different objects and capacity triggers) and its existing-tank exception incomplete (art. 5.17.4.3.19 § 1, third paragraph, and § 7). This successor states one paragraph with the section scope, its exclusions and the transitional rules; the predecessor keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7fb9da2f-f061-4d37-95d4-514a72f91369","evidenceIds":["e1","e2","e3"],"note":"Successor of the compound predecessor for art. 5.17.4.3.6 § 1, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e1","e17","e16"],"note":"Latest start among the parts the record relies on: the definition quoted from art. 1.1.2 stands in its version from 12 December 2026, and the rule on existing tanks, art. 5.17.4.3.19, in its version from 6 December 2026. VLAREM II art. 5.17.4.3.6 itself has stood in this wording since 1 June 2015, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d

- inputSha256: `b326337b2748d2364fb4a5dd654428b95b2f8a4416d73b30b886f9be08f495a8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-85cdfed268a1e836b8e40f53 (context), flemish-vlarem-ii-1995/p-f84dab34b15f00cb59817e5f (cited), flemish-vlarem-ii-1995/p-cd4d0620b084098af773fd9c (context), flemish-vlarem-ii-1995/p-129def66c2b5366e60362e59 (context), flemish-vlarem-ii-1995/p-0e7982394fbcb8339ab42f41 (cited), flemish-vlarem-ii-1995/p-8ea3a6976d956aa61866630c (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context), flemish-vlarem-ii-1995/p-64355c1237098c156a1d4786 (cited), flemish-vlarem-ii-1995/p-193d6f52d441ab3732c3f8d4 (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d","kind":"obligation","title":"VLAREM II art. 6.4.0.1 § 4 (Part 6, environmental conditions for non-classified installations; version from 5 September 2016): asbestos-containing applications are stored separately and not mixed with other demolition waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f84dab34b15f00cb59817e5f","versionStart":"2016-09-05","quote":"§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e7982394fbcb8339ab42f41","versionStart":"2016-09-05","quote":"ART. 6.4.0.1. (vanaf 2016-09-05)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64355c1237098c156a1d4786","quote":"HOOFDSTUK 6.4. BEHEERSING VAN ASBEST"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"ART. 6.1.0.1. (vanaf 2017-02-23)"}],"actor":{"text":"Whoever stores removed asbestos-containing applications (the paragraph is impersonal).","evidenceIds":["e1"]},"action":{"text":"Store asbestos-containing applications separately and do not mix them with other demolition waste.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 6.4.0.1 sits in chapter 6.4 (control of asbestos) of Part 6 of VLAREM II, environmental conditions for non-classified installations; Part 6 conditions apply generally unless otherwise provided (art. 6.1.0.1). For classified installations art. 4.7.0.1 §§ 2 to 5 has the same wording (compared at the review of 10 December 2026, not quoted here).","evidenceIds":["e3","e4","e5"]},{"text":"The paragraph refers to 'de asbesthoudende toepassingen' without limiting them to self-removal; read in its article it covers at least the applications of § 2 once removed. Whether it reaches applications removed by specialised companies is not stated.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 5 September 2016.","evidenceIds":["e2"]}],"limitations":["Force: Codex copy of VLAREM II (versions in force on 6 December 2026 according to the source register); art. 6.4.0.1 is shown in the version from 5 September 2016 with no end date. Later amendments, the authentic Official Gazette text and the exact effective period were not verified. No transitional rule for existing situations is written in art. 6.4.0.1.","Waste rules for asbestos waste under VLAREMA (for example acceptance at container parks or collection) were not read for this record and are not claimed.","Federal law is separate and not replaced: for employers whose workers work with asbestos, the codex on well-being at work, book VI, title 3, sets its own conditions (for example demolition and removal only by recognised undertakings except simple handlings, lk-2dc94770-8b07-43a6-ae27-e8f03239941e; conditions for simple handlings, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b). This regional environmental rule gives no permission under that federal law, and the two were not compared here.","For Flie: a work order could carry an office note to keep asbestos apart from other demolition waste; Flie makes no waste declaration.","LR5 improvement 2026-12-15: split from the compound record lk-272079a2-7018-435d-83d3-c07b83c3affe after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 6.4.0.1 §§ 2 to 4; this record states only the separate-storage rule (§ 4).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-272079a2-7018-435d-83d3-c07b83c3affe","evidenceIds":["e1"],"note":"Separate-storage part of the compound record. e1 repeats the original's e7."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e6","e2","e1"],"note":"Latest start among the quoted parts: art. 6.1.0.1, on the general application of Part 6, stands in its version from 23 February 2017. VLAREM II art. 6.4.0.1 § 4 itself has stood in this wording since 5 September 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-52c91f99-e62f-491c-8352-cacd052dd937

- inputSha256: `e5579da8fe93ec996366faf3186bcbd9a194506ac68d3522329053dd80689583`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context), flemish-vlarem-ii-1995/p-84a03672c99efb4141d08120 (context), flemish-vlarem-ii-1995/p-4e2c2e692efa65a0db5cc381 (cited), flemish-vlarem-ii-1995/p-3f0768264cf97e3ae5065c08 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52c91f99-e62f-491c-8352-cacd052dd937","kind":"obligation","title":"VLAREM II art. 6.13.2.4 (Part 6, non-classified installations; from 12 December 2022): rooms housing non-classified fixed batteries whose capacity in Ah times terminal voltage in V exceeds 10,000 (art. 6.13.1.1, 3°) or non-classified fixed charging installations with more than 10 kW total installed power (4°) are permanently and effectively ventilated in accordance with NBN EN 62485-3","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e2c2e692efa65a0db5cc381","versionStart":"2022-12-12","quote":"De lokalen waarin de vast opgestelde batterijen en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden bestendig en doeltreffend verlucht conform NBN EN 62485-3."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e2c2e692efa65a0db5cc381","versionStart":"2022-12-12","quote":"ART 6.13.2.4. (vanaf 2022-12-12)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of non-classified fixed batteries above 10,000 Ah×V or of a non-classified fixed charging installation with more than 10 kW total installed power, housed in a room.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ventilate the rooms housing those batteries or charging installations permanently and effectively in accordance with NBN EN 62485-3.","evidenceIds":["e6"]},"conditions":[{"text":"Part 6 of VLAREM II sets conditions for non-classified installations; chapter 6.13 covers non-classified electrical apparatus and non-classified installations for storing electricity, and section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4°.","evidenceIds":["e3","e4","e5"]},{"text":"Fixed batteries are covered only above 10,000 (capacity in Ah times terminal voltage in V); fixed charging installations only above 10 kW total installed power.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Batteries: more than 10,000 Ah×V; charging installations: more than 10 kW.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text; chapter 6.13 was replaced by the Flemish Government decree of 24 June 2022 (art. 45) with effect from 12 December 2022, and arts. 6.13.1.1, 6.13.2.4 and 6.13.2.6 are unchanged in the 10 and 13 December 2026 copies. That amending decree is not archived, so any transitional rule for installations existing before 12 December 2022 was not read; under DABM art. 5.4.7 (read as context) general and sectoral conditions apply to existing installations after any transition period the government sets. Force on the date of use was not verified against the Belgian Official Gazette.","These conditions concern non-classified installations; whether a given charging installation or battery is itself classified (for example under rubric 12 of the classification list) and then follows Part 5 and its permit was not checked. Whether a charging point is 'fixed' and how installed power is counted across several points was not verified. The scope of chapter 6.13 is in lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9; heating, extinguishers, hot-work permit, smoking ban and A1 chimneys in these rooms (art. 6.13.2.5) are in lk-de557c70-7e07-4158-83a1-c55b6ebec0b9.","The standard NBN EN 62485-3 is not archived; its ventilation requirements were not read.","LR5 improvement 2026-12-15: split from the compound record lk-0a2b09e7-1e5b-406e-b7f4-0a657df8da10, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled three duties with different triggers; both blind reviews (-a and -b) found its title implied that all fixed charging installations are covered and that it never said chapter 6.13 concerns non-classified installations. This record states the ventilation duty of art. 6.13.2.4. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0a2b09e7-1e5b-406e-b7f4-0a657df8da10","evidenceIds":["e1"],"note":"Atomic successor: art. 6.13.2.4 (ventilation of battery and charging rooms)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e7","e8","e6"],"note":"Start of the archived version of VLAREM II art. 6.13.2.4: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-52d6593d-9b7f-4240-98e7-340757f083f1

- inputSha256: `fd2626dd0a207fc17491ee47d3ddbb44d6316b138e3beff5ef0ad988c4245ffc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-20f73b464d0338049121fa9c (cited), flemish-vlarem-ii-1995/p-b7bb40509e778f8fc5bc94f2 (cited), flemish-vlarem-ii-1995/p-ff3db7d249a093044840a689 (cited), flemish-vlarem-ii-1995/p-8553240409328b64741ee404 (cited), flemish-vlarem-ii-1995/p-58f2f50f913fb9a4ae3396c7 (cited), flemish-vlarem-ii-1995/p-1952e55cbef1a3bdbec58147 (context), flemish-vlarem-ii-1995/p-8a3f2bbbb5eb8d9759824ae6 (context), flemish-vlarem-ii-1995/p-44e9973dcf21be4c7b1a2020 (cited), flemish-vlarem-ii-1995/p-38541cd67662003d455be2d0 (context), flemish-vlarem-ii-1995/p-1e168ef950382a312c910573 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52d6593d-9b7f-4240-98e7-340757f083f1","kind":"prohibition","title":"VLAREM II art. 5.6.2.1.1 §§ 1-4: a fuel dispensing installation for motor vehicles (rubric 6.5) that dispenses petrol may not be placed directly under a building or under its vertical projection (a canopy is not a building), and operating one there is prohibited except for stations with a throughput of at most 100 m³ a year whose current permit term has not expired; car-assembly lines filling new petrol cars for the first time are excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b7bb40509e778f8fc5bc94f2","versionStart":"2017-02-23","quote":"§1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff3db7d249a093044840a689","versionStart":"2017-02-23","quote":"§2. Het is verboden een brandstofverdeelinstallatie voor motorvoertuigen voor de verdeling van benzine rechtstreeks onder een gebouw te plaatsen of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8553240409328b64741ee404","versionStart":"2017-02-23","quote":"§3. De exploitatie van een verdeelinstallatie voor benzine die rechtstreeks onder een gebouw of onder de verticale projectie ervan is gelegen, is verboden, tenzij voor de verdeelstations met een doorzet van 100 m³/jaar of minder waarvan de geldende vergunningstermijn nog niet verlopen is."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58f2f50f913fb9a4ae3396c7","versionStart":"2017-02-23","quote":"§4. Paragraaf 2 en 3 zijn niet van toepassing op brandstofverdeelinstallaties behorend tot het “in lijn”- of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde benzineauto's voor de eerste maal getankt worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n1° | inrichtingen met maximaal 2 verdeelslangen | 3"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20f73b464d0338049121fa9c","versionStart":"2017-02-23","quote":"ART. 5.6.2.1.1. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a fuel dispensing installation for motor vehicles classified in rubric 6.5. The rubric covers installations that fill the fuel tanks of motor vehicles with liquid hydrocarbons, in class 3 with at most two dispensing hoses, so a company's own pump at its depot is included.","evidenceIds":["e1","e5"]},"action":{"text":"Do not place, or operate, a petrol dispensing installation directly under a building or its vertical projection.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The rule concerns the dispensing of petrol ('benzine'); a canopy does not count as a building.","evidenceIds":["e2"]}],"exceptions":[{"text":"Existing stations with a throughput of at most 100 m³ a year may continue while their current permit term has not expired.","evidenceIds":["e3"]},{"text":"Dispensing installations in the line of car-assembly plants where new petrol cars are filled for the first time.","evidenceIds":["e4"]}],"quantities":[{"text":"Throughput of at most 100 m³ a year for the operating exception.","evidenceIds":["e3"]},{"text":"Rubric 6.5, 1°: installations with at most two dispensing hoses are class 3; other installations fall under 6.5, 2°.","evidenceIds":["e5"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.6.2.1.1 with the version '23/02/2017 - ...' (no end date recorded in the copy); the effective period on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The rubric 6.5 row is quoted from the classification list (annex 1) as extracted; the index labels the passage mechanically as 'Art. 5.59.1.2' and the archive shows the annex in its version from 3 November 2026. The paragraphs quoted concern petrol only and do not address diesel dispensers. 'Benzine' is defined in art. 1.1.2 (read at review in the version from 3 November 2026 that Codex ends on 10 December 2026; not quoted) as a petroleum derivative with a Reid vapour pressure of 27.6 kPa or more meant as motor-vehicle fuel, except LPG. § 5 of the article (no permit for a filling station on land with a pending soil-remediation fund application) was read and is not claimed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e6","e2","e3"],"note":"Latest start among the quoted parts: classification rubric 6.5, quoted for the scope, stands in its version from 3 November 2026. VLAREM II art. 5.6.2.1.1 itself has stood in this wording since 23 February 2017, so for the main rule the date is later than strictly necessary. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-56bae9d2-af87-4602-bb2b-d06c8d524195

- inputSha256: `7e19f2618e8dd4e31a6058e3cfca551a7ec802f1b845fa631bcd85c8bb98e09a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context), flemish-vlarem-ii-1995/p-fd76128f3e8b032d22383fab (context), flemish-vlarem-ii-1995/p-fe38a89c61bd96dcf5a9d92d (cited), flemish-vlarem-ii-1995/p-6cfe6869f60d72bfb88586fa (context), flemish-vlarem-ii-1995/p-3f0768264cf97e3ae5065c08 (context), flemish-vlarem-ii-1995/p-1e1c7f43835c4003fa42e83b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-56bae9d2-af87-4602-bb2b-d06c8d524195","kind":"obligation","title":"VLAREM II art. 6.13.2.6 § 2 (Part 6, non-classified installations; from 12 December 2022): the place where a vehicle is parked while charging from an installation with more than 10 kW installed power is kept 5 m from above-ground storage of GHS02 dangerous products and flammable liquids, and 7.5 m from above-ground storage of a group 1 gas in portable receptacles of more than 5,000 litres or in a fixed uncooled gas tank of more than 10,000 litres","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe38a89c61bd96dcf5a9d92d","versionStart":"2022-12-12","quote":"Tussen de bovengrondse opslag van gevaarlijke producten die worden gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, en brandbare vloeistoffen enerzijds, en de plaats om het voertuig te stationeren tijdens het laden door een inrichting met een geïnstalleerd vermogen van meer dan 10 kW anderzijds, wordt een scheidingsafstand van vijf meter gerespecteerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe38a89c61bd96dcf5a9d92d","versionStart":"2022-12-12","quote":"Tussen een bovengrondse opslagplaats van een gas van groep 1 in verplaatsbare recipiënten met opslagcapaciteit van meer dan 5000 liter of in een vast ongekoeld gasreservoir met een opslagcapaciteit van meer dan 10.000 liter enerzijds en de plaats om het voertuig te stationeren tijdens het laden door een inrichting met een geïnstalleerd vermogen van meer dan 10 kW anderzijds, wordt een scheidingsafstand van 7,5 meter gerespecteerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e1c7f43835c4003fa42e83b","versionStart":"2022-12-12","quote":"ART 6.13.2.6. (vanaf 2022-12-12)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of a non-classified fixed charging installation with more than 10 kW installed power used to charge vehicles, for example at a company depot.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Keep the separation distances between the vehicle's parking place during charging and the listed above-ground storage.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 6 of VLAREM II sets conditions for non-classified installations; chapter 6.13 covers non-classified electrical apparatus and non-classified installations for storing electricity, and section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4°.","evidenceIds":["e2","e3","e4"]},{"text":"5 m applies to above-ground storage of dangerous products with hazard pictogram GHS02 under the CLP Regulation and of flammable liquids.","evidenceIds":["e5"]},{"text":"7.5 m applies to above-ground storage of a group 1 gas in portable receptacles with more than 5,000 litres storage capacity or in a fixed uncooled gas tank with more than 10,000 litres.","evidenceIds":["e6"]}],"quantities":[{"text":"Charging installation above 10 kW; 5 m (GHS02 products and flammable liquids); 7.5 m (group 1 gas above 5,000 l in portable receptacles or 10,000 l in a fixed uncooled tank).","evidenceIds":["e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text; chapter 6.13 was replaced by the Flemish Government decree of 24 June 2022 (art. 45) with effect from 12 December 2022, and arts. 6.13.1.1, 6.13.2.4 and 6.13.2.6 are unchanged in the 10 and 13 December 2026 copies. That amending decree is not archived, so any transitional rule for installations existing before 12 December 2022 was not read; under DABM art. 5.4.7 (read as context) general and sectoral conditions apply to existing installations after any transition period the government sets. Force on the date of use was not verified against the Belgian Official Gazette.","These conditions concern non-classified installations; whether a given charging installation or battery is itself classified (for example under rubric 12 of the classification list) and then follows Part 5 and its permit was not checked. Whether a charging point is 'fixed' and how installed power is counted across several points was not verified. The scope of chapter 6.13 is in lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9; heating, extinguishers, hot-work permit, smoking ban and A1 chimneys in these rooms (art. 6.13.2.5) are in lk-de557c70-7e07-4158-83a1-c55b6ebec0b9.","Passage p-fe38a89c61bd96dcf5a9d92d also contains the heading of annex 5.3.2, 48°, used in another proposition. Electrical and technical charging conditions under the Energy Decree are in other propositions (for example lk-9972e52d-3d6c-4c75-9e44-4c104986450e).","LR5 improvement 2026-12-15: split from the compound record lk-0a2b09e7-1e5b-406e-b7f4-0a657df8da10, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled three duties with different triggers; both blind reviews (-a and -b) found its title implied that all fixed charging installations are covered and that it never said chapter 6.13 concerns non-classified installations. This record states the separation distances of art. 6.13.2.6 § 2. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0a2b09e7-1e5b-406e-b7f4-0a657df8da10","evidenceIds":["e1"],"note":"Atomic successor: art. 6.13.2.6 § 2 (separation from GHS02, flammable-liquid and group 1 gas storage)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e7","e8","e5"],"note":"Start of the archived version of VLAREM II art. 6.13.2.6: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423

- inputSha256: `3c42fd2c543d5377069a2b7b435128741267e82276a320fb08293c18d1e2bade`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e470ba957c0325a64d136143 (context), flemish-vlarem-ii-1995/p-77bb25f05e5556b37ad3644c (cited), flemish-vlarem-ii-1995/p-e0fc41042f289e9b6cc62c2b (context), flemish-vlarem-ii-1995/p-19c33a7693cedd7fb89de47d (cited), flemish-vlarem-ii-1995/p-045e57febad1369a0b37196c (context), flemish-vlarem-ii-1995/p-57fe4a568ff839b6a1c4fa61 (context), flemish-vlarem-ii-1995/p-214a1397736e9100e7a523e5 (cited), flemish-vlarem-ii-1995/p-2d73abee04813caf6198ec99 (context), flemish-industrial-emissions-decree-2026-10-01/p-49d53191dccdae7fa7027151 (context), flemish-industrial-emissions-decree-2026-10-01/p-d236574b34ed7305239333dd (cited), flemish-industrial-emissions-decree-2026-10-01/p-b8a7618044f530a947146eec (context), flemish-industrial-emissions-decree-2026-10-01/p-95dd417bfc112566aac2abbb (context), flemish-industrial-emissions-decree-2026-10-01/p-0b38ace441c1329b577b77a9 (cited), flemish-industrial-emissions-decree-2026-10-01/p-4570b75ce20a367b3bf6f4f7 (context), flemish-vlarem-ii-1995/p-a7a8f80a0cee093e2582c5ae (cited), flemish-vlarem-ii-1995/p-0c99aaf635fd24d061767353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 § 7, second paragraph, last sentence (version from 3 November 2026): the environmental coordinator signs the reports of the quarterly checks and the annual reports","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77bb25f05e5556b37ad3644c","versionStart":"2026-11-03","quote":"Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-19c33a7693cedd7fb89de47d","versionStart":"2026-11-03","quote":"De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “A” is aangeduid, stelt een milieucoördinator van het eerste niveau aan.\nDe exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “B” is aangeduid, stelt een milieucoördinator van het tweede niveau aan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-214a1397736e9100e7a523e5","versionStart":"2026-11-03","quote":"De verslagen van de trimestriële controles en de jaarverslagen worden ondertekend door de milieucoördinator."},{"id":"e4","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-d236574b34ed7305239333dd","quote":"wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7a8f80a0cee093e2582c5ae","versionStart":"2026-11-03","quote":"ART. 4.1.9.2.2. (vanaf 2026-11-03)"}],"actor":{"text":"The environmental coordinator whom the operator of a first- or second-class installation or activity marked A or B in column 5 of the classification list appoints.","evidenceIds":["e1","e2"]},"action":{"text":"Signs the reports of the quarterly checks and the annual reports.","evidenceIds":["e3"]},"conditions":[{"text":"The installation or activity is of the first or second class and marked A or B in column 5 of the classification list.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Section 4.1.9 in this wording applies from 3 November 2026.","evidenceIds":["e4","e5"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data: the cited articles carry a version from 3 November 2026 with no end date, enacted by art. 15 of the Flemish government decree of 1 October 2026 on industrial emissions (in force 3 November 2026), which replaced section 4.1.9. The authentic Official Gazette text was not compared beyond the archived copies; force on 11 December 2026 was not re-verified.","The rest of § 7 (applying the norms and codes of good practice, documents clear enough to check compliance, confidentiality even after the function ends, quality, objectivity and independence) was read and is not claimed. The quarterly check is stated in lk-5ac71299-6e0b-4c6e-930e-5a045d314341 and the annual report in lk-8af59d96-0650-48cf-8368-a91e046d33e5.","Negative scenario: other documents the coordinator delivers are not covered by this signature sentence.","LR5 improvement 2026-12-11: split from lk-a5644624-215d-4807-9741-623cc4e49322 (signature only); the original attributed this sentence to art. 4.1.9.2.3, but it sits in art. 4.1.9.2.2 § 7 (passage p-214a1397736e9100e7a523e5).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a5644624-215d-4807-9741-623cc4e49322","evidenceIds":["e3"],"note":"Signature part of the compound record; e3 repeats the original's e8."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6","e3","e4","e5"],"note":"Section 4.1.9 of VLAREM II, with art. 4.1.9.2.2, was replaced by the Flemish government decree of 1 October 2026 on industrial emissions, in force on 3 November 2026. That decree was published only on 20 November 2026. The earlier section held comparable rules in another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66823804-3150-4460-9b0c-8e13b858e6f9

- inputSha256: `5b306cfd54fdcf280d8e1b9fb15062cd7c9bace08d1ab06ef8ad85cb3e112293`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0e7982394fbcb8339ab42f41 (cited), flemish-vlarem-ii-1995/p-8ea3a6976d956aa61866630c (cited), flemish-vlarem-ii-1995/p-753e7c0528b92092bdd12c7a (context), flemish-vlarem-ii-1995/p-0eb0fe78995e24febe707f06 (context), flemish-vlarem-ii-1995/p-e15c4e2489ceef55a1caced5 (cited), flemish-vlarem-ii-1995/p-19b55427123c37ef75b107c8 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-129def66c2b5366e60362e59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66823804-3150-4460-9b0c-8e13b858e6f9","kind":"obligation","title":"VLAREM II art. 6.4.0.1, § 1 (Part 6, environmental conditions for non-classified installations; version from 5 September 2016): when asbestos is used or asbestos-containing products are worked on, the necessary measures are taken to reduce and prevent asbestos emissions to the environment and asbestos waste at source as far as reasonably possible, and also (without that qualifier) the necessary measures to ensure that asbestos fibres or dust are not released and no fibre-bearing liquids are lost during transport, loading and unloading of asbestos waste, that such waste is treated, packed or covered so that no asbestos particles enter the environment, that activities connected with working with asbestos-containing products cause no significant environmental pollution by asbestos fibres or dust, and that no asbestos enters the environment during demolition of asbestos-containing buildings, structures and installations or removal of asbestos from them, where the emission limit values of annex 4.4.2, 15° also apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ea3a6976d956aa61866630c","versionStart":"2016-09-05","quote":"§ 1. Overeenkomstig de EG-richtlijn 87/217/EEG van 19 maart 1987 dienen bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ea3a6976d956aa61866630c","versionStart":"2016-09-05","quote":"1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;\n2° afvalstoffen die asbestvezels of -stof bevatten, zodanig worden behandeld, verpakt zijn of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ea3a6976d956aa61866630c","versionStart":"2016-09-05","quote":"4° bij de sloop van asbestbevattende gebouwen, constructies en installaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen geen asbest in het milieu terechtkomt. Tevens zijn hierop van toepassing de emissiegrenswaarden zoals vermeld in bijlage 4.4.2, 15°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ea3a6976d956aa61866630c","versionStart":"2016-09-05","quote":"3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieuverontreiniging door asbestvezels of -stof veroorzaken;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e15c4e2489ceef55a1caced5","versionStart":"2025-12-05","quote":"15° de volgende vezelachtige silicaten (asbest) :"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e15c4e2489ceef55a1caced5","versionStart":"2025-12-05","quote":"- 5000 mo/uur of meer | | 0,1 mg/Nm3\n- < 5000 mo/uur | | 500 mg asbest/ uur"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ea3a6976d956aa61866630c","versionStart":"2016-09-05","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e7982394fbcb8339ab42f41","versionStart":"2016-09-05","quote":"ART. 6.4.0.1. (vanaf 2016-09-05)"}],"actor":{"text":"Anyone using asbestos or working with asbestos-containing products (the passage names no specific actor), under the Part 6 conditions for non-classified installations.","evidenceIds":["e1","e7"]},"action":{"text":"Take the necessary measures to reduce and prevent asbestos emissions to the environment and asbestos waste at source, as far as reasonably possible.","evidenceIds":["e1"]},"conditions":[{"text":"Part 6 sets environmental conditions for non-classified installations; its conditions apply generally unless otherwise provided (art. 6.1.0.1). For classified installations art. 4.7.0.1 has a parallel text (see limitations).","evidenceIds":["e7","e8"]},{"text":"The 'as far as reasonably possible' qualifier belongs to the first sentence (reduction and prevention at source); points 1° to 4° follow a separate sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') without that qualifier.","evidenceIds":["e1","e9"]},{"text":"Transport, loading and unloading of waste containing asbestos fibres or dust: no release to air and no loss of liquids that may contain fibres.","evidenceIds":["e2"]},{"text":"Waste containing asbestos fibres or dust is treated, packed or covered so that no asbestos particles enter the environment.","evidenceIds":["e2"]},{"text":"Activities connected with working with asbestos-containing products cause no significant environmental pollution by asbestos fibres or dust.","evidenceIds":["e4"]},{"text":"Demolition of asbestos-containing buildings, structures and installations and removal of asbestos from them: no asbestos enters the environment; the emission limit values of annex 4.4.2, 15° also apply.","evidenceIds":["e3"]}],"quantities":[{"text":"Annex 4.4.2, 15° (version from 5 December 2025), emission limit for asbestos by waste-gas flow: 0.1 mg/Nm3 at 5,000 or more per hour, 500 mg asbestos per hour below that. The flow unit is garbled in the saved copy ('mo/uur'); cubic metres per hour is a reading.","evidenceIds":["e5","e6"]}],"limitations":["Environmental rule in part 6 (non-classified installations); it sits beside the federal worker-protection rules on asbestos (Codex on well-being at work, title VI.3) and the Flemish asbestos-inventory rules, which were not read here. The sentence of § 1 on best available technologies when asbestos is used is not claimed here.","Art. 4.7.0.1 (classified installations, version from 1 March 2009) has a parallel text. Compared at the review of 10 December 2026: its first paragraph has the same four points but limits point 2° to waste deposited at permitted sites and does not refer to annex 4.4.2, 15°.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Not a permission: this article sets environmental duties only and does not allow using, placing on the market or removing asbestos. Restrictions under REACH (Regulation (EC) No 1907/2006, Annex XVII), the federal worker-protection and removal rules (Codex on well-being at work, book VI, title 3) and Flemish asbestos-inventory and waste rules constrain such work; none of them was read for this record and their content stays unknown here. Paragraphs 2 to 5 of the article (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools) are separate rules not stated here.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b and the GPT-6.2 review chatgpt-p1020): the title no longer attaches 'as far as reasonably possible' to points 1° to 4° and now includes point 3°; the Part 6 scope (non-classified installations, art. 6.1.0.1) is stated with evidence; the record says it grants no permission and names the unread REACH, worker-protection and removal rules. Kept as one record: § 1 is one duty of one actor with one trigger, and points 1° to 4° are required results of it.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-05","evidenceIds":["e5","e6","e10","e1"],"note":"Latest start among the parts: the asbestos emission limits of annex 4.4.2, 15°, stand in their version from 5 December 2025. VLAREM II art. 6.4.0.1 § 1 itself has stood in this wording since 5 September 2016, so for the other measures the date is later than strictly necessary. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67fd18a5-8c1c-4406-b75b-96906307bddd

- inputSha256: `b415db6dc27e96df45a31d7fee3da174f5af23b64715df043f6b39e7f1255bd2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (context), flemish-vlarem-ii-1995/p-4e2c2e692efa65a0db5cc381 (context), flemish-vlarem-ii-1995/p-3f0768264cf97e3ae5065c08 (cited), flemish-vlarem-ii-1995/p-1e1c7f43835c4003fa42e83b (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67fd18a5-8c1c-4406-b75b-96906307bddd","kind":"obligation","title":"VLAREM II art. 6.13.2.5, fourth paragraph, 1° (non-classified transformers, batteries and charging installations of chapter 6.13, from 12 December 2022): in rooms housing fixed transformers, fixed non-dry batteries or fixed charging installations, work with tools producing sparks, a naked flame or a hot spot above 400 °C may be done only with a fire permit, a prior written authorisation from the employer or its appointee setting all arrangements and conditions for doing the work safely; without prejudice to the ARAB and the Code on well-being at work","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"In de lokalen, vermeld in het eerste lid, gelden de volgende verplichtingen:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"1° met behoud van de toepassing van het Algemeen Reglement voor de Arbeidsbescherming en de codex over het welzijn op het werk mogen werkzaamheden met gereedschappen die vonken, gensters, een blanke vlam of een hittepunt met een temperatuur van boven de 400 ° C opwekken, alleen uitgevoerd worden met een vuurvergunning. Een vuurvergunning is een voorafgaandelijk geschreven machtiging die de werkgever of zijn aangestelde verleent, waarin alle afspraken en voorwaarden opgenomen zijn om een bepaald werk veilig uit te voeren;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"ART 6.13.2.5. (vanaf 2022-12-12)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of rooms housing fixed transformers, fixed batteries that are not dry batteries, or fixed battery-charging installations within the scope of chapter 6.13 (non-classified installations); the article is worded passively.","evidenceIds":["e1","e8","e9"]},"action":{"text":"Allows work with tools that produce sparks, a naked flame or a hot spot above 400 °C in the rooms only under a fire permit, a prior written authorisation granted by the employer or its appointee that contains all arrangements and conditions for doing the work safely.","evidenceIds":["e10"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations; chapter 6.13 and its section 6.13.2 apply to mobile transformers of 100 kVA or more on a site for actual construction, demolition or road works, other transformers of 100 kVA up to 1000 kVA, fixed batteries whose capacity in Ah times terminal voltage in V exceeds 10,000, and fixed installations (charging points and the like) of more than 10 kW total installed power for charging batteries, whether or not part of a vehicle (art. 6.13.1.1, 1° to 4°, and art. 6.13.2.1).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},{"text":"Applies without prejudice to the General Regulation for Labour Protection (ARAB) and the Code on well-being at work.","evidenceIds":["e10"]}],"quantities":[{"text":"Hot-spot threshold above 400 °C.","evidenceIds":["e10"]}],"limitations":["Split in LR5 from lk-de557c70-7e07-4158-83a1-c55b6ebec0b9; passages: p-3f0768264cf97e3ae5065c08 (art. 6.13.2.5), p-36e238dc91ad289c98f8ff58 (art. 6.13.1.1), p-8aebb31d879d55fb1eab2bea (art. 6.13.2.1), p-b91530af477835aa355d543a (Part 6 heading).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","For contractors working in another employer's establishment, the federal Code on well-being at work has its own prior written permission for work adding a fire risk (see lk-c6e74e41-1743-4e19-9fd1-32a3abd85059); how the two permits relate was not analysed.","Transitional rules: no transitional provision for existing rooms was found in chapter 6.13 as archived (arts. 6.13.1.1 to 6.13.2.6, from 12 December 2022, read); only art. 6.13.2.2 gives existing transformers until a first renewal, change, replacement or move for the liquid-tight bund. Whether another transitional rule applies is unknown.","Art. 5.12.0.4 sets similar duties for rooms of classified rubric 12 installations; only its fire-permit item is proposed, in lk-b98fd70f-b0bb-47ee-beab-49e468d8cebf. The Synergrid C2/112 exception of art. 6.13.2.5 has no counterpart in art. 5.12.0.4.","LR5 improvement 2026-12-15: split from the compound record lk-de557c70-7e07-4158-83a1-c55b6ebec0b9, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found merged two articles with different scopes (art. 6.13.2.5 and art. 5.12.0.4) and five separate duties, letting the C2/112 exception read as applying to rubric 12; this record states 1°, fire permit for hot work, with the scope of arts. 6.13.1.1 and 6.13.2.1. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-de557c70-7e07-4158-83a1-c55b6ebec0b9","evidenceIds":["e10"],"note":"Atomic successor: art. 6.13.2.5, fourth paragraph (1°, fire permit for hot work)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e11","e12","e8"],"note":"Start of the archived version of VLAREM II art. 6.13.2.5: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-70feceeb-715c-42bd-8de8-4bfa092e5579

- inputSha256: `a1a5dc737a09074d330a68341698363cd0a371403cc7dd77d2e23d0585ded2bb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context), flemish-vlarem-ii-1995/p-456e951fd3b2b9ba0805da11 (cited), flemish-vlarem-ii-1995/p-13b39b2c8127604693b577ce (cited), flemish-vlarem-ii-1995/p-564430d35758da4dc5ae8da9 (context), flemish-vlarem-ii-1995/p-8df7e6d2fb21dbf081f58181 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70feceeb-715c-42bd-8de8-4bfa092e5579","kind":"obligation","title":"VLAREM II art. 5.16.4.4.8, § 1 (LPG refuelling stations of subrubric 16.4, subsection 5.16.4.4): every damage is repaired within the shortest possible time; not for loading and unloading of tank trucks, tank wagons and loading vessels, and an environmental permit may set deviating conditions for in-company LPG refuelling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-13b39b2c8127604693b577ce","versionStart":"2019-10-01","quote":"§ 1. Elke beschadiging moet binnen de kortst moge­lijke tijd worden her­steld."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-456e951fd3b2b9ba0805da11","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.8. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 that refuels motor vehicles with LPG (subsection 5.16.4.4, general conditions of art. 5.16.4.4.0); § 1 is worded passively and names no actor.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Repairs every damage within the shortest possible time.","evidenceIds":["e5"]},"conditions":[{"text":"Section 5.16.4 applies to the installations of subrubric 16.4 of the classification list; subsection 5.16.4.4 sets the conditions for non-domestic filling of portable containers and refuelling of motor vehicles with LPG.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and loading vessels.","evidenceIds":["e2"]},{"text":"For refuelling with LPG of motor vehicles that stay within the company and are refuelled on site, the environmental permit may impose conditions that deviate from subsection 5.16.4.4.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-c3acfe3f-c5af-4a23-9299-4e6a274328e9; passages: p-13b39b2c8127604693b577ce (§ 1), p-f3480a381e2960978446f584 (art. 5.16.4.1.1), p-856abbf196f87981d9073c1f (art. 5.16.4.4.0).","Archived VLAREM II consolidation (Codex Vlaanderen open data, plain text, SHA-256 1acee144…, versions in force on 6 December 2026 according to the source register); the article heading gives the start date of the archived wording and the passages have no version ID. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified.","The text does not say what 'damage' covers (station installation only or also the forecourt) or set a deadline beyond 'the shortest possible time'; both are left unknown.","Transitional rules: no transitional provision for existing stations was found for art. 5.16.4.4.8 in the archive; the dated rules for LPG stations permitted before 1 July 2014 (art. 5.16.4.4.0, 4° and 5°, construction under annex 5.16.6.2 by 1 January 2019, and art. 5.16.4.4.12, coupling of emergency stops) concern other duties. Whether an older permit or another transitional rule still governs a given station is unknown.","LR5 improvement 2026-12-15: split from the compound record lk-c3acfe3f-c5af-4a23-9299-4e6a274328e9, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found joined the § 1 damage-repair duty with the separate § 2 hot-work rule; this record states § 1 with the scope of art. 5.16.4.1.1 and the exceptions of arts. 5.16.4.1.1 and 5.16.4.4.0, 6°. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c3acfe3f-c5af-4a23-9299-4e6a274328e9","evidenceIds":["e5"],"note":"Atomic successor: art. 5.16.4.4.8, § 1 (repair of damage)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e6","e5","e4"],"note":"Start of the archived versions of VLAREM II arts. 5.16.4.4.8 and 5.16.4.4.0. The Codex shows no start date for the scope article 5.16.4.1.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6

- inputSha256: `cc5e5a8d0c5ef4ad8286aa68ee443664321e68edb8fcff65ee58e57602705180`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e470ba957c0325a64d136143 (context), flemish-vlarem-ii-1995/p-77bb25f05e5556b37ad3644c (cited), flemish-vlarem-ii-1995/p-e0fc41042f289e9b6cc62c2b (context), flemish-vlarem-ii-1995/p-19c33a7693cedd7fb89de47d (cited), flemish-vlarem-ii-1995/p-045e57febad1369a0b37196c (context), flemish-vlarem-ii-1995/p-c6704cd39ea95572aaaae14e (context), flemish-vlarem-ii-1995/p-87f3905b22136d2222b1b1e3 (cited), flemish-vlarem-ii-1995/p-175512dc1fcca59c3b9eb741 (context), flemish-industrial-emissions-decree-2026-10-01/p-30946c15308755ad0982b554 (context), flemish-industrial-emissions-decree-2026-10-01/p-d242d8d09109471aec09dec5 (cited), flemish-industrial-emissions-decree-2026-10-01/p-0d3a7534294b3ca9840eddcb (context), flemish-industrial-emissions-decree-2026-10-01/p-49d53191dccdae7fa7027151 (context), flemish-industrial-emissions-decree-2026-10-01/p-d236574b34ed7305239333dd (cited), flemish-industrial-emissions-decree-2026-10-01/p-b8a7618044f530a947146eec (context), flemish-industrial-emissions-decree-2026-10-01/p-95dd417bfc112566aac2abbb (context), flemish-industrial-emissions-decree-2026-10-01/p-0b38ace441c1329b577b77a9 (cited), flemish-industrial-emissions-decree-2026-10-01/p-4570b75ce20a367b3bf6f4f7 (context), flemish-dabm-decree-1995/p-a58609721e4671e319b608aa (context), flemish-dabm-decree-1995/p-57afb5df8b0a458e5df2343b (cited), flemish-dabm-decree-1995/p-2aeab44d362956af6b767e0a (cited), flemish-dabm-decree-1995/p-723e563840c82edfcbc68c3e (cited), flemish-dabm-decree-1995/p-56aa42b25869311391ff474b (context), flemish-dabm-amendment-decree-2026-07-10/p-1e61df1bab9a97b678c2c249 (context), flemish-dabm-amendment-decree-2026-07-10/p-b56c7a9d9ec2c19527654f9a (cited), flemish-dabm-amendment-decree-2026-07-10/p-8d406cff1cdef8f3bbb9c89b (context), flemish-dabm-amendment-decree-2026-07-10/p-ed5d33457c8a4da5b98b54c7 (context), flemish-dabm-amendment-decree-2026-07-10/p-4b8541450932728292c2c06f (cited), flemish-dabm-amendment-decree-2026-07-10/p-1617ea96699932cd15cd39db (context), flemish-vlarem-ii-1995/p-a7a8f80a0cee093e2582c5ae (cited), flemish-vlarem-ii-1995/p-0c99aaf635fd24d061767353 (cited), flemish-vlarem-ii-1995/p-2b30b7ebfafc5426b5e5d3ed (context), flemish-dabm-amendment-decree-2026-07-10/p-7cbcb75faf86b2fb50ec5da6 (cited), flemish-dabm-amendment-decree-2026-07-10/p-2b622b2ab110673c3513fff6 (cited), flemish-dabm-amendment-decree-2026-07-10/p-8fa11bc8dae3ce2778ed97b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 § 4 (version from 3 November 2026): an environmental coordinator follows relevant continuing training of at least thirty hours per calendar year; when the coordinator is an employee of the operator, training time counts as normal working time; the operator pays the training costs; hours spent that year on the supplementary course for coordinators count against the thirty hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77bb25f05e5556b37ad3644c","versionStart":"2026-11-03","quote":"Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-19c33a7693cedd7fb89de47d","versionStart":"2026-11-03","quote":"De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “A” is aangeduid, stelt een milieucoördinator van het eerste niveau aan.\nDe exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “B” is aangeduid, stelt een milieucoördinator van het tweede niveau aan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87f3905b22136d2222b1b1e3","versionStart":"2026-11-03","quote":"De milieucoördinator schoolt zich permanent bij inzake mi­lieu­we­ten­schappen, inclusief milieutech­nolo­gie en -recht door relevante bijscholingen te volgen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87f3905b22136d2222b1b1e3","versionStart":"2026-11-03","quote":"De bijscholing van de milieucoördi­nator be­draagt ten minste dertig uur per kalender­jaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als nor­male werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87f3905b22136d2222b1b1e3","versionStart":"2026-11-03","quote":"De kosten die horen bij de bijscholing, wor­den ver­goed door de ex­ploitant."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87f3905b22136d2222b1b1e3","versionStart":"2026-11-03","quote":"De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3."},{"id":"e7","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-d242d8d09109471aec09dec5","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit."},{"id":"e8","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-d236574b34ed7305239333dd","quote":"wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:"},{"id":"e9","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-57afb5df8b0a458e5df2343b","versionStart":"2026-11-03","quote":"Als milieucoördinator kan alleen een persoon worden aangesteld die over de vereiste kwalificaties en competenties beschikt om de opdrachten en doelstellingen, vermeld in artikel 3.2.2, eerste lid, naar behoren te vervullen."},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-2aeab44d362956af6b767e0a","versionStart":"2026-11-03","quote":"De Vlaamse Regering kan nadere eisen stellen voor de modaliteiten van de aanstelling of vervanging, de opleiding, de beroepservaring en de overige voorwaarden waaraan de milieucoördinator moet voldoen en ter controle ervan."},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-723e563840c82edfcbc68c3e","versionStart":"2026-11-03","quote":"De exploitant doet het nodige opdat de milieucoördinator zijn taak naar behoren kan vervullen."},{"id":"e13","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-b56c7a9d9ec2c19527654f9a","quote":"Art. 5. Artikel 3.2.1 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 27 maart 2009, 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:"},{"id":"e14","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-4b8541450932728292c2c06f","quote":"Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027."},{"id":"e15","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77bb25f05e5556b37ad3644c","versionStart":"2026-11-03","quote":"De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0c99aaf635fd24d061767353","versionStart":"2026-11-03","quote":"Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördi­nator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft."},{"id":"e18","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-7cbcb75faf86b2fb50ec5da6","quote":"Art. 7. Artikel 3.2.3 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:"},{"id":"e19","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-2b622b2ab110673c3513fff6","quote":"Art. 8. In artikel 3.2.4 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995, worden de volgende wijzigingen aangebracht:\n1° de woorden \"is gehouden het nodige te doen\" worden vervangen door de woorden \"doet het nodige\";\n2° de zin \"Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist.\" wordt opgeheven."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7a8f80a0cee093e2582c5ae","versionStart":"2026-11-03","quote":"ART. 4.1.9.2.2. (vanaf 2026-11-03)"}],"actor":{"text":"The operator of a classified installation or activity of the first or second class marked A or B in column 5 of the classification list, and the environmental coordinator it appoints (for example a contractor whose depot holds such an installation).","evidenceIds":["e1","e2"]},"action":{"text":"The environmental coordinator keeps up to date in environmental science, technology and law by following relevant continuing training; the operator reimburses the training costs.","evidenceIds":["e3","e5"]},"conditions":[{"text":"Training time counts as normal working time when the coordinator is an employee of the operator of the classified installation or activity.","evidenceIds":["e4","e7"]},{"text":"The decree basis: only a person with the qualifications and competences required to perform the coordinator's tasks properly may be appointed, and the Flemish Government may set further requirements on appointment or replacement, training, professional experience and the other conditions the coordinator must meet, and on checking them (DABM art. 3.2.3). Section 4.1.9 of VLAREM II is adopted to implement title III of the DABM (art. 4.1.9.1.1), and art. 4.1.9.2.2, § 1 applies without prejudice to DABM art. 3.2.3.","evidenceIds":["e10","e11","e16","e17"]},{"text":"The operator does what is needed so that the coordinator can perform the task properly (DABM art. 3.2.4).","evidenceIds":["e12"]}],"exceptions":[{"text":"The coordinator is exempt from the annual training for the number of hours spent in the same calendar year on the supplementary course for environmental coordinators (§§ 2 and 3).","evidenceIds":["e6"]}],"timing":[{"text":"The duty runs per calendar year; the rewritten section 4.1.9 applies from 3 November 2026.","evidenceIds":["e4","e8","e9"]},{"text":"The DABM articles quoted here are in the wording of the decree of 10 July 2026 amending the DABM (numac 2026006084, Gazette 13 August 2026), which replaces arts. 3.2.1 and 3.2.3 (arts. 5 and 7), amends art. 3.2.4 (art. 8) and enters into force on a date set by the Flemish Government and at the latest on 1 January 2027 (art. 23); art. 76, 1° of the decree of 1 October 2026 on industrial emissions sets that date at 3 November 2026.","evidenceIds":["e13","e18","e19","e14","e15","e9"]}],"quantities":[{"text":"At least thirty hours of continuing training per calendar year.","evidenceIds":["e4","e7"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026: the cited articles carry a version from 3 November 2026 with no end date. They were enacted by art. 15 of the Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026), which replaced section 4.1.9 (published after its date of entry into force). Earlier versions of the coordinator articles (4.1.9.1.2 and 4.1.9.1.3, from 1 October 2019) remain in the archive without an end date; they are superseded. The authentic Official Gazette text was not compared beyond the Justel copy.","The thirty-hour rule, its treatment as working time for an employee coordinator and the cost rule were already in the earlier art. 4.1.9.1.2 (version from 1 October 2019), which also listed courses, seminars and study days and limited seminars to general environmental topics; the new text only says 'relevante bijscholingen'. What counts as relevant training, and how training hours outside normal working hours are paid, was not researched (labour law, PC 124 rules).","Which installations of a construction company are marked A or B in column 5 depends on the classification list rubrics and thresholds. Rubrics 10 to 15 and 21 to 29 are now saved as well (flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 and flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03), but the extracted rows carry no column headings, so which letter is in column 5 was not determined for any rubric in this proposition. Reviewer's pointer, read by position and not claimed: art. 40 of the decree of 1 October 2026 names column 6 of the list for environmental management systems (codes M1 and M2) and column 7 for VLAREBO, and art. 4.1.9.3.1 also places M1 and M2 in column 6. In the extracted rows the class figure is followed by four cells; where an M code is present it is the third of them, so the second would be column 5. On that count row 29.5.4, 3° (class 1) shows B in column 5, rows 29.5.4, 2° (class 2) show nothing there, and the letter A at the end of rows 15.2 and 15.3 stands in the last column, not in column 5.","Overlap: the same paragraph is also proposed from the amending decree's own text (Codex copy flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01) as lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a. This proposition quotes the consolidated VLAREM II text.","DABM title III, chapter II (arts. 3.2.1 to 3.2.7 of the decree of 5 April 1995, source flemish-dabm-decree-1995, versions from 3 November 2026 with no end date) was read on 10 December 2026. Art. 3.2.6 (the Flemish Government sets which information is given to the committee for prevention and protection at work) and art. 3.2.7 (the Flemish administration processes coordinators' personal data, including the appointment file, and keeps it for up to twenty years after the coordinator's tasks end) concern the government and the administration and are not claimed. Art. 3.3.2 (the Flemish Government decides for which installations an environmental management system is verified, certified or audited) was read and is not claimed. The decree itself sets no number of training hours: the thirty hours come from VLAREM II art. 4.1.9.2.2, § 4, as a further requirement of the kind art. 3.2.3, § 2 allows.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-dabm-amendment-decree-2026-07-10, flemish-industrial-emissions-decree-2026-10-01 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e20","e3","e4","e5","e6","e8","e9"],"note":"Section 4.1.9 of VLAREM II, with art. 4.1.9.2.2, was replaced by the Flemish government decree of 1 October 2026 on industrial emissions, in force on 3 November 2026. That decree was published only on 20 November 2026. The DABM articles quoted with it also stand in their version from 3 November 2026. The earlier section held comparable rules in another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-c1e867213a6a4b2897152894 (context by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
§ 3. Leidingen met ontvlambare gassen van gevarencategorie 1 of ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3 volgens de CLP-verordening zijn in lokalen waarin springstoffen worden opgeslagen, alsmede in de muren, de zoldering en de vloer ervan verboden.
```

### flemish-vlarem-ii-1995 p-f4479e4d1bd332b9c636c2ea (cited by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
§ 4. Het opslaan van andere gemakkelijk brandbare materialen of producten gekenmerkt door het gevarenpictogram GHS01 of GHS02 volgens de CLP-verordening, in lokalen waarin springstoffen worden opgeslagen is verboden.
```

### flemish-vlarem-ii-1995 p-db3f60af493a6444c6573ef5 (context by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
§ 5. Onverminderd de bepalingen van hoofdstuk 4.1. beschikt de inrichting over een voldoend aantal geschikte, gebruiksklare en gemakkelijk te bereiken blustoestellen. Deze blustoestellen worden tenminste jaarlijks op hun goede werking gecontroleerd door de leverancier of een bevoegd deskundige. De attesten met datum en uitslag van deze controle worden ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-0d14201849589d34d5902ecc (context by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
ART. 5.38.0.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-6d955f18dd8a3486c41e54da (cited by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrich­tin­gen bedoeld in rubriek 38 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-9d5b8db765e4625fdbbf4195 (cited by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
§ 2. De bepalingen van dit hoofdstuk laten onverlet de regle­mentaire bepalin­gen ter uitvoering van de wet van 28 mei 1956 betreffende de ontplof­bare en voor deflag­ra­tie vatbare stoffen en mengsels en de daar­mee gela­den tuigen.
```

### flemish-vlarem-ii-1995 p-c0ebbb91eeef8868e78c4a0b (context by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
ART. 5.40.0.1. (vanaf )
Voor inrichtingen, bedoeld onder ru­briek 40 van de indelings­lijst, worden geen secto­rale voor­schriften bepaald. De alge­mene bepalingen en eventueel toe­passelijke sectorale en bij­zondere voor­waarden zijn onverminderd van toepas­sing.
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-7b7d59c9bc4c308dcc9379fb (context by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
- Er is op 2 juni 2026 bij de Milieu- en Natuurraad van Vlaanderen een aanvraag ingediend voor advies. De Minaraad heeft op 9 juni 2026 laten weten geen advies te verlenen.
- Er is op 2 juni 2026 bij de Sociaal-Economische Raad van Vlaanderen een aanvraag ingediend voor advies. De SERV heeft op 15 juni 2026 laten weten geen advies te verlenen.
- De Raad van State heeft advies 79.799/1/V gegeven op 14 augustus 2026, met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-1ae450f7aacb3d9786fd9473 (cited by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
ART 1. (vanaf 2026-11-03)
In bijlage 1 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, wordt rubriek 38.1 vervangen door wat volgt:
“
38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 | M | A | | | B
".
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-5fed1e84ae23034b34f2798d (cited by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
ART 2. (vanaf 2026-11-03)
Dit besluit treedt in werking op 3 november 2026.
```

### flemish-vlarem-ii-1995 p-13425bd33f9607c34f93a1eb (context by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
ART. 5.32.10.7. (vanaf 2019-10-01)
Specifieke luchtemmissievoorwaarden voor indoorkartings met vaar- of motorvoertuigen met ontploffingsmotoren
Binnen een periode van zes maanden na het verkrijgen van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden op initiatief van en op kosten van de exploitant door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, metingen van CO uitgevoerd in de racehal. Die metingen worden bij normale werking en in de meest slechte omstandigheden uitgevoerd. Deze metingen worden ter evaluatie voorgelegd aan de gezondheidsinspectie en aan de milieudienst van de gemeente.
Tijdens het racen moet de racehal steeds optimaal geventileerd worden om de schadelijke uitlaatgassen af te voeren. Het gehalte aan koolmonoxide (CO) wordt als indicator beschouwd. De ventilatie, hetzij natuurlijk, hetzij door middel van extractoren of mechanische ventilatie, moet zo efficiënt zijn dat nergens in de racehal een CO-gehalte van 50 ppm overschreden wordt en dat over een glijdende uitmiddelingstijd van 8 uren de concentratie maximaal 25 ppm bedraagt. Zo nodig wordt een pauze voorzien om de hal optimaal te verluchten.
In de racehal wordt een CO-detector met alarm geplaatst op een voor de binnenluchtkwaliteit representatief punt, op afstand van de ventilatie-openingen. De detector geeft een auditief en visueel signaal bij een concentratie van 50 ppm CO in de lucht van de racehal. Bij die concentratie worden onmiddellijk alle activiteiten stilgelegd tot normalisatie van de luchtkwaliteit. De detector wordt jaarlijks door een installateur gekeurd.
```

### flemish-vlarem-ii-1995 p-6b2a4070f280e8cbac16ed84 (cited by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
ART. 5.38.0.3. (vanaf 2019-10-01)
Brandvoorkoming en -bestrijding
```

### flemish-vlarem-ii-1995 p-3f2c53b2bd5e63a355cdf2ec (context by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
§ 1. De verwarming van lokalen waarin springstoffen worden opgeslagen mag niet geschieden met toestellen die een vlam of gloeiend oppervlak vertonen.
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-2c70b77fd2076f40bbceebdf (context by lk-30307aa3-155e-42b8-aecf-b52f212697e0)

```text
ART 3. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-a18d37738d655e332f8a2a0e (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
§2. Een duidelijk zichtbaar bericht verbiedt de toegang tot de opslagplaats aan de personen die vreemd zijn aan de inrichting en aan diegenen die er niet door hun beroepsbezigheden geroepen zijn.
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (cited by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (cited by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f5dddf9c7177d7947f7f4e93 (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.17.3.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc, lk-48c19ae8-b4f4-4f60-904f-6080338bd13c, lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc, lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-dc59f818ffe4d33768c3e587 (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.16.2.2.4. (vanaf 2014-10-04)
Elke aanwezige vergister wordt gebouwd volgens de regels van goed vakmanschap onder het toezicht en volgens de richtlijnen van een architect of een burgerlijk ingenieur architect of een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde of een persoon met een gelijkwaardig diploma. Voor installaties vergund vanaf 1 juli 2014, wordt na afwerking van de bouw, door de voormelde deskundige een attest afgeleverd dat aantoont dat de bouwwerken werden uitgevoerd conform de regels van goed vakmanschap. Dat attest wordt ter inzage gehouden van de toezichthouder.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-e8071f2906cef81ba7627fb7 (cited by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.16.4.2.2. (vanaf 2015-06-01)
Met behoud van de toepassing van subafdeling 5.17.3.2 worden de acetyleengasflessen in de periode onmiddellijk volgend op het vullen, geplaatst onder een luifel of afdak teneinde ze te vrijwaren van de inwerking van zonnestralen.
```

### flemish-vlarem-ii-1995 p-0c9eb4e9cc72106238b48d0c (context by lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc)

```text
ART. 5.16.4.3.6. (vanaf 2014-10-04)
Controles
```

### flemish-vlarem-ii-1995 p-2463ac3168a47ab8a3d703d1 (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
ART. 5.17.1.3. (vanaf 2017-02-23)
De exploitant van een inrichting waar gevaarlijke stoffen aanwezig zijn in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, kolom 2 van deel 1 en 2, bij dit besluit, stelt een preventiebeleid voor zware ongevallen vast. Dat beleid staat borg voor een hoog beschermingsniveau van de menselijke gezondheid en het milieu en is evenredig met de gevaren van zware ongevallen.
De exploitant stelt een document op waarin hij dat beleid beschrijft. Het bevat de algemene doelen van en de beginselen voor het handelen van de exploitant, alsook de rol en de verantwoordelijkheid van het management, en de verbintenis de beheersing van gevaren van zware ongevallen continu te verbeteren en een hoog beschermingsniveau te waarborgen. De exploitant houdt het document ter beschikking van de bevoegde inspectiediensten.
Het tweede lid is niet van toepassing als de exploitant een document heeft opgesteld dat het preventiebeleid voor zware ongevallen beschrijft vóór de inwerkingtreding van het samenwerkingsakkoord van 1 juni 2006 tussen de Federale Staat, het Vlaamse Gewest, het Waalse Gewest en het Brussels Hoofdstedelijk Gewest tot wijziging van het samewerkingsakkoord van 21 juni 1999 tussen de Federale Staat, het Vlaamse Gewest, het Waalse Gewest en het Brusselse Hoofdstedelijke Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, en de informatie die opgenomen is in het document, beantwoordt aan de voorwaarden, vermeld in het tweede lid, en ongewijzigd is gebleven.
De exploitant voert het preventiebeleid voor zware ongevallen uit, met passende middelen, structuren en een veiligheidsbeheersysteem, in overeenstemming met bijlage 5bis. Het veiligheidsbeheersysteem is gebaseerd op de evaluatie van de risico's en is evenredig met de gevaren van zware ongevallen, de activiteiten en de complexiteit van de organisatie van de inrichting.
De exploitant herziet het preventiebeleid voor zware ongevallen periodiek en ten minste om de vijf jaar. Voor zover dat nodig is, stuurt de exploitant het preventiebeleid bij en past hij het document, vermeld in het tweede lid, aan overeenkomstig die bijsturing.
```

### flemish-vlarem-ii-1995 p-b983a99f96f889cdfc0c4065 (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
ART. 5.17.2.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-f336528adab68e8ff9f9ef8a (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§1. Tussen een stockeringszone voor aerosolen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.2.1, §2, enerzijds en de overige elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, zoals in bijlage 5.17.1 aangegeven.
```

### flemish-vlarem-ii-1995 p-a1e6cc5cbfe733793b75a4e3 (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§2 De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in bijlage 5.17.1.
```

### flemish-vlarem-ii-1995 p-613f2109681f85d9a4a0f22a (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§3. De scheidingsafstanden, vermeld in bijlage 5.17.1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm gemeten wordt, tussen de beschouwde stockeringszone en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de minimale scheidingafstanden, vermeld in bijlage 5.17.1.
Het veiligheidsscherm is ofwel van metselwerk met een dikte van ten minste achttien cm, ofwel van beton met een dikte van ten minste tien cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficiënt heeft. Voor de open opslagplaatsen tot en met een netto inhoud van 10.000 l volstaat een dicht en onbrandbaar scherm.
```

### flemish-vlarem-ii-1995 p-9ccef12808aba448902c4ced (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§4. De stockeringszones worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte.
```

### flemish-vlarem-ii-1995 p-1ba9f9e5ad6c1e3d257ebee9 (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-vlarem-ii-1995 p-8993d9f3bf3c2c1964d12c1c (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
ART. 5.17.3.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-d7bb7622496979dfc4c63119 (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§1. Voor de toepasselijke scheidingsafstand wordt rekening gehouden met alle onderstaande tabellen van scheidingsafstanden. De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in de tabellen.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-691f6a9b1154ac250f77b9fa (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§2. Alle aangeduide scheidingsafstanden zijn uitgedrukt in meter.
A. Scheidingsafstanden voor opslagplaatsen voor aerosolen
Afstand | groep 1 | groep 2 | groep 3 | groep 4
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/2* | 5 | 0
opslag brandbare vloeistoffen bovengronds | 5 | 5/2* | 5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 7,5/2* | 7,5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 2 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS03 bovengronds | 7,5 | 0 | 0 | 0
Opslag van gevaarlijke gassen in verplaatsbare recipiënten | 2 | 2 | 2 | 2
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/2* | 7,5 | 2
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-e3e01938b5fe3a1c359a0a06 (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
tank vloeibare waterstof | 2) 7,5 | 7,5/2* | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 7,5/2* | 7,5 | 2
· de onder 1) vermelde minimumafstand geldt voor opslagcapaciteiten tot en met 3.000 l;
· de onder 2) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 3.000 l tot en met 10.000 l;
· de onder 3) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 10.000 l.
De voormelde opslagcapaciteiten betreffen de netto-inhouden van de aerosolen van de groep of de subgroep en niet van het totaal van de opgeslagen aerosolen.
* de eerste afstand geldt voor acuut toxische gassen van gevarencategorie 1; de tweede afstand geldt voor de overige gevarencategorieën van groep 2
B. Scheidingsafstanden voor opslagplaatsen voor gassen in verplaatsbare recipiënten
Afstand | groep 1 | groep 2 | groep 3 | groep 4
groep 1 | - | 5 / 0 ** | 1) 2 / 5 * | 0
groep 1 | - | 5 / 0 ** | 2) 5 | 0
groep 1 | - | 5 / 0 ** | 3) 7,5 | 0
groep 2 | 5 / 0 ** | - | 0 | 0
groep 3 | 1) 2 / 5 * | 0 | - | 0
groep 3 | 2) 5 | 0 | - | 0
groep 3 | 3) 7,5 | 0 | - | 0
groep 4 | 0 | 0 | 0 | -
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-10fad79515353d4647bd3442 (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/ 2 ** | 5 | 2
opslag brandbare vloeistoffen bovengronds | 5 | 5/ 2** | 5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02bovengronds | 7,5 | 7,5/ 2** | 7,5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 0 | 0
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/ 2** | 7,5 | 2
tank vloeibare waterstof | 2) 7,5 | 7,5/ 2** | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 7,5/ 2** | 7,5 | 2
· de onder 1) vermelde minimumafstand geldt voor opslagcapaciteiten tot maximum 1.000 l;
· de onder 2) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 1.000 l tot en met 5.000 l;
· de onder 3) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 5.000 l.
De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipienten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipienten
* de afstand van 2 m geldt voor open opslagplaatsen en de afstand van 5 m geldt voor gesloten opslagplaatsen voor gassen
** de eerste afstand geldt voor acuut toxische gassen van gevarencategorie 1; de tweede afstand geldt voor de overige gevarencategorieën van groep 2
```

### flemish-vlarem-ii-1995 p-a98b71a80a05bbbdf036b7f4 (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§5. De opslagplaats is ontoegankelijk voor onbevoegden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-e2042a097737732c06c73415 (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
ART. 5.17.2.5. (vanaf 2015-06-01)
Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018.
```

### flemish-vlarem-ii-1995 p-09e0b96e0388221e54efb36e (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
ART. 5.17.2.6. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-a1642a97111fc44b1195a540 (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
ART. 5.17.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-cae31b858a531cfc312ddef3 (cited by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a977df353f32fb392cca35ec (context by lk-325461f9-48ef-45d9-ab54-1dc5c92bb8e6)

```text
§2. Voor de toepassing van deze afdeling worden de aerosolen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° Groep 1: aerosolen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: aerosolen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: aerosolen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde aerosolen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (context by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (cited by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995 p-eaa2ce0c302c741a4ec390a1 (context by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.13.1.2. (vanaf 2022-12-12)
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-66823804-3150-4460-9b0c-8e13b858e6f9, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-66823804-3150-4460-9b0c-8e13b858e6f9, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (context by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-66823804-3150-4460-9b0c-8e13b858e6f9, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-5d416e57c6fb490d3907595e (context by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
6.10.2.6. (23/01/2011 - ...)
6.10.2.7.
6.10.2.7. (23/01/2011 - ...)
6.10.2.8.
6.10.2.8. (15/10/2023 - ...)
6.10.2.9.
6.10.2.9. (31/07/2022 - ...)
[Afdeling 6.10.3. Bepalingen over bestaande vast opgestelde zendantennes (ing. BVR 16 december 2011, art.6)]
6.10.3.1.
6.10.3.1. (31/07/2022 - ...)
6.10.3.2.
6.10.3.2. (31/07/2022 - ...)
6.10.3.3.
6.10.3.3. (31/07/2022 - ...)
6.10.3.4.
6.10.3.4. (31/07/2022 - ...)
[HOOFDSTUK 6.11. VERBRANDING IN OPEN LUCHT (ing. BVR 16 mei 2014, art. 525, I: 4 oktober 2014)]
6.11.1.
6.11.1. (05/09/2016 - ...)
[HOOFDSTUK 6.12. BEHEERSING VAN STOFEMISSIES TIJDENS BOUW-, SLOOP- EN INFRASTRUCTUURWERKEN (ing. BVR 18 maart 2016, art. 168, I: 5 september 2016)]
```

### flemish-vlarem-ii-1995 p-12b7ee8841ef85945cd4f3bf (cited by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
6.12.1.
6.12.1. (05/09/2016 - ...)
6.12.2.
6.12.2. (05/09/2016 - ...)
6.12.3.
6.12.3. (05/09/2016 - ...)
6.12.4.
6.12.4. (05/09/2016 - ...)
6.12.5.
6.12.5. (... - ...)
6.12.6.
6.12.6. (05/09/2016 - ...)
6.12.7.
6.12.7. (05/09/2016 - ...)
6.12.8.
6.12.8. (05/09/2016 - ...)
[HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
[Afdeling 6.13.1. Gemeenschappelijke bepalingen (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
6.13.1.1.
6.13.1.1. (12/12/2022 - ...)
```

### flemish-vlarem-ii-1995 p-36ab80914d25af064a88eda1 (context by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
6.13.1.2.
6.13.1.2. (12/12/2022 - ...)
6.13.1.3.
6.13.1.3. (12/12/2022 - ...)
6.13.1.4.
6.13.1.4. (12/12/2022 - ...)
6.13.1.5.
6.13.1.5. (12/12/2022 - ...)
[Afdeling 6.13.2. Transformatoren, vast opgestelde batterijen en vaste inrichtingen voor het laden van batterijen (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
6.13.2.1.
6.13.2.1. (12/12/2022 - ...)
6.13.2.2.
6.13.2.2. (12/12/2022 - ...)
6.13.2.3.
6.13.2.3. (12/12/2022 - ...)
6.13.2.4.
6.13.2.4. (12/12/2022 - ...)
6.13.2.5.
6.13.2.5. (12/12/2022 - ...)
6.13.2.6.
```

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-3528d15b-a00e-4345-9908-3b3cf410626b, lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e061048d245091fd77265e80 (context by lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb)

```text
ART 4.4.8.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om een certificaat te behalen als vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-d73e7686a3c03e67cd8bbc35 (cited by lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb)

```text
ART 4.4.8.2. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan de hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995 p-fab6b9f990ac15ace468fe25 (context by lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb)

```text
ART 4.4.8.3. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat, mag alleen uitgevoerd worden door een erkende technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/4, 2°, van het VLAREL, op voorwaarde dat hij de terugwinning uitvoert onder toezicht van een erkende technicus voor apparatuur die oplosmiddelen bevat. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.".
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-fbe9584ff3924bf4dd5e585c (context by lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e)

```text
ART 6.13.1.4. (vanaf 2022-12-12)
De inrichtingen, vermeld in artikel 6.13.1.1, voldoen aan de bepalingen van afdeling 4.5.5.
```

### flemish-vlarem-ii-1995 p-915dd7f3d986d40fde72edae (cited by lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.13.1.5. (vanaf 2022-12-12)
Installaties die (technologische) warmte produceren in lokalen waar producten, gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, worden opgeslagen, mogen niet in direct contact staan met de opgeslagen producten en ook geen hogere oppervlaktetemperatuur dan 100 ° C bezitten.
```

### flemish-vlarem-ii-1995 p-8aebb31d879d55fb1eab2bea (cited by lk-42d3aba6-091f-4175-8ee9-ee80c8b5824e, lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.13.2.1. (vanaf 2022-12-12)
Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c, lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-c9be80d4a82f87227ffcdeb9 (cited by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | 3
2° andere gassen dan vermeld in punt 1° en punt 3° | 2
3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | 1
2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
| a) 5 kW tot en met 200 kW | 3
| b) meer dan 200 kW | 2 | T
3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | M2
2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
1° | 25 tot en met 500 l | 2 | | N
2° | meer dan 500 l | 1 | | N
16.7. | […]
16.8. | […]
```

### flemish-vlarem-ii-1995 p-87c546f5f657a7bfbdd5f52d (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
16.9. | aardgas:
a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2
3° | van meer dan 10.000 m³ | 1 | | A | M2
b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | 1 | E,N | A | M2
c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | 2
e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
1° | tot en met 1000 m3 | 3
2° | van meer dan 1000 m3 tot en met 10.000 m3 | 2
3° | van meer dan 10.000 m3 | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
1° koolstofdioxidestromen afvangen | 1 | N | A | M2
2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | 1 | M,N,X | A | M1
3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | 1 | N,Yk | A | M1
```

### flemish-vlarem-ii-1995 p-37cda0860273520db78cf359 (cited by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
ART. 5.16.3.2. (vanaf 2016-09-05)
Luchtcompressoren
```

### flemish-vlarem-ii-1995 p-3cec4284b80abde436c874fe (cited by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
§ 1. De bepalingen van dit artikel gelden voor luchtcompressoren, als samenstel of als ter plaatse geassembleerd geheel, die een drukvat omvatten, waarvan het product van de toelaatbare druk (PS) en het volume (V) groter is dan 3.000 bar.liter, voor zover de toelaatbare druk (PS) meer dan 4 bar hoger is dan de normale atmosferische druk (1013 mbar), of waarvan PS groter is dan 3000 bar.
```

### flemish-vlarem-ii-1995 p-7b97cdaf96e1fdf778c27a7b (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
§2. De luchtcompressoren voldoen aan de volgende voorwaarden:
1° de bouw van het drukvat, de veiligheidsappendages en de onder druk staande appendages horende bij het drukvat beantwoorden aan een door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aanvaarde code van goede praktijk;
2° elk drukvat heeft een hydrostatische druktest ondergaan; de test moet zo zijn uitgevoerd en geattesteerd dat de uitgevoerde test als evenwaardig aan de test, vermeld in artikel 5.16.1.8, §1, 6°, kan beschouwd worden;
3° elk drukvat draagt een plaat waarop de naam van de constructeur, het nummer van het drukvat, het fabricagejaar, de maximaal toelaatbare druk (PS), het volume (V) en de beproevingsdruk voorkomt.
```

### flemish-vlarem-ii-1995 p-8e9e4e230e5f9bb0d5fe61ca (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
- groot kijkgat : opening met inwendige diameter => 50 mm en opstaande rand <= inwendige diameter
• handgat : opening waardoor een hand en een lamp kan ingebracht worden
afmetingen : minimum 80 x 100 mm (inwendig)
opstaande rand <= 65 mm
opstaande rand <= 100 mm wanneer conisch.
• kopgat : opening waardoor een hoofd, een arm en een lamp kan ingebracht worden.
afmetingen : minimum 220 x 320 mm of diameter 320 mm (inwendig)
opstaande rand <= 65 mm
opstaande rand <= 100 mm wanneer conisch.
• mangat : opening waardoor een persoon kan binnendringen.
afmetingen : minimum 320 x 420 mm of diameter 420 mm (inwendig)
opstaande rand <= 150 mm
opstaande rand <= 100 mm wanneer conisch.
```

### flemish-vlarem-ii-1995 p-81ba8ca2ecfa14f064aa10fa (cited by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
§ 4. Een luchtcompressor moet bij de ingebruikname onderworpen worden aan een onderzoek door een “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”. De luchtcompressoren worden verder overeenkomstig het artikel 5.16.1.8, § 2, onderworpen aan een periodiek onderzoek door een “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen” zodat een maximale beveiliging voor de buurt wordt verzekerd.
Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn, geldt de overgangsregeling voorzien in artikel 5.16.1.9, § 5.
```

### flemish-vlarem-ii-1995 p-2cbfd3493fc2fc2aa55f4602 (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
ART. 5.17.3.3.8. (vanaf 2016-09-05)
Periodiek onderzoek van de opslagplaatsen en van de houders
```

### flemish-vlarem-ii-1995 p-4cd7f8a87622a826c1a4ac89 (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen.
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht, maar nooit bij ingebruikname als voor het desbetreffende onderdeel of als voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen. De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.16.1.9, op.
```

### flemish-vlarem-ii-1995 p-a56bdcf2e9b4cfdf5fe07d82 (cited by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, vermeld in het attest.
```

### flemish-vlarem-ii-1995 p-e54b1929670da5b80b7ea8d7 (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
ART. 5.16.2.1.1. (vanaf 2017-02-23)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 16.1, 16.2 en 16.6 van de indelingslijst.
Tenzij het met inachtneming van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaagafbrekende stoffen anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de productie en het gebruik van de volgende stoffen verboden:
1° chloorfluorkoolstoffen;
2° andere volledig gehalogeneerde chloorfluorkoolstoffen;
3° halonen;
4° tetrachloorkoolstof;
5° 1,1,1-trichloorethaan;
6° broomfluorkoolwaterstoffen;
7° broomchloormethaan.
```

### flemish-vlarem-ii-1995 p-c97a5ee1dde2bda1758a9a6d (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
§1. De onderzoeken, vermeld in dit hoofdstuk voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van dit hoofdstuk, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie wordt deze test evenwel niet uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
Voor een station tot bevoorrading van motorvoertuigen met lpg wordt een lekdichtheidstest uitgevoerd op de ondergrondse leidingen met een periodiciteit van:
a) vijf jaar voor de ondergrondse leidingen die niet voorzien zijn van een kathodische bescherming;
b) twintig jaar voor de ondergrondse leidingen die voorzien zijn van een kathodische bescherming;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het Koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard. Voor lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter mag in plaats van een inert gas, propaan gebruikt worden;
3) de constructeur of zijn aangestelde persoon conform het Koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard. Voor lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter mag in plaats van een inert gas, propaan gebruikt worden;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
```

### flemish-vlarem-ii-1995 p-44902fa42b579fdec8c3c1c5 (cited by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht waarvan het product van de toelaatbare druk (PS) en het volume (V) groter is dan 3000 bar.liter, als de toelaatbare druk (PS) meer dan 4 bar hoger is dan de normale atmosferische druk (1013 mbar), of waarvan PS groter is dan 3000 bar, is altijd een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-012134435d7e24cba1f99a22 (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
§ 4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens dit hoofdstuk aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Deze milieudeskundige deelt de veiligheidsmaatregelen, die vereist zijn bij deze handelingen, schriftelijk aan de exploitant mee.
```

### flemish-vlarem-ii-1995 p-35c8dbd653b321e47cb0392e (cited by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
§ 5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, moet het door dit hoofdstuk voorgeschreven onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal zijn uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen : met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-54d653da8be10204fbb416a2 (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
ART. 5.16.2.1.2. (vanaf 2014-10-04)
Dampen, nevels en afgassen, met uitzondering van zuurstofgas, worden op de plaats waar ze ontstaan opgevangen en zo nodig naar een afgasbehandelingsinstallatie geleid.
```

### flemish-vlarem-ii-1995 p-ceb48453760660e40ecada07 (context by lk-48c19ae8-b4f4-4f60-904f-6080338bd13c)

```text
ART. 5.15.0.8. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die onder het toepassingsgebied, vermeld in artikel 1 van verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen, vallen, mag alleen uitgevoerd worden door een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/5, 2°, van het VLAREL, op voorwaarde dat hij de terugwinning uitvoert onder toezicht van een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

### flemish-vlarem-ii-1995 p-7092cbc74343af72c257c494 (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9)

```text
§3. Voor de opslag van gevaarlijke vloeistoffen van groep 1 wordt het luchttoevoer- en het luchtafvoersysteem afgesloten met een systeem dat vlamoverslag belet.
```

### flemish-vlarem-ii-1995 p-57bd58de6c89a0dc0bd54b02 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9)

```text
ART. 5.17.4.3.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-e62d95ccffd0aba44f67e897 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9)

```text
§1. De vaste houders worden gebouwd volgens bijlage 5.17.2.
```

### flemish-vlarem-ii-1995 p-d11404f59a251fa2544769c6 (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§2. Alle metalen gedeelten van de houders, bestemd voor de opslag van gevaarlijke vloeistoffen van groep 1, het vlottend dak van de houders inbegrepen, worden op equipotentiaal gebracht.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
5.17.4.2.3.
5.17.4.2.3. (01/06/2015 - ...)
5.17.4.2.4.
5.17.4.2.4. (01/01/2025 - ...)
5.17.4.2.5.
5.17.4.2.5. (01/01/2025 - ...)
5.17.4.2.6.
5.17.4.2.6. (01/01/2025 - ...)
5.17.4.2.7.
5.17.4.2.7. (01/01/2025 - ...)
5.17.4.2.8.
5.17.4.2.8. (01/01/2025 - ...)
5.17.4.2.9.
5.17.4.2.9. (01/01/2025 - ...)
5.17.4.2.10.
5.17.4.2.10. (01/01/2025 - ...)
5.17.4.2.11.
5.17.4.2.11. (01/01/2025 - ...)
5.17.4.2.12.
5.17.4.2.12. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1021c5afddf735c2b3b08030 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
5.17.4.2.13.
5.17.4.2.13. (01/01/2025 - ...)
[Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.3.1.
5.17.4.3.1. (01/01/2025 - ...)
5.17.4.3.2.
5.17.4.3.2. (01/06/2015 - ...)
5.17.4.3.3.
5.17.4.3.3. (01/01/2025 - ...)
5.17.4.3.4.
5.17.4.3.4. (01/01/2025 - ...)
5.17.4.3.5.
5.17.4.3.5. (01/01/2025 - ...)
5.17.4.3.6.
5.17.4.3.6. (01/06/2015 - ...)
5.17.4.3.7.
5.17.4.3.7. (01/06/2015 - ...)
5.17.4.3.8.
5.17.4.3.8. (23/02/2017 - ...)
5.17.4.3.9.
```

### flemish-vlarem-ii-1995 p-68dbc574365c1f8526a3cffe (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
5.17.4.3.9. (01/06/2015 - ...)
5.17.4.3.10.
5.17.4.3.10. (01/06/2015 - ...)
5.17.4.3.11.
5.17.4.3.11. (01/06/2015 - ...)
5.17.4.3.12.
5.17.4.3.12. (01/10/2019 - ...)
5.17.4.3.13.
5.17.4.3.13. (01/06/2015 - ...)
5.17.4.3.14.
5.17.4.3.14. (01/10/2019 - ...)
5.17.4.3.15.
5.17.4.3.15. (01/06/2015 - ...)
5.17.4.3.16.
5.17.4.3.16. (01/01/2025 - ...)
5.17.4.3.17.
5.17.4.3.17. (01/01/2025 - ...)
5.17.4.3.18.
5.17.4.3.18. (01/01/2025 - ...)
5.17.4.3.19.
```

### flemish-vlarem-ii-1995 p-dc4532a46ae34281904ad981 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
ART. 5.17.4.3.19. (vanaf 2026-12-06)
```

### flemish-vlarem-ii-1995 p-baad0e64b29a1faf9b81c653 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7e83b987aeafc0ebd7c0dbaf (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-ca8ab011699a36bf880a2977 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2004 | 1 januari 2006
```

### flemish-vlarem-ii-1995 p-7f7ede0f5794009c4d2c16de (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-547f0786e1f04932729c69b5 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-5d1b6525b1e1bc812229b220 (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2.
```

### flemish-vlarem-ii-1995 p-93f969338ba0a6e5517597ce (cited by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-36ab3397f2e3e03026f3bc4d (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§5. In tankenparken met houders zoals vermeld in paragraaf 1 die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-789c88ce279f20c1e9b263e9 (context by lk-493a7dbb-ec88-4b0a-94b2-1469ece838d9, lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§ 6. De kwantitatieve toestand van een grondwaterlichaam wordt bepaald door de criteria, vermeld in artikel 4 van bijlage 2.4.1.
De Vlaamse minister bevoegd voor leefmilieu stelt nadere regels vast voor de beoordeling van die criteria, zodat bepaald kan worden wanneer een grondwaterlichaam zich in een goede kwantitatieve toestand bevindt.
```

### flemish-vlarem-ii-1995 p-c9ed5dd257ba3d9fa7a8bb6b (cited by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
ART. 5.17.4.3.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b3e127f17c10b0f05f73f2cc (cited by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde.
Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd.
```

### flemish-vlarem-ii-1995 p-8445d48035b3d15a8ac0eafb (context by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§2. Vaste houders worden op een steunblok of -vlak van voldoende afmetingen geplaatst om te beletten dat de belasting ongelijke inzakkingen veroorzaakt, waaruit een gevaar voor kanteling of voor breuk zou kunnen ontstaan. Voor de opstelling van houders met een individueel waterinhoudsvermogen vanaf 50.000 l wordt een stabiliteitsstudie gemaakt door de deskundige, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-03ac897c5555cebbd8f9c2c2 (context by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
§8. In bestaande tankenparken voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 die gelegen zijn binnen een waterwingebied of een beschermingszone zijn sinds 1 augustus 1997, waarnemingsbuizen geplaatst conform artikel 5.17.4.3.12.
In bestaande tankenparken voor de opslag van gevaarlijke vloeistoffen van groep 3 die gelegen zijn binnen een waterwingebied of een beschermingszone zijn waarnemingsbuizen geplaatst conform artikel 5.17.4.3.12.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-1995 p-85cdfed268a1e836b8e40f53 (context by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d)

```text
§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :
1° bevochtigen of fixeren van het materiaal;
2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;
3° de materialen niet gooien;
4° de materialen niet breken;
5° de materialen opslaan in gesloten verpakking.
Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn.
Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker.
```

### flemish-vlarem-ii-1995 p-f84dab34b15f00cb59817e5f (cited by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-cd4d0620b084098af773fd9c (context by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-129def66c2b5366e60362e59 (context by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
§ 4. Als het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, moeten de bestaande individuele behandelingsinstallaties voor afvalwater in het veranderde gedeelte afgekoppeld worden.
```

### flemish-vlarem-ii-1995 p-0e7982394fbcb8339ab42f41 (cited by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
ART. 6.4.0.1. (vanaf 2016-09-05)
```

### flemish-vlarem-ii-1995 p-8ea3a6976d956aa61866630c (cited by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d, lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
§ 1. Overeenkomstig de EG-richtlijn 87/217/EEG van 19 maart 1987 dienen bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorkomen. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technologieën, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, zodanig worden behandeld, verpakt zijn of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieuverontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en installaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen geen asbest in het milieu terechtkomt. Tevens zijn hierop van toepassing de emissiegrenswaarden zoals vermeld in bijlage 4.4.2, 15°.
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-64355c1237098c156a1d4786 (cited by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d)

```text
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
```

### flemish-vlarem-ii-1995 p-193d6f52d441ab3732c3f8d4 (context by lk-4fbfc2d3-f857-4fa8-b035-6c3f8b58619d)

```text
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
```

### flemish-vlarem-ii-1995 p-3dfc7ebd22b1cfd32256f987 (context by lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.13.2.2. (vanaf 2022-12-12)
```

### flemish-vlarem-ii-1995 p-84a03672c99efb4141d08120 (context by lk-52c91f99-e62f-491c-8352-cacd052dd937)

```text
ART 6.13.2.3. (vanaf 2022-12-12)
De vast opgestelde batterijen die geen droge batterijen zijn, zijn ondergebracht in een lokaal dat uitsluitend daarvoor bestemd is, of in een ruimte of kast die uitsluitend daarvoor bestemd is. Het daarvoor bestemde lokaal is gebouwd met bouwmaterialen brandklasse A1 voor de verticale wanden en het plafond en met bouwmaterialen brandklasse A1FL voor de vloer, met een brandwerendheid EI1 30. De deuren tussen het lokaal en de rest van de gebouwen hebben dezelfde brandwerendheid en zijn voorzien van een automatische sluiting.
De vloer van het lokaal, vermeld in het eerste lid, bestaat uit ondoordringbare materialen die inert zijn voor elektrolyten. Hij wordt zo aangelegd dat elke verontreiniging van het grondwater, het oppervlaktewater en de bodem wordt voorkomen.
```

### flemish-vlarem-ii-1995 p-4e2c2e692efa65a0db5cc381 (cited by lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.13.2.4. (vanaf 2022-12-12)
De lokalen waarin de vast opgestelde batterijen en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden bestendig en doeltreffend verlucht conform NBN EN 62485-3.
```

### flemish-vlarem-ii-1995 p-3f0768264cf97e3ae5065c08 (cited by lk-52c91f99-e62f-491c-8352-cacd052dd937, lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.13.2.5. (vanaf 2022-12-12)
De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen.
In de lokalen, vermeld in het eerste lid, zijn draagbare en mobiele blustoestellen aanwezig naar rato van minimaal 1 bluseenheid per 150 m2, met minstens 2 bluseenheden per constructieniveau. Ten minste de helft van de mobiele blustoestellen heeft een capaciteit van 1 of 1,5 bluseenheid.
Het tweede lid is niet van toepassing op transformatoren in afgesloten elektriciteitscabines die voldoen aan de technische voorschriften voor de aansluiting van een elektriciteitscabine, vermeld in de voorschriften van C2/112 van Synergrid. Een staving met een keuring van een erkend controleorganisme, of met een keuring of document van de distributienetbeheerder waarin beschreven is dat aan de voorschriften van C2/112 voldaan wordt, wordt altijd ter beschikking van de toezichthouder gehouden.
In de lokalen, vermeld in het eerste lid, gelden de volgende verplichtingen:
1° met behoud van de toepassing van het Algemeen Reglement voor de Arbeidsbescherming en de codex over het welzijn op het werk mogen werkzaamheden met gereedschappen die vonken, gensters, een blanke vlam of een hittepunt met een temperatuur van boven de 400 ° C opwekken, alleen uitgevoerd worden met een vuurvergunning. Een vuurvergunning is een voorafgaandelijk geschreven machtiging die de werkgever of zijn aangestelde verleent, waarin alle afspraken en voorwaarden opgenomen zijn om een bepaald werk veilig uit te voeren;
2° het is verboden te roken. Dat rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en in de lokalen aangeplakt;
3° de schoorstenen en lozingskanalen van de opgezogen dampen en nevels zijn opgetrokken uit materialen die ingedeeld zijn in brandklasse A1.
```

### flemish-vlarem-ii-1995 p-20f73b464d0338049121fa9c (cited by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
ART. 5.6.2.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-b7bb40509e778f8fc5bc94f2 (cited by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
§1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ff3db7d249a093044840a689 (cited by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
§2. Het is verboden een brandstofverdeelinstallatie voor motorvoertuigen voor de verdeling van benzine rechtstreeks onder een gebouw te plaatsen of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw.
```

### flemish-vlarem-ii-1995 p-8553240409328b64741ee404 (cited by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
§3. De exploitatie van een verdeelinstallatie voor benzine die rechtstreeks onder een gebouw of onder de verticale projectie ervan is gelegen, is verboden, tenzij voor de verdeelstations met een doorzet van 100 m³/jaar of minder waarvan de geldende vergunningstermijn nog niet verlopen is.
```

### flemish-vlarem-ii-1995 p-58f2f50f913fb9a4ae3396c7 (cited by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
§4. Paragraaf 2 en 3 zijn niet van toepassing op brandstofverdeelinstallaties behorend tot het “in lijn”- of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde benzineauto's voor de eerste maal getankt worden.
```

### flemish-vlarem-ii-1995 p-1952e55cbef1a3bdbec58147 (context by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
§ 5. Gedurende de periode, vermeld in artikel 14, § 2, 1°, 5, en artikel 15, § 2, van het samenwerkingsakkoord van 13 december 2002 tussen de Federale Staat, het Vlaamse Gewest, het Waalse Gewest en het Brusselse Hoofdstedelijke Gewest betreffende de uitvoering en financiering van bodemsanering van tankstations, zoals gewijzigd bij het Samenwerkingsakkoord van 9 februari 2007 tot wijziging van het samenwerkingsakkoord van 13 december 2002 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van bodemsanering van tankstations, mag geen enkele omgevingsvergunning voor de exploitatie van een tankstation verleend worden op een terrein waarvoor een ontvankelijke aanvraag tot tussenkomst in het kader van sluiting, al dan niet bij wijze van overgangsmaatregel, bij het Fonds, vermeld in artikel 2, 13°, van het voormelde samenwerkingsakkoord, is ingediend. Dat verbod geldt evenwel niet als het mandaat van het voormelde Fonds eindigt alvorens de bodemsanering beëindigd is of als de erkenning van het Fonds opgeheven wordt.
De periode, vermeld in het eerste lid, waarin geen omgevingsvergunning voor de exploitatie afgeleverd mag worden, zal blijken uit het Bofas-attest, vermeld in addendum R6.5 van de addenda-bibliotheek die is opgenomen in bijlage 2 bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als uit het Bofas-attest, vermeld in addendum R6.5 van de addenda-bibliotheek die is opgenomen in bijlage 2 bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, blijkt dat voor het terrein bij het voormelde Fonds een ontvankelijke aanvraag tot tussenkomst in het kader van sluiting, al dan niet bij wijze van overgangsmaatregel, is ingediend waarbij de uitbating van het tankstation is stopgezet vóór 1 januari 1993, mag geen omgevingsvergunning voor de exploitatie afgeleverd worden, tenzij als bijlage bij het attest een document is bezorgd dat opgesteld is door de OVAM, waaruit blijkt dat de uitvoering van de bodemsanering niet wordt gehinderd door de nieuwe uitbating van het tankstation.
```

### flemish-vlarem-ii-1995 p-8a3f2bbbb5eb8d9759824ae6 (context by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
1° | a) | meer dan 0,5 ton tot en met 1 ton | 3
| b) | meer dan 1 ton tot en met 2 ton | 3 | | | | A
2° | meer dan 2 ton | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | 1 | G,M,X | A | M1 | B,S
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
```

### flemish-vlarem-ii-1995 p-44e9973dcf21be4c7b1a2020 (cited by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
a) | maximaal 2,5 ha | 2 | | | | O
b) | meer dan 2,5 ha | 1 | | B | M2 | A
2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) | maximaal 10 ha | 2 | | | | O
b) | meer dan 10 ha | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| 2° | meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | A*
| 3° | meer dan 5.000.000 l | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | inrichtingen met maximaal 2 verdeelslangen | 3
2° | overige inrichtingen | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
1° | tot en met 1000 ton | 3 | | | | B
2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
```

### flemish-vlarem-ii-1995 p-38541cd67662003d455be2d0 (context by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
1° | organisch-chemische producten, zoals:
| a) | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | 1 | G,M,X | A | M1 | B,S
| b) | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | 1 | G,M,X | A | M1 | B,S
| c) | zwavelhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| d) | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | 1 | G,M,X | A | M1 | B,S
| e) | fosforhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| f) | halogeenhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| g) | Organometaalverbindingen | 1 | G,M,X | A | M1 | B,S
| h) | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | 1 | G,M,X | A | M1 | B,S
| i) | synthetische rubber | 1 | G,M,X | A | M1 | B,S
| j) | kleurstoffen en pigmenten | 1 | G,M,X | A | M1 | B,S
| k) | tensioactieve stoffen en tensiden | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-1e168ef950382a312c910573 (context by lk-52d6593d-9b7f-4240-98e7-340757f083f1)

```text
§7. Voor bovengrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was voor 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4 en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-fd76128f3e8b032d22383fab (context by lk-56bae9d2-af87-4602-bb2b-d06c8d524195)

```text
§ 1. Vaste inrichtingen voor het laden van batterijen zijn minstens 2,5 meter verwijderd van bouwmaterialen die niet voldoen aan de brandklasse A1 of van brandbare goederen, of zijn ondergebracht in een afzonderlijk lokaal, zoals vereist voor vast opgestelde batterijen conform artikel 6.13.2.3.
```

### flemish-vlarem-ii-1995 p-fe38a89c61bd96dcf5a9d92d (cited by lk-56bae9d2-af87-4602-bb2b-d06c8d524195)

```text
§ 2. Tussen de bovengrondse opslag van gevaarlijke producten die worden gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, en brandbare vloeistoffen enerzijds, en de plaats om het voertuig te stationeren tijdens het laden door een inrichting met een geïnstalleerd vermogen van meer dan 10 kW anderzijds, wordt een scheidingsafstand van vijf meter gerespecteerd.
Tussen een bovengrondse opslagplaats van een gas van groep 1 in verplaatsbare recipiënten met opslagcapaciteit van meer dan 5000 liter of in een vast ongekoeld gasreservoir met een opslagcapaciteit van meer dan 10.000 liter enerzijds en de plaats om het voertuig te stationeren tijdens het laden door een inrichting met een geïnstalleerd vermogen van meer dan 10 kW anderzijds, wordt een scheidingsafstand van 7,5 meter gerespecteerd.
BIJLAGE 5.3.2. 48° (vanaf 2022-11-26)
48. Verontreinigd hemelwater van inrichtingen voor de opslag van afvalstoffen (de inrichtingen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst), waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, overeenkomstig de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of bij ontstentenis overeenkomstig het goedgekeurde werkplan:
a) lozing in oppervlaktewater:
parameters, in mg/l tenzij anders vermeld | zijn direct van toepassing (*)
ondergrens pH pH-eenheid | 6,5
bovengrens pH pH-eenheid | 9,0
temperatuur in ° C | 30,0
zwevende stoffen | 60,0 met een gemiddelde van 40,0 (**)
bezinkbare stoffen ml/l | 0,50
perchloorethyleen extraheerbare apolaire stoffen | 5,0
som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen | 3,0
olie en vet | n.v.w.b.
totaal stikstof | 15
totaal fosfor | 2
BZV mg O2/l | 25,0
CZV mg O2/l | 125,0
totaal koper | 0,15 met een gemiddelde van 0,075 (**)
totaal nikkel | 0,09 met een gemiddelde van 0,060 (**)
```

### flemish-vlarem-ii-1995 p-6cfe6869f60d72bfb88586fa (context by lk-56bae9d2-af87-4602-bb2b-d06c8d524195)

```text
totaal lood | 0,1 met een gemiddelde van 0,075 (**)
totaal zink | 1,4 met een gemiddelde van 0,8 (**)
barium | 0,210 met een gemiddelde van 0,105 (**)
boor | 3,5 met een gemiddelde van 2,1 (**)
fenantreen | 0,002 met een gemiddelde van 0,0008 (**)
fluoranteen | 0,002 met een gemiddelde van 0,0008 (**)
benzo(a)antraceen | 0,0006 met een gemiddelde van 0,0003 (**)
som benzo(b+k)fluoranteen | 0,0024 met een gemiddelde van 0,0004 (**)
benzo(a)pyreen | 0,0005 met een gemiddelde van 0,00025 (**)
som benzo(ghi)peryleen + ideno (1,2,3-c,d)pyreen | 0,0024 met een gemiddelde van 0,0003 (**)
acenafteen | 0,0006 met een gemiddelde van 0,0003 (**)
antraceen | 0,0005 met een gemiddelde van 0,0002 (**)
pyreen | 0,002 met een gemiddelde van 0,0006 (**)
(*) Op de datum van de inwerkingtreding van deze voorwaarden hebben de voorwaarden voorrang op de bijzondere voorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de op die datum lopende vergunning verder gelden. Dat is conform artikel 5.4.7 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
(**) Het gemiddelde betreft het voortschrijdende rekenkundige jaargemiddelde per lozingspunt van minimaal een maandelijkse debietsproportionele 24 uurmonstername en analyse, uitgevoerd conform subafdeling 4.2.5.3 (twaalf keer per jaar volgens programma: 1° lozingsdag van de maand).
b) lozing in riolering
parameters, in mg/l tenzij anders vermeld | zijn direct van toepassing (*)
ondergrens pH pH-eenheid | 6,0
bovengrens pH pH-eenheid | 9,5
temperatuur in ° C | 45,0
```

### flemish-vlarem-ii-1995 p-1e1c7f43835c4003fa42e83b (cited by lk-56bae9d2-af87-4602-bb2b-d06c8d524195, lk-67fd18a5-8c1c-4406-b75b-96906307bddd)

```text
ART 6.13.2.6. (vanaf 2022-12-12)
```

### flemish-vlarem-ii-1995 p-e470ba957c0325a64d136143 (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.
```

### flemish-vlarem-ii-1995 p-77bb25f05e5556b37ad3644c (cited by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
ART. 4.1.9.1.1. (vanaf 2026-11-03)
De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-e0fc41042f289e9b6cc62c2b (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
ART. 4.1.9.2.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-19c33a7693cedd7fb89de47d (cited by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§1. De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “A” is aangeduid, stelt een milieucoördinator van het eerste niveau aan.
De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “B” is aangeduid, stelt een milieucoördinator van het tweede niveau aan.
```

### flemish-vlarem-ii-1995 p-045e57febad1369a0b37196c (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§2. De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “N” is aangeduid, is vrijgesteld van de verplichting om een milieucoördinator aan te stellen voor die inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-57fe4a568ff839b6a1c4fa61 (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423)

```text
§6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening.
Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid.
```

### flemish-vlarem-ii-1995 p-214a1397736e9100e7a523e5 (cited by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423)

```text
§7. De milieucoördinator past de normen en codes van goede praktijk toe die voor de uitvoering van de taken in het Vlaamse Gewest van toepassing zijn.
De documenten die de milieucoördinator aflevert, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om minstens na te gaan of aan de reglementaire voorschriften is voldaan. De verslagen van de trimestriële controles en de jaarverslagen worden ondertekend door de milieucoördinator.
Het is de milieucoördinator verboden vertrouwelijke gegevens kenbaar te maken aan derden, zelfs na het beëindigen van de functie, waarvan die ten gevolge van de opdrachten kennis heeft gekregen.
De milieucoördinator voert de taken kwalitatief goed uit. De milieucoördinator neemt daarbij een objectieve en onafhankelijke houding aan.
```

### flemish-vlarem-ii-1995 p-2d73abee04813caf6198ec99 (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423)

```text
§8. Als de verandering van een ingedeelde inrichting of activiteit of de wijziging van de indelingslijst tot gevolg heeft dat een ingedeelde inrichting of activiteit voor het eerst inrichtingen of activiteiten omvat die in de vijfde kolom van de indelingslijst met de letter "A" zijn aangeduid, kan de milieucoördinator die op dat ogenblik is aangesteld voor een inrichting of activiteit die in de vijfde kolom van de indelingslijst met de letter "B" is aangeduid, voor het geheel van de inrichtingen en activiteiten die aan de milieucoördinatorplicht onderworpen zijn, verder aangesteld blijven.
```

### flemish-industrial-emissions-decree-2026-10-01 p-49d53191dccdae7fa7027151 (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 14. Artikel 4.1.8.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 2 april 2004, wordt vervangen door wat volgt:
"Art. 4.1.8.2. § 1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
§ 2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, § 1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, § 1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.";
```

### flemish-industrial-emissions-decree-2026-10-01 p-d236574b34ed7305239333dd (cited by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 15. In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 mei 2025, wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:
"Afdeling 4.1.9 Bedrijfsinterne milieuzorg
Onderafdeling 4.1.9.1. Algemeen
```

### flemish-industrial-emissions-decree-2026-10-01 p-b8a7618044f530a947146eec (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 4.1.9.1.1. De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
Onderafdeling 4.1.9.2. De milieucoördinator
```

### flemish-industrial-emissions-decree-2026-10-01 p-95dd417bfc112566aac2abbb (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 75. Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-industrial-emissions-decree-2026-10-01 p-0b38ace441c1329b577b77a9 (cited by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 76. De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-industrial-emissions-decree-2026-10-01 p-4570b75ce20a367b3bf6f4f7 (context by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 77. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Bijlage 1 bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu wat betreft de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen
Bijlage 4.1.9.2.2 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 4.1.9.2.2: Studierichtingen zoals bedoeld in artikel 4.1.9.2.2, § 2 en § 3 van dit besluit en artikel 42, 2° van het VLAREL van 19 november 2010
Masteropleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
- de afstudeerrichting master of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
- manama-opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen.
Bacheloropleidingen:
-voor de professionele bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie;
o de afstudeerrichting "Milieu- en Duurzaamheidsmanagement", behorend tot de opleiding Bedrijfsmanagement, verbonden aan het studiegebied Handelswetenschappen en Bedrijfskunde;
o De afstudeerrichting "Integrale Veiligheid", behorend tot de opleiding Integrale Veiligheid, verbonden aan het studiegebied Industrie en Omgeving;
-voor de academische bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
o de afstudeerrichting bachelor of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
-voor de banaba:
o opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
Graduaatsopleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
```

### flemish-vlarem-ii-1995 p-a7a8f80a0cee093e2582c5ae (cited by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
ART. 4.1.9.2.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-0c99aaf635fd24d061767353 (cited by lk-590d61dc-3b5e-4b1c-85d9-65cacfa58423, lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördi­nator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-1995 p-753e7c0528b92092bdd12c7a (context by lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-0eb0fe78995e24febe707f06 (context by lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
- cadmium en zijn verbindingen, uitgedrukt in Cd | | 0,2 mg/Nm3
- kwik en zijn verbindingen, uitgedrukt in Hg | | 0,2 mg/Nm3
- thallium en zijn verbindingen, uitgedrukt in Tl | | 0,2 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies (**) LUC/I/002 voor de stofvormige fractie aan metalen en LUC/III/010 voor het totaalgehalte aan metalen (som van de stofvormige- en gasvormige fractie) moeten worden toegepast.
13° de volgende stofvormige anorganische stoffen bij een massastroom van 5 g/h of meer (*) (**) :
- arseen en zijn verbindingen, uitgedrukt in As | | 1 mg/Nm3
- nikkel en zijn verbindingen, uitgedrukt in Ni | | 1 mg/Nm3
- seleen en zijn verbindingen, uitgedrukt in Se | | 1 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies (**) LUC/I/002 voor de stofvormige fractie aan metalen en LUC/III/010 voor het totaalgehalte aan metalen (som van de stofvormige- en gasvormige fractie) moeten worden toegepast.
14° de volgende stofvormige anorganische stoffen bij een massastroom van 25 g/h of meer (*) (**) :
- antimoon en zijn verbindingen, uitgedrukt in Sb | | 5 mg/Nm3
- lood en zijn verbindingen, uitgedrukt in Pb | | 5 mg/Nm3
- chroom en zijn verbindingen, uitgedrukt in Cr | | 5 mg/Nm3
- kobalt en zijn verbindingen, uitgedrukt in Co | | 5 mg/Nm3
- gemakkelijk oplosbare cyaniden, uitgedrukt in CN | | 5 mg/Nm3
- gemakkelijk oplosbare fluoriden, uitgedrukt in F | | 5 mg/Nm3
- koper en zijn verbindingen, uitgedrukt in Cu | | 5 mg/Nm3
- mangaan en zijn verbindingen, uitgedrukt in Mn | | 5 mg/Nm3
- platina en zijn verbindingen, uitgedrukt in Pt | | 5 mg/Nm3
- vanadium en zijn verbindingen, uitgedrukt in V | | 5 mg/Nm3
```

### flemish-vlarem-ii-1995 p-e15c4e2489ceef55a1caced5 (cited by lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
- tin en zijn verbindingen, uitgedrukt in Sn | | 5 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies. (**) Voor metalen moet LUC/I/002 voor de stofvormige fractie en LUC/III/010 voor het totaalgehalte (som van de stofvormige- en gasvormige fractie aan metalen) worden toegepast.
15° de volgende vezelachtige silicaten (asbest) :
- actinoliet | | | overeenkomstig de methode vastgesteld in de bijlage bij het besluit van de Vlaamse Regering van 14 december 1988 houdende vaststelling van maatregelen ter voorkoming en bestrijding van verontreiniging van de lucht door asbest
- amosiet (bruin asbest)
- anthofylliet
- chrysotiel (wit asbest)
- crocidoliet (blauw asbest)
- tremoliet
uitgedrukt in asbest, bij een afgasstroom van :
- 5000 mo/uur of meer | | 0,1 mg/Nm3
- < 5000 mo/uur | | 500 mg asbest/ uur
BIJLAGE 5.3.2. 9 (vanaf 2025-12-05)
9. Cokesfabrieken (inrichtingen als vermeld in rubriek 20.1.1 van de indelingslijst): a) lozing in oppervlaktewater:
ondergrens pH | 6,5 | pH-eenheid
bovengrens pH | 9,0 | pH-eenheid
temperatuur | 30,0 | ° C
zwevende stoffen | 60,0 | mg/l
bezinkbare stoffen | 0,50 | ml/l
perchloorethyleenextraheerbare apolaire stoffen | 5,0 | mg/l
```

### flemish-vlarem-ii-1995 p-19b55427123c37ef75b107c8 (context by lk-66823804-3150-4460-9b0c-8e13b858e6f9)

```text
som van anionische, niet-ianogene en kationische oppervlakteactieve stoffen | 3,0 | mg/l
olie en vet | n.v.w.b.
ammonium | 100,0 | mg N/l
benz(a)pyreen | 500,0 | ng/l
BZV | 100,0 | mg O2/l
vrij cyanide | 0,50 | mg/l
CZV | 500,0 | mg O2/l
fenolen | 1,0 | mg/l
lozing bluswater | verbod
rhodaniden SCN | 1,0 | mg S/l
sulfaten | 500,0 | mg SO4/l
sulfide | 1,0 | mg S/l
b) lozing in riolering:
ondergrens pH | 6,0 | pH-eenheid
bovengrens pH | 9,5 | pH-eenheid
temperatuur | 45,0 | ° C
afmeting zwevende stoffen | 10,0 | mm
zwevende stoffen | 1000,0 | mg/l
petroleumetherextraheerbare stoffen | 500,0 | mg/l
fenolen | 750,0 | mg/l
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-456e951fd3b2b9ba0805da11 (cited by lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
ART. 5.16.4.4.8. (vanaf 2019-10-01)
Herstellings- en onderhoudswer­ken
```

### flemish-vlarem-ii-1995 p-13b39b2c8127604693b577ce (cited by lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
§ 1. Elke beschadiging moet binnen de kortst moge­lijke tijd worden her­steld.
```

### flemish-vlarem-ii-1995 p-564430d35758da4dc5ae8da9 (context by lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
§1bis. Werkzaamheden worden binnen de gezoneerde gebieden uitgevoerd in overeenstemming met de veiligheidseisen en -voorwaarden in het explosieveiligheidsdocument en de zoneringsplannen. Zodra afgeweken wordt van voormelde veiligheidseisen en -voorwaarden, worden de werkzaamheden vooraf onderworpen aan een risicoanalyse en worden de maatregelen die daaruit afgeleid zijn, opgenomen in schriftelijke instructies voor de uitvoerders, bijvoorbeeld in een werkvergunning voor gevaarlijk werk.
```

### flemish-vlarem-ii-1995 p-8df7e6d2fb21dbf081f58181 (context by lk-70feceeb-715c-42bd-8de8-4bfa092e5579)

```text
§9. Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-c6704cd39ea95572aaaae14e (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechni­sche een­heid of een groep van inrich­tin­gen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin­terne mi­lieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieu­co­ördinator als werknemer van de ex­ploitant al uitoefende voor 4 juli 1996, als milieucoö­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­rdinator worden aange­steld en aangesteld blijven voor de inrichting, activiteit of milieutechni­sche eenheid waarin die is tewerkgesteld, als­ook voor soortgelijke in­richtingen, activiteiten of milieu­technische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-1995 p-87f3905b22136d2222b1b1e3 (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake mi­lieu­we­ten­schappen, inclusief milieutech­nolo­gie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördi­nator be­draagt ten minste dertig uur per kalender­jaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als nor­male werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, wor­den ver­goed door de ex­ploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarem-ii-1995 p-175512dc1fcca59c3b9eb741 (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een ver­eniging van ge­meen­ten met betrekking tot ingedeelde inrich­tin­gen of activiteiten die geëxploi­teerd worden door de gemeenten die bij die ver­eniging aange­sloten zijn, of door een instelling die of bestuur dat onder die ge­meenten ressor­teert.
```

### flemish-industrial-emissions-decree-2026-10-01 p-30946c15308755ad0982b554 (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6; excerpt; retrieve the complete passage with source.passages)

```text
Art. 4.1.9.2.2. § 1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördinator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
§ 2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter "A" zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
§ 3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter "B" zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting 
[... 453 more characters]
```

### flemish-industrial-emissions-decree-2026-10-01 p-d242d8d09109471aec09dec5 (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
§ 4. De milieucoördinator schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
§ 5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een vereniging van gemeenten met betrekking tot ingedeelde inrichtingen of activiteiten die geëxploiteerd worden door de gemeenten die bij die vereniging aangesloten zijn, of door een instelling die of bestuur dat onder die gemeenten ressorteert.
§ 6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening.
Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid.
§ 7. De milieucoördinator past de normen en codes van goede praktijk toe die voor de uitvoering van de taken in het Vlaamse Gewest van toepassing zijn.
De documenten die de milieucoördinator aflevert, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om minstens na te gaan of aan de reglementaire voorschriften is voldaan. De verslagen van de trimestriële controles en de jaarverslagen worden ondertekend door de milieucoördinator.
Het is de milieucoördinator verboden vertrouwelijke gegevens kenbaar te maken aan derden, zelfs na het beëindigen van de functie, waarvan die ten gevolge van de opdrachten kennis heeft gekregen.
De milieucoördinator voert de taken kwalitatief goed uit. De milieucoördinator neemt daarbij een objectieve en onafhankelijke houding aan.
§ 8. Als de verandering van een ingedeelde inrichting of activiteit of de wijziging van de indelingslijst tot gevolg heeft dat een ingedeelde inrichting of activiteit voor het eerst inrichtingen of activiteiten omvat die in de vijfde kolom van de indelingslijst met de letter "A" zijn aangeduid, kan de milieucoördinator die op dat ogenblik is aangesteld voor een inrichting of activiteit die in de vijfde kolom van de indelingslijst met de letter "B" is aangeduid, voor het geheel van de inrichtingen en activiteiten die aan de milieucoördinatorplicht onderworpen zijn, verder aangesteld blijven.
```

### flemish-industrial-emissions-decree-2026-10-01 p-0d3a7534294b3ca9840eddcb (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 4.1.9.2.3. § 1. De milieucoördinator heeft onder meer als taak:
1° bij te dragen tot de ontwikkeling, de invoering, de toepassing en de evaluatie van milieuvriendelijke productiemethodes en producten;
2° te waken over de naleving van de milieuwetgeving door meer bepaald op regelmatige tijdstippen controle uit te oefenen op de werkplaatsen, de zuiveringstechnische werken en de afvalstromen;
3° de conform punt 2° vastgestelde tekortkomingen te rapporteren aan de bedrijfsleiding en voorstellen te doen om ze te verhelpen;
4° te waken over of in te staan voor de uitvoering van de voorgeschreven emissie- en immissiemetingen en de registratie van de resultaten ervan;
5° te waken over het bijhouden van het afvalstoffenregister en het materialenregister en de naleving van de meldingsplicht, vermeld in artikel 6, 23 tot en met 25 en 30 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
6° voorstellen te doen over en bij te dragen tot de interne en externe communicatie in verband met de gevolgen voor mens en milieu van de inrichting, de producten ervan, de afvalstoffen ervan en de voorzieningen en maatregelen om die gevolgen te beperken;
7° medewerking te verlenen en informatie te verstrekken bij de uitvoering van de evaluaties, vermeld in artikel 5.4.11 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
8° als een milieubeheersysteem vereist is, minstens een ondersteunende rol op te nemen om het milieubeheersysteem op te stellen en op te volgen;
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voert de milieucoördinator ten minste eenmaal per trimester van een kalenderjaar zelf de controle, vermeld in het eerste lid, 2°, uit. Als de hierna vermelde inrichtingen of activiteiten beschikken over een milieubeheersysteem en een onlinecontrolesysteem dat dezelfde garanties biedt als de voormelde trimestriële controles, wordt de frequentie herleid tot ten minste één controle per kalenderjaar voor:
1° onbemande installaties voor waterwinning;
2° gasontspanningsstations;
3° windturbines;
4° zuiveringsinstallaties voor stedelijk afvalwater van agglomeraties met minder dan 2000 inwonersequivalenten;
5° brandstofverdeelinstallaties voor motorvoertuigen met uitsluitend vloeibare brandstoffen.
§ 2. De milieucoördinator geeft advies over elke voorgenomen investering die vanuit milieuoogpunt relevant kan zijn.
Dat advies wordt tijdig ingewonnen en het wordt voorgelegd aan het orgaan dat de beslissing neemt. Op verzoek van de milieucoördinator wordt die gehoord.
§ 3. De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven.
De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan de bedrijfsleiding, de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, aan de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd vóór 1 april van het jaar dat volgt op het eerste volledige jaar van bedrijvigheid.
Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
```

### flemish-dabm-decree-1995 p-a58609721e4671e319b608aa (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
ART. 3.2.3. (vanaf 2026-11-03)
```

### flemish-dabm-decree-1995 p-57afb5df8b0a458e5df2343b (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§1. Als milieucoördinator kan alleen een persoon worden aangesteld die over de vereiste kwalificaties en competenties beschikt om de opdrachten en doelstellingen, vermeld in artikel 3.2.2, eerste lid, naar behoren te vervullen.
```

### flemish-dabm-decree-1995 p-2aeab44d362956af6b767e0a (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§2. De Vlaamse Regering kan nadere eisen stellen voor de modaliteiten van de aanstelling of vervanging, de opleiding, de beroepservaring en de overige voorwaarden waaraan de milieucoördinator moet voldoen en ter controle ervan.
De Vlaamse Regering kan overgangsmaatregelen treffen of afwijkingen voorzien met betrekking tot die voorwaarden, indien nodig, voor degenen die de taken van milieucoördinator, in de hoedanigheid van werknemer van de exploitant, al uitoefenen voor de inwerkingtreding van het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie.
```

### flemish-dabm-decree-1995 p-723e563840c82edfcbc68c3e (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
ART. 3.2.4. (vanaf 2026-11-03)
De exploitant doet het nodige opdat de milieucoördinator zijn taak naar behoren kan vervullen.
```

### flemish-dabm-decree-1995 p-56aa42b25869311391ff474b (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
ART. 3.2.5. (vanaf 2026-11-03)
De milieucoördinator mag geen nadeel ondervinden omwille van de taak die hij als milieucoördinator vervult.
```

### flemish-dabm-amendment-decree-2026-07-10 p-1e61df1bab9a97b678c2c249 (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 4. Artikel 3.1.2 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 18 december 2002, 21 december 2007 en 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.1.2. De definities van de verordening, vermeld in artikel 3.1.1, derde lid, zijn van toepassing voor deze titel van het decreet.
In deze titel van het decreet wordt verstaan onder:
1° inrichtingen: de inrichtingen, vermeld in artikel 5.1.1, 9° ;
2° activiteiten: de activiteiten, vermeld in artikel 5.1.1, 1° ;
3° ingedeelde inrichting of activiteit: de ingedeelde inrichting of activiteit, vermeld in artikel 5.1.1, 8° ;
4° vergunningverlenende overheid: de overheid die de omgevingsvergunning, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning, kan afleveren;
5° exploitant: de exploitant, vermeld in artikel 5.1.1, 4° ;
6° certificatie: een bevestiging door een onafhankelijke derde partij, op basis van een conformiteitsbeoordeling, dat aan de eisen van internationale normen, industriële specificaties of technische regels wordt voldaan;
7° milieuaudit: een beheersinstrument dat een systematische, gedocumenteerde, periodieke en objectieve evaluatie omvat van de wijze van functioneren van de ingedeelde inrichting of activiteit, van het beheersysteem en van de werkwijzen en processen die voor de milieubescherming bedoeld zijn, om:
a) de beheerscontrole op de activiteiten die van invloed kunnen zijn op het milieu, te vergemakkelijken;
b) erop toe te zien dat het milieubeleid van de ingedeelde inrichting of activiteit wordt nageleefd;
8° milieubeheersysteem: het gedeelte van het algemene beheersysteem dat de organisatiestructuur, planning, verantwoordelijkheden, praktijken, procedures, processen en middelen omvat die nodig zijn voor het ontwikkelen, uitvoeren, realiseren, toetsen en continu verbeteren van het milieubeleid en het beheren van de milieuaspecten;
9° milieubeleid: de algemene plannen en het beleid van een ingedeelde inrichting of activiteit met betrekking tot haar milieuprestatie, zoals officieel vastgesteld door het hoogste leidinggevende niveau van de ingedeelde inrichting of activiteit, met inbegrip van de naleving van alle toepasselijke wettelijke milieuvoorschriften en ook van een verbintenis tot voortdurende verbetering van de milieuprestaties. Dat beleid biedt een kader voor maatregelen en de vaststelling van milieudoelstellingen en streefcijfers;
10° milieudoelstelling: de door een ingedeelde inrichting of activiteit voor zichzelf vastgestelde algemene, uit het milieubeleid voortvloeiende, doelstelling ten aanzien van de met milieubewust handelen te behalen resultaten, die een ingedeelde inrichting of activiteit nastreeft en die waar mogelijk wordt gekwantificeerd.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-b56c7a9d9ec2c19527654f9a (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 5. Artikel 3.2.1 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 27 maart 2009, 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:
"Art. 3.2.1. § 1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten.
§ 2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt.
§ 3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieucoördinator.
§ 4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.
Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
§ 5. Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-8d406cff1cdef8f3bbb9c89b (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 6. Artikel 3.2.2 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 23 december 2011 en 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.2.2. De aanstelling van een milieucoördinator heeft onder meer als doel:
1° te waken over de naleving van de milieuwetgeving binnen de ingedeelde inrichting of activiteit en eventuele vastgestelde tekortkomingen te rapporteren aan de exploitant en voorstellen te doen om deze te verhelpen;
2° bij te dragen aan de ontwikkeling, uitvoering en evaluatie van het milieubeleid van de ingedeelde inrichting of activiteit;
3° advies te verlenen aan de exploitant over milieuaspecten en de impact ervan op de milieuprestaties van de ingedeelde inrichting of activiteit;
4° aan de exploitant te adviseren en te rapporteren over de milieueffecten van de ingedeelde inrichting of activiteit;
5° bij te dragen aan de interne en externe communicatie van het milieubeleid en het beheer van de milieuaspecten van de ingedeelde inrichting of activiteit;
6° medewerking te verlenen aan evaluaties door de overheid in het kader van milieu.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot de opdracht van de milieucoördinator om de doelen, vermeld in het eerste lid, te vervullen.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-ed5d33457c8a4da5b98b54c7 (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 22. In artikel 2, eerste lid, 1°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de zinsnede "die zich voor milieubescherming inzetten," vervangen door de zinsnede "die zich inzetten voor de bescherming van de menselijke gezondheid of milieubescherming,".
HOOFDSTUK 4. - Slotbepaling
```

### flemish-dabm-amendment-decree-2026-07-10 p-4b8541450932728292c2c06f (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027.
```

### flemish-dabm-amendment-decree-2026-07-10 p-1617ea96699932cd15cd39db (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Parlementaire werkzaamheden
Zitting 2025-2026 Documenten: - Ontwerp van decreet : 876 - Nr. 1 - Amendementen : 876 - Nr. 2 - Verslag : 876 - Nr. 3 - Tekst aangenomen door de plenaire vergadering : 876 - Nr. 4 Handelingen - Bespreking en aanneming: Vergadering van 8 juli 2026.
```

### flemish-vlarem-ii-1995 p-2b30b7ebfafc5426b5e5d3ed (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne mi­lieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieu­co­ördinator als werknemer van de ex­ploitant al uitoefende voor 4 juli 1996, als milieucoö­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­rdinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechni­sche eenheid waarin die is tewerkgesteld, als­ook voor soortgelijke in­richtingen, activiteiten of milieu­technische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-dabm-amendment-decree-2026-07-10 p-7cbcb75faf86b2fb50ec5da6 (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 7. Artikel 3.2.3 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:
"Art. 3.2.3. § 1. Als milieucoördinator kan alleen een persoon worden aangesteld die over de vereiste kwalificaties en competenties beschikt om de opdrachten en doelstellingen, vermeld in artikel 3.2.2, eerste lid, naar behoren te vervullen.
§ 2. De Vlaamse Regering kan nadere eisen stellen voor de modaliteiten van de aanstelling of vervanging, de opleiding, de beroepservaring en de overige voorwaarden waaraan de milieucoördinator moet voldoen en ter controle ervan.
De Vlaamse Regering kan overgangsmaatregelen treffen of afwijkingen voorzien met betrekking tot die voorwaarden, indien nodig, voor degenen die de taken van milieucoördinator, in de hoedanigheid van werknemer van de exploitant, al uitoefenen voor de inwerkingtreding van het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-2b622b2ab110673c3513fff6 (cited by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 8. In artikel 3.2.4 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995, worden de volgende wijzigingen aangebracht:
1° de woorden "is gehouden het nodige te doen" worden vervangen door de woorden "doet het nodige";
2° de zin "Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist." wordt opgeheven.
```

### flemish-dabm-amendment-decree-2026-07-10 p-8fa11bc8dae3ce2778ed97b2 (context by lk-71c1a965-11b8-4b1b-a0f7-d8d82a78c9a6)

```text
Art. 9. In artikel 3.2.5 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij het decreet van 23 december 2010, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede "die een werknemer is van de exploitant," opgeheven;
2° het tweede lid wordt opgeheven.
```

