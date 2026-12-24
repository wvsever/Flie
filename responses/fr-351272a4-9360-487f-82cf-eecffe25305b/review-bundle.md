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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at e8a5a508bbe04b03f0f6b23b1f7e419aaa375af7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.0,
  "detail": "run by the remote factory executor at e8a5a508bbe04b03f0f6b23b1f7e419aaa375af7"
 }
]
```

## lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2

- inputSha256: `040da63c51f17607d771b5a20680c17156d8e1da5da7e50ba8d932d8772c65e8`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-e7f990a093b441861d91dbee (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-810553eaa6dabd9854b3228b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4a80d1894c3c925f456b2e0c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (context), eu-f-gas-regulation-2024-573/p-fdbc8c86f44b9a57ad97e46a (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (cited), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-17ce83cbc9f52e6225dd42b1 (context), eu-f-gas-regulation-2024-573/p-aedb66dee82941a2b87665ca (cited), eu-f-gas-regulation-2024-573/p-b74e06c07974f48e5ea039e4 (cited), eu-f-gas-regulation-2024-573/p-9ea92e8059eb6b7e58fc3d32 (context), eu-f-gas-regulation-2024-573/p-29ae1c5b82b96c7e1cf2179f (cited), eu-f-gas-regulation-2024-573/p-4d83223ba6252e552a8849f0 (cited), eu-f-gas-regulation-2024-573/p-50cb8767eab3d0241a5da6aa (context), eu-f-gas-regulation-2024-573/p-650d8dfae9dcaf59c01ba7ad (context), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (cited), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-dabm-decree-1995/p-e1c660e22ce3d3c3527227e3 (context), flemish-dabm-decree-1995/p-f9072a336390926a0049ebc3 (cited), flemish-dabm-decree-1995/p-902f0ae6dbff0e427b1b9c47 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 28 (version from 1 April 2026): under Regulation (EU) No 517/2014 the failure of an operator of equipment subject to leak checks to keep records (quantity and type of F-gas, gas added, recovered, identity of the installing or servicing undertaking with certificate number, dates and results of checks, decommissioning measures), and the failure of operators and servicing undertakings to keep these records for at least five years, are administrative infringements; the list names the repealed Regulation 517/2014, and whether it also covers the successor duties of art. 7 of Regulation (EU) 2024/573 is not settled","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"6, lid 1 | Exploitanten van apparatuur die ingevolge artikel 4, lid 1, op lekken moet worden gecontroleerd, belasten zich voor elk hieronder vallend apparaat met het verrichten en bijhouden van registraties waarin de volgende informatie wordt gespecificeerd:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"e) de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, gerepareerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat; f) de datums en resultaten van de volgens artikel 4, leden 1 tot en met 3, uitgevoerde controles;"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"a) de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde registraties; b) ondernemingen die de in lid 1, onder e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde registraties."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4e7edad199579e18abe6860c","versionStart":"2026-07-23","quote":"ART 3. (vanaf 2026-07-23)"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-34fc72a794ef32b0eb20e226","versionStart":"2026-07-23","quote":"30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;"},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"ART 28. (vanaf 2026-04-01)"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"Tenzij de in lid 1 bedoelde registraties in een door de bevoegde autoriteiten van de lidstaten opgezette databank worden opgenomen, gelden de volgende regels"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bb6ddc02ae00df48cda1a69b","quote":"Verordening (EU) nr. 517/2014 wordt ingetrokken."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-29ae1c5b82b96c7e1cf2179f","quote":"Artikel 6"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4d83223ba6252e552a8849f0","quote":"Artikel 7"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"alsook de datums en resultaten van eventuele reparaties van lekken;"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens."},{"id":"e21","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting."},{"id":"e22","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e23","sourceId":"flemish-dabm-decree-1995","passageId":"p-f9072a336390926a0049ebc3","versionStart":"2026-04-01","quote":"1° de gedragingen die als een inbreuk als vermeld in afdeling II, zijn ge-definieerd;"},{"id":"e27","sourceId":"flemish-dabm-decree-1995","passageId":"p-f9072a336390926a0049ebc3","versionStart":"2026-04-01","quote":"Elke opzettelijke of door gebrek aan voorzorg of voorzichtigheid gepleegde schending van de door deze titel gehandhaafde milieuvoorschriften is strafbaar"},{"id":"e24","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"wordt beschouwd als een inbreuk:"},{"id":"e25","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"De in lid 1 bedoelde registraties worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of de Commissie."},{"id":"e26","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4e7edad199579e18abe6860c","versionStart":"2026-07-23","quote":"behoren tot de milieuregelgeving van de Europese Unie, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995:"}],"actor":{"text":"The operator of equipment that must be checked for leaks, and the undertaking that installs, services, maintains, repairs or decommissions it for the operator (for example an HVAC or refrigeration installer).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Two rows of the list, each naming a duty of Regulation 517/2014 whose breach 'wordt beschouwd als een inbreuk'. Row art. 6(1): the operator does not draw up and keep the records for each piece of equipment. Row art. 6(2): the operator does not keep those records for at least five years, the undertaking that did the work for the operator does not keep a copy for at least five years, or the records are not made available on request to the competent authority or the Commission.","evidenceIds":["e1","e2","e3","e4","e24","e25"]},"conditions":[{"text":"The five-year retention rules of art. 6, lid 2 apply unless the records are entered in a database set up by the competent authorities of the Member States.","evidenceIds":["e8"]},{"text":"Regulation (EU) 2024/573 repeals Regulation 517/2014 and says that references to the repealed regulation are read as references to itself, according to the correlation table in its annex X. That table places art. 6 of Regulation 517/2014 next to art. 7 of Regulation 2024/573. This settles which EU article succeeds art. 6; it does not settle whether the Flemish infringement classification follows (UNKNOWN, see limitations).","evidenceIds":["e9","e10","e12","e13"]},{"text":"Separate from the infringement list, art. 7 of Regulation 2024/573 itself requires the operator of equipment that must be checked for leaks under art. 5(1) to keep a register per piece of equipment, and requires the operator to keep the data, and the undertaking that did the work to keep a copy, for at least five years, unless the data are entered in a database set up by the competent authorities. These EU duties have their own records: lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f (operator) and lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d (copy).","evidenceIds":["e11","e18","e19","e20"]},{"text":"Art. 7(1) of Regulation 2024/573 asks for data that the listed text of art. 6(1) of Regulation 517/2014 does not name, among them the quantity added during installation stated separately, the date on which gas is added, the undertaking that recovered gas or checked for leaks, the natural person who did the work where the undertaking is a legal person, and the dates and results of leak repairs.","evidenceIds":["e2","e3","e14","e15","e16","e17"]},{"text":"Function of the list under title XVI DABM: the Flemish Government sets the list of infringements, with the legal basis and the concrete legal duty of each (art. 16.6.6, §1); infringements on the list are sanctioned with an administrative fine of EUR 50 to 400,000 (art. 16.6.6, §2); the criminal provision for intentional or negligent breaches of the environmental rules enforced by that title does not apply to conduct defined as an infringement (art. 16.6.1, §1).","evidenceIds":["e21","e22","e23","e27"]}],"timing":[{"text":"Annex 1, art. 28 in the version from 1 April 2026. Art. 3, in the version from 23 July 2026, names Regulation (EU) 2024/573 among the EU environmental rules meant in art. 16.1.1, §1, second paragraph, DABM.","evidenceIds":["e5","e6","e7","e26"]}],"quantities":[{"text":"At least five years' retention.","evidenceIds":["e4"]}],"limitations":["The annex sets no fine amount, category or tariff per breach, and this record does not say which fine or penalty a given breach attracts. A provision that is not on the list is not shown to be lawful or unpunished.","UNKNOWN, for a qualified legal reviewer (question Q-50844db9-23c6-4c5f-9a89-e76e902fac75 in the open-question register): is a breach of art. 7 of Regulation (EU) 2024/573 an administrative infringement under annex 1, art. 28? Annex 1, art. 28 appears in the archived copy only in the version from 1 April 2026 and names only Regulation (EU) No 517/2014. Reading A: art. 37(5) of Regulation 2024/573 and its annex X (art. 6 to art. 7) make the listed reference a reference to art. 7, so its breach is listed. Reading B: the list must describe the legal basis and the concrete duty (art. 16.6.6, §1, DABM) and is read strictly, so it covers only the duties it describes. Even on reading A it is open whether the data that only art. 7 asks for are covered. The archived texts do not settle this, nor which sanction regime of title XVI DABM would apply if the breach is not listed. Do not derive a penalty, a compliance status or a default from this record; show both readings and never block a worker on either.","Annex 3, points 19° and 20°, make local restoration authorities competent for both F-gas regulations for class 2/3 and non-classified installations.","The same annex article also lists the reporting duties of art. 19(1) and annex VII of Regulation 517/2014 (producers, importers and exporters). They are not worked out here. The rows for art. 6(1) and 6(2) are kept in one record because they come from one infringement list with one legal effect and share the same open question; the list has no separate legal effect per actor.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1 in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as the current version of that annex article. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e

- inputSha256: `6a98ed8f196f99ffeac60d9fef6c5f12f3895b277f55f36345cdf26e3bcc5f4c`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context), eu-f-gas-regulation-2024-573/p-0510d2333c24008666f55ff0 (cited), eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (cited), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-f3487d3d62031ab0afd03a52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e","kind":"obligation","title":"Regulation (EU) 2024/573, Art. 8(8), first sentence: from 1 January 2025 building owners and contractors must avoid emissions as far as possible when foam panels containing listed F-gases are removed during renovation, refurbishment or demolition, by ensuring that the gases are destroyed","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-68c90cf2a98151712327a058","quote":"In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-68c90cf2a98151712327a058","quote":"Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof."}],"actor":{"text":"Building owners and contractors","evidenceIds":["e1"]},"action":{"text":"Must ensure that emissions are avoided as far as possible during the works, by ensuring that the gases are destroyed when the foams or the gases are handled.","evidenceIds":["e1"]},"conditions":[{"text":"Renovation, refurbishment or demolition works that involve the removal of foam panels.","evidenceIds":["e1"]},{"text":"The panels contain foam with fluorinated greenhouse gases listed in Annex I or in section 1 of Annex II.","evidenceIds":["e1"]},{"text":"A 'foam panel' is a structure made of layers containing a foam and a rigid material, such as wood or metal, bonded to one or both sides (Art. 3(45)). Foam in laminated boards (foam boards covered with a thin layer of flexible material such as plastic, Art. 3(46)) installed in cavities or built-up structures falls under the separate Art. 8(9).","evidenceIds":["e2","e5","e6"]},{"text":"Destruction technology (Art. 8(11)): gases listed in section 1 of Annex I, and products containing them, may be destroyed only with technologies approved by the parties to the Montreal Protocol. Other fluorinated greenhouse gases for which no technology has yet been approved may be destroyed only with a technology that complies with EU and national waste law, and only if the additional requirements of that law are met.","evidenceIds":["e3","e4"]}],"timing":[{"text":"From 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Art. 8(8) names building owners and contractors together. It does not divide the duty between them; how it is shared in a given project is UNKNOWN on the archived text.","If the gases are recovered, only appropriately qualified natural persons may do so: see lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a. Art. 8(8) does not say what may be done with recovered gas other than destruction.","The documentation rule for technically infeasible removal stands in Art. 8(9), second subparagraph, and refers to the foams of that paragraph (lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005). Art. 8(8) contains no such rule.","Which gas a given panel contains, and which destruction technologies the parties to the Protocol have approved, are facts outside the archived text. Waste-law duties for the removed panels are not covered here.","Read in the archived Dutch consolidation of Regulation (EU) 2024/573 (with corrigenda; Art. 8(8) carries the marker C1); the English wording is a translation. Other language versions, the authentic Official Journal text, later amendments and Belgian or regional implementation were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004","evidenceIds":["e1"],"note":"Art. 8(8), first sentence, split from the composite record."}]}
```

## lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a

- inputSha256: `1085b7f382f6ae43b864ed53a52c43dce69b0a647a6ebc44a7d3bd44aaec3392`
- dependencyDigests: `{"lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e": "6a98ed8f196f99ffeac60d9fef6c5f12f3895b277f55f36345cdf26e3bcc5f4c"}`
- passages: eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context), eu-f-gas-regulation-2024-573/p-0510d2333c24008666f55ff0 (cited), eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (context), eu-f-gas-regulation-2024-573/p-f3487d3d62031ab0afd03a52 (context), eu-f-gas-regulation-2024-573/p-e1bd7d07dba2dcd75fae0e50 (cited), eu-f-gas-regulation-2024-573/p-5e52f37ed1fa5b543d73083d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a","kind":"obligation","title":"Regulation (EU) 2024/573, Art. 8(8), second sentence: if F-gases are recovered when foam panels are removed during building works, only natural persons with appropriate qualifications may carry out the recovery","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e1bd7d07dba2dcd75fae0e50","quote":"terugwinning uit de in artikel 8, lid 2, en in Artikel 8, lid 3, punt a), vermelde apparatuur."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e1bd7d07dba2dcd75fae0e50","quote":"terugwinning van gefluoreerde broeikasgassen uit de in artikel 8, lid 3, punten b) en c), en in artikel 8, lid 10, tweede alinea, vermelde apparatuur;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Exploitanten van producten en apparatuur die niet in lid 2, 3, 8 of 9 zijn opgenomen"}],"actor":{"text":"The natural person who recovers the gases","evidenceIds":["e1"]},"action":{"text":"May carry out the recovery only with appropriate qualifications.","evidenceIds":["e1"]},"conditions":[{"text":"The gases are recovered. The rule does not require every building owner or contractor to hold a qualification, and it does not itself require recovery.","evidenceIds":["e1"]},{"text":"The gases are the fluorinated greenhouse gases listed in Annex I or section 1 of Annex II in the foam of foam panels removed during renovation, refurbishment or demolition works (Art. 8(8), first sentence).","evidenceIds":["e1","e2"]},{"text":"Art. 8(8) does not say which qualification is appropriate. The activities for which Art. 10(1) requires a certificate or training attestation include recovery from the equipment of Art. 8(2), 8(3) and 8(10); recovery from the foam panels of Art. 8(8) is not named, and Art. 8(10) covers only products and equipment outside Art. 8(8). The required qualification is UNKNOWN on the archived text.","evidenceIds":["e1","e3","e4","e5"]}],"timing":[{"text":"Art. 8(8) sets its start date, 1 January 2025, in the first sentence; the second sentence has no date of its own.","evidenceIds":["e1","e2"]}],"limitations":["UNKNOWN: which certificate, training attestation or other proof counts as an appropriate qualification for recovering gas from foam panels. Do not assume that a refrigeration certificate under Art. 10 is sufficient or required. Belgian and regional rules on this point were not checked.","The same sentence stands in Art. 8(9) for foam in laminated boards; that rule is not covered by this record.","Read in the archived Dutch consolidation of Regulation (EU) 2024/573 (with corrigenda; Art. 8(8) carries the marker C1); the English wording is a translation. Other language versions, the authentic Official Journal text, later amendments and Belgian or regional implementation were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004","evidenceIds":["e1"],"note":"Art. 8(8), second sentence, split from the composite record."},{"type":"DEPENDS_ON","target":"lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e","evidenceIds":["e1","e2"],"note":"'Those gases' and the works are defined by the first sentence of Art. 8(8)."}]}
```

## lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006

- inputSha256: `c24ad2894904a554ee0b6da309f986044266b9925ed73307746c60fbbbb11ea2`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (context), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (cited), eu-f-gas-regulation-2024-573/p-7fe7a9b03eb815628f1e1989 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006","kind":"prohibition","title":"Placing on the market of stationary air-to-air split systems up to 12 kW with F-gases of GWP 150 or more prohibited from 2029","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2029"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“mobiel”: is gewoonlijk in beweging tijdens de werking;"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of"},{"id":"e21","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV."},{"id":"e22","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving"},{"id":"e23","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e24","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e25","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2035"}],"actor":{"text":"Anyone who places the systems on the Union market (Article 3(6)): release for free circulation, first supply or making available to another person in the Union, or use of manufactured equipment for own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Must not place on the market, from 1 January 2029, stationary air-to-air split systems with a rated capacity of up to and including 12 kW that contain, or rely for their functioning on, fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(c)).","evidenceIds":["e1","e2","e3","e13","e16"]},"conditions":[{"text":"Only stationary equipment is covered: point 9 stands under the Annex IV heading for stationary air conditioning and stationary heat pumps. 'Stationary' means normally not in motion during operation (Article 3(20)); mobile equipment (Article 3(21)) is outside this point.","evidenceIds":["e13","e16","e17","e18"]},{"text":"A split system consists of refrigerant-pipe units that form a separate but interconnected unit, with parts of the refrigerant circuit installed and connected at the place of use (Article 3(39)).","evidenceIds":["e15"]},{"text":"Annex IV footnote (1) treats as 'split' (category 9), and subjects to the same requirements, in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. Fixed double-duct air conditioners are covered. Whether 'met twee luchtkanalen' (with two air ducts) also limits the fixed heat pumps is UNKNOWN on the archived Dutch text; point 8 separately lists self-contained heat pumps, which speaks against reading every fixed heat pump as split.","evidenceIds":["e14","e13","e23"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"Equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union, nor exported (Article 11(1), third subparagraph).","evidenceIds":["e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"Commissioning is a separate act with its own rule. Article 13(19) prohibits commissioning equipment of point 9(b) to (f) after the prohibition date, unless the operator can show that safety requirements at the specific location do not allow equipment with a lower-GWP gas, or that the equipment was placed on the market before that date. The operator keeps the supporting documents for at least five years (Article 13(20); lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009).","evidenceIds":["e19","e20","e21","e22"]}],"exceptions":[{"text":"Where necessary to meet safety requirements at the site. 'Safety requirements' are rules on the safe use of F-gases or natural refrigerants, or of equipment with them, that prohibit certain F-gases or their alternatives (Article 3(42)). The label must then state that the equipment may be used only where safety requirements or national safety standards require it (Article 12(15)).","evidenceIds":["e1","e10","e12"]},{"text":"Military equipment is exempt from the Article 11(1) prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment for which it has been established, under ecodesign requirements adopted under Directive 2009/125/EC, that its life-cycle CO2-equivalent emissions are lower than those of equivalent equipment that meets those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)). It exists only once such an act is adopted; exempted equipment is labelled with the end date of the exemption (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2029.","evidenceIds":["e2","e3"]},{"text":"From 1 January 2035, point 9(d) prohibits placing on the market split systems up to and including 12 kW with any fluorinated greenhouse gas, whatever its GWP, with the same safety exception (lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007).","evidenceIds":["e24","e25"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW; GWP of 150 or more.","evidenceIds":["e1"]}],"limitations":["This record does not state a ban on installing, using or servicing systems lawfully placed on the market before the date. The Article 13 rules on commissioning and servicing are separate.","No implementing act under Article 11(5) that exempts point 9(c) is in the saved sources. Whether one exists is UNKNOWN. Point 9(a), which already applies from 1 January 2025 to certain single split systems with less than 3 kg of gas and a GWP of 750 or more, is not worked out here.","Source: archived Dutch consolidation of Regulation (EU) 2024/573 (with corrigenda); the English wording is a translation. Other language versions, the authentic Official Journal text and later amendments were not checked. Belgian implementation was not checked.","Research proposition, not an executable compliance rule. Empty claim lists do not establish that no other condition or exception exists."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-environmental-enforcement-government-decree-2025-05-23 p-e7f990a093b441861d91dbee (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
ART 27. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, § 1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
27, lid 1 | Elke onderneming verstrekt de Commissie en, door middel van een afschrift, de bevoegde instantie van de betrokken lidstaat voor elke gereguleerde stof en elke in bijlage II genoemde nieuwe stof jaarlijks uiterlijk op 31 maart de in de leden 2 tot en met 6 vermelde gegevens over het voorafgaande kalenderjaar.
27, lid 2 | Iedere producent verstrekt de volgende gegevens: a) zijn totale productie voor elke in lid 1 bedoelde stof; b) de in de Gemeenschap op de markt gebrachte of voor eigen rekening van de producent gebruikte geproduceerde hoeveelheden, gesplitst naar productie voor gebruik als grondstof, gebruik als technische hulpstof, of andere toepassingen; c) de productie om te voorzien in de behoeften voor essentiële analytische en laboratoriumtoepassingen in de Gemeenschap waarvoor overeenkomstig artikel 10, lid 6, vergunning is verleend; d) de productie om in de essentiële analytische en laboratoriumtoepassingen van de partijen waarvoor overeenkomstig artikel 10, lid 8, toestemming is verleend, te voorzien; e) in voorkomende geval, de toename van de productie waarvoor in verband met industriële rationalisering krachtens artikel 14, leden 2, 3 en 4, toestemming is verleend; f) de gerecycleerde, geregenereerde of vernietigde hoeveelheden onder vermelding van de bij de vernietiging gebruikte techniek, met inbegrip van de in artikel 3, punt 14, bedoelde als bijproduct geproduceerde en vernietigde hoeveelheden; g) de voorraden; h) de van en aan andere producenten in de Gemeenschap gekochte en verkochte hoeveelheden.
27, lid 3 | Iedere importeur verstrekt voor elke in lid 1 bedoelde stof de volgende gegevens: a) de in de Gemeenschap in het vrije verkeer gebrachte hoeveelheden, uitgesplitst naar invoer voor gebruik als grondstof of als technische hulpstof, voor essentiële analytische en laboratoriumtoepassingen waarvoor overeenkomstig artikel 10, lid 6, vergunning is verleend, voor gebruik voor quarantainedoeleinden en toepassingen voorafgaand aan het vervoer en voor vernietiging; Importeurs die gereguleerde stoffen voor vernietiging hebben ingevoerd, vermelden tevens voor elke stof de eindbestemming of eindbestemmingen, onder vermelding, voor elke eindbestemming, van de hoeveelheden van elke stof die daar afgeleverd zijn en van de naam en het adres van de vernietigingsinstallatie; b) de hoeveelheden die volgens andere douaneprocedures zijn ingevoerd, onder aparte vermelding van de soort douaneprocedure en het aangegeven gebruik; c) de hoeveelheden gebruikte in lid 1 bedoelde stoffen die voor recycling of voor regeneratie zijn ingevoerd; d) de voorraden; e) de van en aan andere ondernemingen in de Gemeenschap gekochte en verkochte hoeveelheden; f) het land van uitvoer.
27, lid 4 | Iedere exporteur verstrekt voor elke in lid 1 bedoelde stof de volgende gegevens: a) de hoeveelheden uitgevoerde stoffen, uitgesplitst naar uitvoer naar de verschillende landen van bestemming, en naar uitvoer voor gebruik als grondstof of als technische hulpstof, voor essentiële analytische en laboratoriumtoepassingen, voor kritische toepassingen en voor toepassingen voor quarantainedoeleinden en toepassingen voorafgaand aan het vervoer; b) de voorraden; c) de van en aan andere ondernemingen in de Gemeenschap gekochte en verkochte hoeveelheden; d) het land van bestemming.
27, lid 5 | Elke onderneming die gereguleerde stoffen vernietigt als bedoeld in lid 1 en niet onder lid 2 valt, verstrekt de volgende gegevens: a) de hoeveelheden van die stoffen die werden vernietigd, met inbegrip van de hoeveelheden die zich in producten of apparaten bevonden; b) de voorraden van die stoffen die wachten op vernietiging, met inbegrip van de hoeveelheden die zich in producten of apparaten bevinden; c) de bij de vernietiging gebruikte techniek.
27, lid 6 | Elke onderneming die gereguleerde stoffen als grondstof of als technische hulpstof gebruikt, verstrekt de volgende gegevens: a) de hoeveelheden van die stoffen die als grondstof of als technische hulpstof worden gebruikt; b) de voorraden van die stoffen; c) de betrokken methoden en emissies.
27, lid 7 | Elke producent of importeur die overeenkomstig artikel 10, lid 6, een vergunning heeft verkregen, deelt de Commissie en, door middel van een afschrift, de bevoegde instantie van de betrokken lidstaat jaarlijks vóór 31 maart voor alle stoffen waarvoor hij toestemming heeft verkregen mee waarvoor die zijn gebruikt, welke hoeveelheden hij het voorgaande jaar heeft gebruikt, welke hoeveelheden hij in voorraad heeft, gerecycleerd, geregenereerd of vernietigd heeft en welke hoeveelheden producten en apparaten die deze stoffen bevatten of nodig hebben hij op de communautaire markt gebracht en/of uitgevoerd heeft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-810553eaa6dabd9854b3228b (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
ART 28. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006, en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, §1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
6, lid 1 | Exploitanten van apparatuur die ingevolge artikel 4, lid 1, op lekken moet worden gecontroleerd, belasten zich voor elk hieronder vallend apparaat met het verrichten en bijhouden van registraties waarin de volgende informatie wordt gespecificeerd: a) de hoeveelheid en het type geïnstalleerde gefluoreerde broeikasgassen; b) de hoeveelheden tijdens installatie, onderhoud en service of door lekkage toegevoegde gefluoreerde broeikasgassen; c) of de hoeveelheden geïnstalleerde gefluoreerde broeikasgassen gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf en, waar van toepassing, het certificeringsnummer; d) de hoeveelheid teruggewonnen gefluoreerde broeikasgassen; e) de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, gerepareerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat; f) de datums en resultaten van de volgens artikel 4, leden 1 tot en met 3, uitgevoerde controles; g) indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gefluoreerde broeikasgassen terug te winnen en te verwijderen.
6, lid 2 | Tenzij de in lid 1 bedoelde registraties in een door de bevoegde autoriteiten van de lidstaten opgezette databank worden opgenomen, gelden de volgende regels: a) de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde registraties; b) ondernemingen die de in lid 1, onder e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde registraties. De in lid 1 bedoelde registraties worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of de Commissie. Voor zover dergelijke registraties informatie in verband met het milieu bevatten, is naargelang het geval Richtlijn 2003/4/EG van het Europees Parlement en de Raad of Verordening (EG) nr. 1367/2006 van het Europees Parlement en de Raad van toepassing.
19, lid 1 | Uiterlijk op 31 maart 2015 en vervolgens elk jaar rapporteert iedere producent, invoerder en uitvoerder die tijdens het voorgaande kalenderjaar een metrische ton of 100 ton CO2 -equivalent of meer gefluoreerde broeikasgassen en in bijlage II vermelde gassen heeft geproduceerd, ingevoerd of uitgevoerd, aan de Commissie de in bijlage VII beschreven gegevens over elk van deze stoffen voor het betrokken kalenderjaar. Deze bepaling is ook van toepassing op ondernemingen die een quotum ontvangen ingevolge artikel 18, lid 1.
Bijlage VII | KRACHTENS ARTIKEL 19 MEE TE DELEN GEGEVENS 1. Elke in artikel 19, lid 1, bedoelde producent brengt verslag uit over: a) de totale hoeveelheid van elke stof van de lijst in de bijlagen I en II, die hij in de Unie heeft geproduceerd en geeft daarbij de belangrijkste categorieën toepassingen waarvoor de stof wordt gebruikt aan; b) de hoeveelheden van elke stof van de lijst in bijlage I en, indien van toepassing, bijlage II, die hij in de Unie op de markt heeft gebracht, met afzonderlijke specificatie van de hoeveelheden die op de markt zijn gebracht voor gebruik als grondstof, rechtstreekse uitvoer, vervaardiging van doseerinhalatoren voor de toediening van geneesmiddelen, gebruik in militaire apparatuur en gebruik bij het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector van de productie van halfgeleiders; c) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die respectievelijk zijn gerecycleerd, geregenereerd en vernietigd; d) aan het begin en het einde van de verslagperiode bestaande voorraden; e) een eventuele toestemming om van een quotum gebruik te maken voor het doel van artikel 14, met specificatie van de relevante hoeveelheden. 2. Elke in artikel 19, lid 1, bedoelde invoerder brengt verslag uit over: a) de hoeveelheid van elke stof van de lijst in bijlage I en, indien van toepassing, bijlage II, die hij in de Unie heeft ingevoerd en geeft daarbij de belangrijkste categorieën toepassingen waarvoor de stof wordt gebruikt aan, met afzonderlijke specificatie van de hoeveelheden die op de markt zijn gebracht voor vernietiging, gebruik als grondstof, rechtstreekse uitvoer, herverpakking, vervaardiging van doseerinhalatoren voor de toediening van geneesmiddelen, gebruik in militaire apparatuur en gebruik bij het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector van de productie van halfgeleiders; b) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die respectievelijk zijn gerecycled, geregenereerd en vernietigd; c) een eventuele toestemming om van een quotum gebruik te maken voor het doel van artikel 14, met specificatie van de relevante hoeveelheden; d) aan het begin en het einde van de verslagperiode bestaande voorraden. 3. Elke in artikel 19, lid 1, bedoelde uitvoerder brengt verslag uit over: a) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die hij uit de Unie heeft uitgevoerd voor andere doeleinden dan recycling, regeneratie of vernietiging; b) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die hij heeft uitgevoerd uit de Unie om respectievelijk te worden gerecycled, geregenereerd en vernietigd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4a80d1894c3c925f456b2e0c (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
ART 29. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Bijlage 2 van het Verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en Binnenvaart van 9 september 1996 en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, §1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
7.09 | De verlader vermeldt in de vervoersovereenkomst en vervoersdocumenten de volgende informatie: - de naam en het viercijferige nummer overeenkomstig Aanhangsel III van elke goederensoort die hij voor vervoer heeft aangeboden en, - het UN-nummer overeenkomstig Aanhangsel IIIa en, - de variabele AVFL-waarde (afhankelijk van de samenstelling van het mengsel) indien deze niet is vermeld in kolom 3 van de tabellen I tot en met III van Aanhangsel IIIa.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7cbe20897bfbece1a8e09a80 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
ART 2. (vanaf 2026-07-23)
In dit besluit wordt verstaan onder:
1° decreet van 5 april 1995: het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
2° departement: het departement Omgeving;
3° gemeentelijke stedenbouwkundige inspecteur: het personeelslid, vermeld in artikel 1.4.9, §1, derde lid, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
4° GPBV-installatie: een GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995;
5° gewestelijke stedenbouwkundige inspecteur: het personeelslid, vermeld in artikel 1.4.9, §1, tweede lid, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
6° indelingslijst: de indelingslijst, vermeld in artikel 5.1.1, 7°, van het decreet van 5 april 1995;
7° maatregelenregister: het maatregelenregister, vermeld in artikel 82 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
8° milieuhygiëneregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 1°, 5°, 5°/1, 6°, 8°, 9°, 10°, 12°, 13°bis, 17°, 17°bis, 18°, 19°, 19°bis, 19°ter, 21°, 23°, van het decreet van 5 april 1995, en de regelgeving, vermeld in artikel 3, 3°, 4°, 6°, 7°, 9° tot en met 12°, 14° t/m 21°, 23°, 25° tot en met 34°, en in artikel 4, van dit besluit;
9° referentiemeetmethode: een geschreven en publiek toegankelijke methode die voor een bepaalde meting is omschreven en die voldoet aan bepaalde vereisten zoals nader omschreven in artikel 9, §2;
10° toezichthouder, bevoegd voor omgevingshandhaving: elke toezichthouder als vermeld in artikel 8, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die bevoegd is voor de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en/of de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, of onderdelen daarvan.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4e7edad199579e18abe6860c (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
ART 3. (vanaf 2026-07-23)
De volgende verordeningen en ook de verordeningen die door of krachtens die verordeningen worden uitgevaardigd, behoren tot de milieuregelgeving van de Europese Unie, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995:
1° verordening (EEG) nr. 3254/91 van de Raad van 4 november 1991 houdende een verbod op het gebruik van de wildklem in de gemeenschap en op het binnenbrengen in de gemeenschap van pelzen en produkten die vervaardigd zijn van bepaalde in het wild levende diersoorten uit landen waar gebruik wordt gemaakt van de wildklem of andere vangmethoden die niet stroken met de internationale normen voor humane vangst met behulp van vallen;
2° verordening (EG) nr. 338/97 van de Raad van 9 december 1996 inzake de bescherming van in het wild levende dier- en plantensoorten door controle op het desbetreffende handelsverkeer;
3° verordening (EG) nr. 850/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de persistente organische verontreinigde stoffen en tot wijziging van Richtlijn 97/117/EEG;
4° verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 betreffende de instelling van een Europees register inzake de uitstoot en overbrenging van verontreinigende stoffen en tot wijziging van de Richtlijnen 91/689/EEG en 96/61/EG van de Raad;
5° verordening (EG) nr. 865/2006 van de Commissie van 4 mei 2006 houdende uitvoeringsbepalingen van Verordening (EG) nr. 338/97 van de Raad inzake de bescherming van in het wild levende dier- en plantensoorten door controle op het desbetreffende handelsverkeer;
6° verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
7° verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie;
8° verordening (EG) nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur;
9° verordening (EG) nr. 1418/2007 van de Commissie van 29 november 2007 betreffende de uitvoer, met het oog op terugwinning, van bepaalde in bijlage III of III A bij Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad genoemde afvalstoffen naar bepaalde landen waarop het OESO-besluit betreffende het toezicht op de grensoverschrijdende overbrenging van afvalstoffen niet van toepassing is;
10° verordening (EG) nr. 1497/2007 van de Commissie van 18 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire brandbeveiligingssystemen die bepaalde gefluoreerde broeikasgassen bevatten;
11° verordening (EG) nr. 1516/2007 van de Commissie van 19 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire koel-, klimaatregelings- en warmtepompapparatuur die bepaalde gefluoreerde broeikasgassen bevat;
12° verordening (EG) nr. 1102/2008 van het Europees Parlement en de Raad van 22 oktober 2008 inzake het verbod op de uitvoer van metallisch kwik en andere kwikverbindingen en -mengsels en de veilige opslag van metallisch kwik;
13° verordening (EG) nr. 359/2009 van de Commissie van 30 april 2009 tot schorsing van het binnenbrengen in de Gemeenschap van specimens van bepaalde in het wild levende dier- en plantensoorten;
14° verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
15° verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
16° verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
17° verordening (EU) nr. 333/2011 van de raad van 31 maart 2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad;
18° verordening (EU) nr. 601/2012 van de Commissie van 21 juni 2012 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
19° verordening (EU) nr. 1179/2012 van de Commissie van 10 december 2012 tot vaststelling van criteria die bepalen wanneer kringloopglas overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
20° verordening (EU) nr. 715/2013 van de Commissie van 25 juli 2013 tot vaststelling van criteria die bepalen wanneer koperschroot overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
21° verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG;
22° verordening (EU) nr. 511/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende voor gebruikers bestemde nalevingsmaatregelen uit het Protocol van Nagoya inzake toegang tot genetische rijkdommen en de eerlijke en billijke verdeling van voordelen voortvloeiende uit hun gebruik in de Unie;
23° verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006;
24° verordening (EU) nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten;
25° verordening (EU) nr. 1357/2014 van de Commissie van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen;
26° verordening (EU) 2017/852 van het Europees Parlement en de Raad van 17 mei 2017 betreffende kwik, en tot intrekking van Verordening (EG) nr. 1102/2008;
27° uitvoeringsverordening (EU) 2018/2066 van de Commissie van 19 december 2018 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad en tot wijziging van Verordening (EU) nr. 601/2012 van de Commissie;
28° verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen;
29° gedelegeerde verordening (EU) 2019/1666 van de Commissie van 24 juni 2019 tot aanvulling van Verordening (EU) 2017/625 van het Europees Parlement en de Raad wat betreft de voorwaarden voor de monitoring van het vervoer en de aankomst van zendingen van bepaalde goederen van de grenscontrolepost van aankomst tot de inrichting op de plaats van bestemming in de Unie;
30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;
31° verordening (EU) 2024/590 van het Europees Parlement en de Raad van 7 februari 2024 betreffende stoffen die de ozonlaag afbreken, en tot intrekking van Verordening (EG) nr. 1005/2009;
32° verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2; excerpt; retrieve the complete passage with source.passages)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, op voorwaarde dat het beheersorganisme voldoet aan de verplichtingen die het worden opgelegd in deze afdeling en de aanvaardingsplichtconvenant.
3.2.1.2, § 2, derde lid | Voor huishoudelijke afvalstoffen bevat de aanvaardingsplichtconvenant of het individuele aanvaardingsplichtplan bovendien een financiële zekerheid die overeenstemt met de geschatte kosten voor het overnemen door het Vlaamse Gewest van de aanvaardingsplicht gedurende zes maanden. In een aanvaardingsplichtconvenant kunnen andere zekerheden overeengekomen worden om de voortgang van de verbintenissen uit de overeenkomst te garanderen.
3.2.1.3, § 1, eerste en tweede lid | De producent waarvoor de aanvaardingsplicht geldt, moet jaarlijks rapporteren aan de OVAM over de wijze waarop hij uitvoering geeft aan de aanvaardingsplicht. De producent kan een organisatie aanduiden om de rapportage uit te voeren. Voor de rapportering geldt dat: 1° de cijfergegevens die in het kader van de aanvaardingsplicht aan de OVAM worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling; 2° de cijfergegevens van inzamelaars, afvalstoffenhandelaars of -makelaars, hergebruikcentra en verwerkers die in het kader van de aanvaardingsplicht aan het beheersorganisme of de producent worden geleverd, worden gevalideerd door een onafhankelijke keuringsinstelling; 3° de cijfergegevens die in het kader van de aanvaardingsplicht door de producenten aan het beheersorganisme worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling. Het beheersorganisme of een door dat organisme aangestelde derde kan die taak overnemen, op voorwaarde dat alle leden minstens eenmaal om de drie jaar gecontroleerd worden en het beheersorganisme over die actie en de resultaten jaarlijks aan de OVAM rapporteert; 4° van verplichtingen, vermeld in punt 1°, 2° en 3°, kan worden afgeweken in een aanvaardingsplichtconvenant of in een individueel aanvaardingsplichtplan als de kwaliteit van de cijfergegevens op een andere manier gegarandeerd kan worden.
3.2.1.6, §2, derde lid | De beheerder van een onlinemarkplaats bezorgt aan de OVAM elk jaar uiterlijk op 1 maart een overzicht van alle producenten die het voorbije jaar op zijn onlinemarkplaats overeenkomsten op afstand hebben kunnen sluiten met particuliere huishoudens of andere gebruikers dan particuliere huishoudens op het grondgebied, en hun registratienummer bij de betrokken beheersorganisaties.
3.2.2.1, § 1 | Een aanvaardingsplichtconvenant kan gesloten worden onder de voorwaarde dat door de organisaties van ondernemingen die de producenten vertegenwoordigen waarvoor de aanvaardingsplicht geldt, een of meer beheersorganismen worden aangewezen die de aanvaardingsplicht van de bij hen aangesloten producenten waarvoor de aanvaardingsplicht geldt op zich nemen.
3.2.2.1, § 2 | Een beheersorganisme voldoet aan al de volgende voorwaarden: 1° het beheersorganisme is opgericht conform de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk en de stichtingen; 2° het beheersorganisme heeft als statutair doel het ten laste nemen van de aanvaardingsplicht voor rekening van de aangesloten producenten; 3° de beheerders of de personen die de vereniging kunnen verbinden, bezitten hun burgerlijke en politieke rechten; 4° de beheerders of de personen die de vereniging kunnen verbinden, zijn tijdens de laatste vijf jaar niet veroordeeld voor een inbreuk op de milieuwetgeving van de Gewesten of van een lidstaat van de Europese Unie; 5° het beheersorganisme beschikt over de nodige financiële, menselijke en technische middelen om de aanvaardingsplicht te vervullen; 6° het beheersorganisme bedient op homogene wijze het gehele grondgebied waar de producenten hun producten op de markt brengen zodat de inzameling, recyclage en nuttige toepassing van het afval, met het oog op het vervullen van de aanvaardingsplicht, gewaarborgd is.
3.2.2.1, § 3 | Het beheersorganisme legt uiterlijk zes maanden na de ondertekening van de aanvaardingsplichtconvenant een beheerplan voor de looptijd van de aanvaardingsplichtconvenant ter goedkeuring voor aan de OVAM, waarin het aangeeft hoe het de bepalinge
[... 4568 more characters]
```

### eu-f-gas-regulation-2024-573 p-fdbc8c86f44b9a57ad97e46a (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 36
Wijziging van Richtlijn (EU) 2019/1937
In deel I, afdeling E, punt 2, van de bijlage bij Richtlijn (EU) 2019/1937 wordt het volgende punt toegevoegd:
“vi)
Verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014 (PB L, 2024/573, 20.2.2024, ELI: http://data.europa.eu/eli/reg/2024/573/oj.).”.
```

### eu-f-gas-regulation-2024-573 p-bb6ddc02ae00df48cda1a69b (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 37
Intrekking en overgangsbepalingen
1.
Verordening (EU) nr. 517/2014 wordt ingetrokken.
2.
```

### eu-f-gas-regulation-2024-573 p-aede859d3e3f2c056252a737 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024.
3.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-17ce83cbc9f52e6225dd42b1 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 6
Lekkagedetectiesystemen
1.
De exploitanten van in artikel 5, lid 2, punten a) tot en met d), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer, of 100 kg of meer van in bijlage II, deel 1, vermelde gassen, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
2.
De exploitanten van in artikel 5, lid 2, punten e) en f), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer en die na 1 januari 2017 is geïnstalleerd, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
3.
De exploitanten van in artikel 5, lid 2, punten a) tot en met e), genoemde stationaire apparatuur waarop lid 1 of 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de twaalf maanden worden gecontroleerd, teneinde de goede werking ervan te garanderen.
4.
De exploitanten van in artikel 5, lid 2, punt f), genoemde stationaire apparatuur waarop lid 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de zes jaar worden gecontroleerd, teneinde de goede werking ervan te garanderen.
```

### eu-f-gas-regulation-2024-573 p-aedb66dee82941a2b87665ca (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 7
Bewaren van gegevens
1.
Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:
a)
de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;
b)
de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;
c)
de hoeveelheid teruggewonnen gassen;
d)
indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;
e)
de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;
f)
de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;
g)
indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen.
2.
Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

### eu-f-gas-regulation-2024-573 p-9ea92e8059eb6b7e58fc3d32 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 6
```

### eu-f-gas-regulation-2024-573 p-29ae1c5b82b96c7e1cf2179f (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 6
```

### eu-f-gas-regulation-2024-573 p-4d83223ba6252e552a8849f0 (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 7
```

### eu-f-gas-regulation-2024-573 p-50cb8767eab3d0241a5da6aa (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
Artikel 7, lid 1
```

### eu-f-gas-regulation-2024-573 p-650d8dfae9dcaf59c01ba7ad (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
c)
de in het betreffende kalenderjaar geleverde en ontvangen hoeveelheid ervan, opgesplitst per individuele leverancier of ontvanger;
d)
de namen en contactgegevens van de leveranciers of ontvangers;
e)
de tijdens het betrokken kalenderjaar verbruikte hoeveelheid ervan, met precisering van het feitelijke gebruik, en
f)
de op 1 januari en 31 december van het betrokken kalenderjaar opgeslagen hoeveelheid.
De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie. Die bevoegde autoriteiten en de Commissie waarborgen de vertrouwelijkheid van de in die registers opgenomen informatie.
6.
De Commissie mag door middel van een uitvoeringshandeling de vorm van de in de leden 1, 3, 4 en 5 bedoelde gegevens bepalen en aangeven hoe die moeten worden opgesteld en bijgehouden. De uitvoeringshandeling wordt vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### flemish-dabm-decree-1995 p-61aac7361927a334ecbfbb49 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
ART. 16.6.6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-e1c660e22ce3d3c3527227e3 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
ART. 16.6.1. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-f9072a336390926a0049ebc3 (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
§1. Elke opzettelijke of door gebrek aan voorzorg of voorzichtigheid gepleegde schending van de door deze titel gehandhaafde milieuvoorschriften is strafbaar met een gevangenisstraf van een maand tot twee jaar en met een geldboete van 100 euro tot 250.000 euro of met een van die straffen.
Deze straffen gelden niet voor :
1° de gedragingen die als een inbreuk als vermeld in afdeling II, zijn ge-definieerd;
2° ...
3° de overtreding van de verplichting tot aangifte en betaling van de milieuheffingen, vermeld in artikel 50 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de verplichting tot betaling van de administratieve geldboete, vermeld in artikel 58 van voormeld decreet;
4° ...
5° het niet voldoen aan administratieve verplichtingen in het kader van een aanvraagprocedure, zoals een procedure tot aanvraag van een vergunning of machtiging, tot aanvraag van een subsidie of tot het verkrijgen van een erkenning, behalve wanneer opzettelijk informatie niet of onvolledig werd meegedeeld of wanneer opzettelijk onjuiste informatie werd meegedeeld;
6° het niet-voldoen aan de administratieve vormvereisten die bij een melding in acht genomen moeten worden, uitgezonderd het nalaten van een voorafgaande melding van de activiteit in kwestie.
```

### flemish-dabm-decree-1995 p-902f0ae6dbff0e427b1b9c47 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2)

```text
§2. De volgende personen worden bestraft met een gevangenisstraf van een maand tot een jaar en met een geldboete van 100 euro tot 100.000 euro of met een van die straffen:
1° personen die opzettelijk niet vervallen en niet opgeheven bestuurlijke maatregelen, gerechtelijke herstelmaatregelen of veiligheidsmaatregelen die regelmatig zijn opgelegd conform deze titel vóór de datum van de in-werking¬treding van artikel 19, 5°, van het decreet van [...] tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, niet uitvoeren, niet betalen of ne-geren;
2° personen die een bevel als vermeld in artikel 61, §6, van het Mestdecreet van 22 december 2006, niet uitvoeren of negeren.
```

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
Artikel 8
Terugwinning en vernietiging
1.
De exploitanten van apparatuur die niet in schuimen opgenomen gefluoreerde broeikasgassen bevat, zorgen ervoor dat die stoffen worden teruggewonnen en, na buitengebruikstelling van de apparatuur, worden gerecycled, geregenereerd of vernietigd.
De terugwinning van die stoffen wordt uitgevoerd door natuurlijke personen die houder zijn van de relevante certificaten zoals bedoeld in artikel 10.
2.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende stationaire apparatuur:
a)
de koelcircuits van koeling- en klimaatregelingsapparatuur en van warmtepompen;
b)
apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat;
c)
brandbeveiligingsapparatuur;
d)
elektrische schakelinrichtingen.
3.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende mobiele apparatuur:
a)
de koelcircuits van koeleenheden op koelwagens en op koelaanhangwagens;
b)
```

### eu-f-gas-regulation-2024-573 p-0510d2333c24008666f55ff0 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
de koelcircuits van koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers, met inbegrip van reefers, en van gekoelde treinwagons;
c)
de koelcircuits van klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen.
4.
Voor de terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG vallen en uit mobiele apparatuur zoals bedoeld in lid 3, punten b) en c), worden uitsluitend natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening beschouwd als personen die over passende kwalificaties beschikken.
5.
Vanaf 12 maart 2027 is de in lid 1 vastgestelde verplichting van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c).
6.
Teruggewonnen gefluoreerde broeikasgassen zoals vermeld in bijlage I en deel 1 van bijlage II mogen niet worden gebruikt voor het vullen of navullen van apparatuur, tenzij het gas is gerecycled of geregenereerd.
7.
Een onderneming die een houder met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen onmiddellijk vóór verwijdering heeft gebruikt, organiseert de terugwinning van alle restgassen om ervoor te zorgen dat die worden gerecycled, geregenereerd of vernietigd.
▼C1
8.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
9.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
▼B
Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt. Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
10.
Exploitanten van producten en apparatuur die niet in lid 2, 3, 8 of 9 zijn opgenomen en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, organiseren de terugwinning van de gassen, tenzij kan worden aangetoond dat dat technisch niet haalbaar is of buitensporige kosten met zich mee zou brengen. De exploitanten zorgen ervoor dat de terugwinning wordt uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken, zodat de gassen worden gerecycled, geregenereerd of vernietigd, of organiseren de vernietiging ervan zonder voorafgaande terugwinning.
```

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
De terugwinning van de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen uit klimaatregelingssystemen in motorvoertuigen die buiten het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad vallen, wordt uitsluitend uitgevoerd door natuurlijke personen die ten minste houder zijn van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
11.
In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën.
Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht.
12.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen ter aanvulling van deze verordening door een lijst op te stellen van producten en apparatuur waarvoor de terugwinning van de in de bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen dan wel de vernietiging van producten en apparatuur die dergelijke gassen bevatten zonder voorafgaande terugwinning van die gassen, technisch en economisch haalbaar wordt geacht, indien passend met specificatie van de toe te passen technologieën.
13.
De lidstaten bevorderen de terugwinning, recycling, regeneratie en vernietiging van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen.
```

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
“commercieel gebruik”: gebruik voor het opslaan, uitstallen of de distributie van producten in de detailhandel en catering die te koop zijn voor eindgebruikers;
30)
“brandbeveiligingsapparatuur”: de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen; dat omvat brandblussers;
31)
“organische rankinecyclus”: cyclus die condenseerbare stoffen bevat, waarbij warmte van een warmtebron wordt omgezet in kracht om elektrische of mechanische energie op te wekken;
32)
“militaire apparatuur”: voor specifiek militaire doeleinden bedoelde wapens, munitie en materieel die nodig zijn voor de bescherming van de wezenlijke veiligheidsbelangen van de lidstaten;
33)
“elektrische schakelinrichtingen”: schakeltoestellen en de combinatie van dergelijke toestellen, met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en omzetting van elektrische energie;
34)
“koelsysteem met centraal opgestelde compressoren”: systeem met twee of meer parallel werkende compressoren, die op een of meer gemeenschappelijke condensors en op een aantal koeltoestellen zoals vriestoonkasten, vrieskasten en diepvriezers, of gekoelde opslagruimten, zijn aangesloten;
35)
“primair koelmiddelcircuit van cascadesystemen”: het primair circuit van een indirect middentemperatuursysteem waarbij een combinatie van twee of meer afzonderlijke koelmiddelcircuits in serie verbonden zijn zodat het bovenste systeem de condensorwarmte van het onderste systeem absorbeert;
36)
“gebruik”: met betrekking tot gefluoreerde broeikasgassen, het gebruikmaken van die stoffen bij de productie, het onderhoud of de service, inclusief de navulling, van producten en apparatuur, of bij andere in deze verordening bedoelde activiteiten en processen;
37)
“vestiging binnen de Unie”: met betrekking tot een natuurlijke persoon, dat die persoon zijn of haar gewone verblijfplaats in de Unie heeft, en met betrekking tot een rechtspersoon, dat die in de Unie een vaste inrichting heeft zoals bedoeld in artikel 5, punt 32), van Verordening (EU) nr. 952/2013;
38)
“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;
39)
```

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;
40)
“klimaatregeling”: het proces waarbij lucht wordt behandeld om aan de eisen van een ruimte te voldoen door middel van de regeling van luchttemperatuur, -vochtigheid, -reinheid of -verdeling;
41)
“warmtepomp”: apparatuur die omgevingswarmte en/of restwarmte uit lucht-, water- of bodembronnen gebruikt om warmte of koelte te produceren, op basis van een of meerdere onderling verbonden onderdelen die een gesloten koelcircuit vormen waar een koelmiddel doorheen stroomt om warmte te onttrekken en vrij te geven;
42)
“veiligheidseisen”: voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden, onder meer wanneer een product dat of apparatuur die die stoffen bevat zich op een specifieke plaats van beoogd gebruik bevindt vanwege locatie- en toepassingsspecifieke kenmerken die zijn vastgesteld in:
a)
het recht van de Unie of het nationale recht, of
b)
een niet-juridisch bindende handeling met technische documentatie of normen die moeten worden toegepast om de veiligheid op de specifieke locatie te waarborgen, op voorwaarde dat die in overeenstemming zijn met het toepasselijke Unie- of nationale recht;
43)
“koeling”: het proces waarbij de temperatuur van een product, stof, systeem of ander voorwerp wordt gehandhaafd of verlaagd;
44)
“chiller”: een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden;
45)
“schuimpaneel”: een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;
46)
“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof.
HOOFDSTUK II
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-f3487d3d62031ab0afd03a52 (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
Artikel 9
Regelingen voor uitgebreide producentenverantwoordelijkheid
Onverminderd bestaande regelingen voor uitgebreide producentenverantwoordelijkheid zorgen de lidstaten ervoor dat de financieringsverplichtingen voor afgedankte elektrische en elektronische apparatuur zoals bedoeld in de artikelen 12 en 13 van Richtlijn 2012/19/EU uiterlijk op 31 december 2027 de financiering van de terugwinning omvatten, en de recycling, regeneratie of vernietiging, van de in de bijlagen I en II bij deze verordening vermelde gefluoreerde broeikasgassen uit producten en apparatuur die die gassen bevatten, die elektrische en elektronische apparatuur zijn in de zin van Richtlijn 2012/19/EU en die vanaf 11 maart 2024 in de handel zijn gebracht.
De lidstaten informeren de Commissie over de genomen maatregelen.
```

### eu-f-gas-regulation-2024-573 p-e1bd7d07dba2dcd75fae0e50 (cited by lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
Artikel 10
Certificering en opleiding
1.
▼C2
Natuurlijke personen worden gecertificeerd voor het uitvoeren van de volgende activiteiten waarbij gefluoreerde broeikasgassen in de zin van artikel 4, lid 7, artikel 5, lid 1, en artikel 8, lid 1, die de daarin gespecificeerde gefluoreerde broeikasgassen bestrijken, of waarbij relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn:
▼B
a)
installatie, onderhoud of service, reparatie of buitengebruikstelling van de in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), bedoelde apparatuur;
b)
controles op lekken van de apparatuur bedoeld in artikel 5, lid 2, punten a) tot en met e), en in artikel 5, lid 3, punten a) en b);
c)
terugwinning uit de in artikel 8, lid 2, en in Artikel 8, lid 3, punt a), vermelde apparatuur.
▼C2
Natuurlijke personen zijn ten minste houder van een opleidingsattest voor het uitvoeren van de volgende activiteiten waarbij gefluoreerde broeikasgassen in de zin van artikel 4, lid 7, artikel 5, lid 1, en artikel 8, leden 1 en 10, die de daarin gespecificeerde gefluoreerde broeikasgassen bestrijken, of waarbij relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn:
▼B
a)
onderhoud of service dan wel reparatie van klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG valt, en terugwinning van gefluoreerde broeikasgassen uit dergelijke apparatuur;
b)
terugwinning van gefluoreerde broeikasgassen uit de in artikel 8, lid 3, punten b) en c), en in artikel 8, lid 10, tweede alinea, vermelde apparatuur;
c)
```

### eu-f-gas-regulation-2024-573 p-5e52f37ed1fa5b543d73083d (context by lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
onderhoud of service, reparatie en controles op lekken van de in artikel 5, lid 3, punt c), vermelde apparatuur.
2.
Rechtspersonen worden gecertificeerd in de zin van artikel 4, lid 7, dat de daarin gespecificeerde gefluoreerde broeikasgassen bestrijkt, voor de installatie, het onderhoud of de service, de reparatie of de buitengebruikstelling van de in artikel 5, lid 2, punten a) tot en met e), en in artikel 5, lid 3, punten a) en b), vermelde apparatuur waarbij gefluoreerde broeikasgassen of relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn.
3.
Binnen één jaar na de inwerkingtreding van de in lid 8 bedoelde uitvoeringshandeling stellen de lidstaten certificeringsprogramma’s, met inbegrip van evaluatieprocedures, vast of passen zij die aan en zorgen zij ervoor dat er opleidingen over praktische vaardigheden en theoretische kennis beschikbaar zijn voor natuurlijke personen die de in lid bedoelde activiteiten uitvoeren. De lidstaten zorgen er ook voor dat er opleidingsprogramma’s voor het verkrijgen van opleidingsattesten overeenkomstig lid 1, tweede alinea, beschikbaar zijn.
4.
Binnen één jaar na de inwerkingtreding van de in lid 8 bedoelde uitvoeringshandeling stellen de lidstaten certificeringsprogramma’s voor de in lid 2 bedoelde rechtspersonen vast of passen zij die aan.
5.
De in lid 3 bedoelde certificeringsprogramma’s en opleidingen over praktische vaardigheden en theoretische kennis hebben betrekking op het volgende:
a)
geldende voorschriften en technische normen;
b)
emissiepreventie;
c)
terugwinning van in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen;
d)
veilig omgaan met apparatuur van het type en de omvang waarvoor het certificaat geldt;
e)
veilig omgaan met apparatuur die ontvlambare of giftige gassen bevat of onder hoge druk ’werkt, of andere relevante risico’s met zich meebrengt;
f)
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
12) Vensters voor particuliere woningen die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
13) Andere vensters die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2008
14) Schoeisel dat in bijlage I opgenomen gefluoreerde broeikasgassen bevat.
4 juli 2006
15) Banden die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
16) Ééncomponentschuimen die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen.
4 juli 2008
17) Schuimen:
a) Geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2020
b) Ander schuim dan geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevat, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2023
c) Soorten schuim die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen.
1 januari 2033
18) Aerosolen die in de handel worden gebracht om aan het grote publiek voor amusements- of decoratiedoeleinden te worden verkocht, zoals opgenomen in punt 40 van bijlage XVII bij Verordening (EG) nr. 1907/2006, en signaalhoornen die HFK’s met een GWP van 150 of meer bevatten.
4 juli 2009
19) Technische aerosolen:
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
a) die HFK’s bevatten met een GWP van 150 of meer, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen of indien die voor medische toepassingen worden gebruikt;
1 januari 2018
b) die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen of indien die voor medische toepassingen worden gebruikt.
1 januari 2030
20) Producten voor persoonlijke verzorging (bijv. mousse, crèmes, schuim, vloeistoffen of sprays) die gefluoreerde broeikasgassen bevatten.
1 januari 2025
21) Apparatuur voor het koelen van de huid die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat of nodig heeft voor haar werking, behalve indien die voor medische toepassingen wordt gebruikt.
1 januari 2025
(1)
Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen.
Punt 1 is van toepassing op niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast, en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
BIJLAGE V
Productierechten voor het in de handel brengen van fluorkoolwaterstoffen
De in artikel 14, lid 3, bedoelde productierechten voor fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalenten, voor elke producent worden als volgt berekend:
a)
voor de periode 1 januari 2025 tot 31 december 2028, 60 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
```

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
b)
voor de periode 1 januari 2029 tot 31 december 2033, 30 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
c)
voor de periode 1 januari 2034 tot 31 december 2035, 20 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
d)
voor de periode 1 januari 2036 en daarna, 15 % van het jaargemiddelde van zijn productie in de periode 2011-2013.
BIJLAGE VI
Methode voor de berekening van het in artikel 3, lid 1, bedoelde GWP van een mengsel
Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn.
Σ (stof X % × GWP) + (stof Y % × GWP) + … (stof N % × GWP), waarbij % de gewichtsbijdrage is met een tolerantie in gewicht van +/- 1 %.
Bijvoorbeeld: toepassing van de formule op een gasmengsel bestaande uit 60 % dimethylether, 10 % HKF-152a en 30 % isobutaan:
Σ (60 % × 1) + (10 % × 124) + (30 % × 0)
Totaal GWP = 13,0
Het GWP van de volgende niet-gefluoreerde stoffen wordt gebruikt om het GWP van mengsels te berekenen. Voor andere stoffen die niet in deze bijlage zijn opgenomen, is de standaardwaarde 0 van toepassing. Alleen emissieve componenten die in grote lijnen dezelfde functie vervullen, zijn relevant voor de berekening van het GWP.
Stof
GWP 100 (1)
Triviale naam
Industriële benaming
Molecuulformule
methaan
```

### eu-f-gas-regulation-2024-573 p-f763ed612c1144db7bea341e (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
“nieuw geproduceerde stof”: een stof die niet eerder is gebruikt;
20)
“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;
21)
“mobiel”: is gewoonlijk in beweging tijdens de werking;
22)
“ééncomponentschuim”: een schuimsamenstelling in één spuitbus in een vloeibare toestand die niet gereageerd heeft of gedeeltelijk gereageerd heeft, en die uitzet en verhardt wanneer zij de spuitbus verlaat;
23)
“koelwagen”: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
24)
“koelaanhangwagen”: een voertuig dat bestemd en gebouwd is om door een wegvoertuig of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
25)
“licht koelvoertuig”: een motorvoertuig met een gewicht van niet meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
26)
“lekkagedetectiesysteem”: een gekalibreerd mechanisch, elektrisch of elektronisch toestel om lekkage van gefluoreerde broeikasgassen op te sporen dat, bij detectie, de exploitant waarschuwt;
27)
“onderneming”: elke natuurlijke persoon of rechtspersoon die een in deze verordening bedoelde activiteit uitoefent;
28)
“grondstof”: elk in bijlage I of II vermeld gefluoreerd broeikasgas die van chemische samenstelling verandert tĳdens een proces waarbĳ de oorspronkelijke samenstelling ervan volledig wordt omgezet, en waarvan de emissies onbeduidend zijn;
29)
```

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
a)
gedurende de eerste twee jaar na de in lid 9, punten a) en b), bedoelde relevante datums werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken;
b)
gedurende de eerste twee jaar na de relevante datums zoals bedoeld in lid 9, punten c) en d), werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één;
c)
na de in punt a) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken, of
d)
na de in punt b) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één.
12.
In afwijking van lid 11 is het in bedrijf stellen van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van 1 000 of meer toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, geen biedingen zijn ontvangen voor elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 .
13.
Lid 9 geldt niet voor elektrische schakelinrichtingen waarvoor in uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan de desbetreffende eisen inzake ecologisch ontwerp voldoet en dat die CO2-equivalente emissies aan de GWP-grenswaarden van lid 9 voldoen.
14.
Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst.
15.
Lid 9 is niet van toepassing wanneer de toestellen voor de uitbreiding van bestaande elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan de gefluoreerde broeikasgassen die in de bestaande elektrische schakelinrichtingen worden gebruikt, niet verenigbaar zijn met de bestaande elektrische schakelinrichtingen en het gebruik van die toestellen zou vereisen dat de bestaande elektrische schakelinrichtingen volledig worden vervangen.
16.
Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
17.
Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis.
```

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

### eu-f-gas-regulation-2024-573 p-7fe7a9b03eb815628f1e1989 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Artikel 14
Productie van fluorkoolwaterstoffen
1.
Voor de toepassing van dit artikel, artikel 15 en bijlage V wordt onder productie van fluorkoolwaterstoffen verstaan de hoeveelheid geproduceerde fluorkoolwaterstoffen, verminderd met de hoeveelheid die is vernietigd met behulp van een door de partijen bij het protocol goedgekeurde technologie, en verminderd met de hoeveelheid die volledig als grondstof voor de vervaardiging van andere chemische stoffen is gebruikt, maar met inbegrip van de als bijproduct geproduceerde fluorkoolwaterstoffen, tenzij die niet worden afgevangen of tenzij dat bijproduct als onderdeel van of na het productieproces door de producent wordt vernietigd of ter vernietiging aan een andere onderneming wordt overgedragen. De hoeveelheid geregenereerde fluorkoolwaterstoffen wordt bij de berekening van de productie van fluorkoolwaterstoffen niet in aanmerking genomen.
2.
Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel.
3.
Vóór 1 januari 2025 wijst de Commissie, door middel van uitvoeringshandelingen, productierechten toe op basis van bijlage V bij deze verordening aan producenten die in 2022 fluorkoolwaterstoffen hebben geproduceerd, en baseert zich daarbij op de uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 gerapporteerde gegevens. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, van deze verordening bedoelde onderzoeksprocedure.
4.
De Commissie kan, door middel van uitvoeringshandelingen, op verzoek van de bevoegde autoriteit van een lidstaat de in lid 3 bedoelde uitvoeringshandelingen wijzigen teneinde aan de in lid 3 bedoelde producenten of aan andere in de Unie gevestigde ondernemingen extra productierechten toe te kennen, tenzij de productielimieten die uit hoofde van het protocol op de lidstaat van toepassing zijn, worden overschreden. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend. De fluorkoolwaterstoffen die in die periode worden geproduceerd, tellen mee in het kader van de toekenning van de productierechten zodra die zijn verleend overeenkomstig de in lid 3 bedoelde uitvoeringshandeling.
6.
Drie jaar na de vaststelling van de in lid 3 bedoelde uitvoeringshandelingen, en vervolgens om de drie jaar, evalueert de Commissie die uitvoeringshandelingen en wijzigt zij die zo nodig, rekening houdend met de wijzigingen van de productierechten op grond van artikel 15 tijdens de voorafgaande periode van drie jaar. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

