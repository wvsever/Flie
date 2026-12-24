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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 }
]
```

## lk-83889b1a-6610-4bd7-8272-b6e37465eeba

- inputSha256: `f3f3a27fbb3108a2c1fd72010691ee272acd5dbd45c0a143095bc4ff11724a6d`
- dependencyDigests: `{"lk-73626a06-3f24-4d56-9b2d-64072cb64384": "33cb1c93769b3d99a97b86c8250175b6ab3c7c053ee916dba7fd0305ae18517a"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-14e01bf6b56e7d02f3cf6193 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c5086fa5552281050bb9fa48 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9d6bac7e968f55fcce40a0da (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-819b763c1ff82934c55f0c70 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ce6793b8698d91cad06208b5 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-391f553c98ca2eb8f841d157 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c761ede7bd4616f2e73087bc (context), flemish-enforcement-framework-decree-2023-codex/p-0da898db09cdc81e9979bea8 (context), flemish-enforcement-framework-decree-2023-codex/p-651b21429096b56b45b8d572 (cited), flemish-enforcement-framework-decree-2023-codex/p-b7a13fbea9f4d273a499f72c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83889b1a-6610-4bd7-8272-b6e37465eeba","kind":"deadline","title":"Omgevingshandhavingsbesluit art. 14 § 6: the appellant and the restoration authority that took the administrative restoration decision are informed by secured dispatch, within ten days after the date of the decision, of the minister's decisions under art. 14 § 5, first, second and fourth paragraphs (decision on the appeal, decision on forfeited penalty payments, extension of the decision term)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c5086fa5552281050bb9fa48","versionStart":"2026-04-01","quote":"De beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, worden binnen tien dagen na de datum van de beslissing, vermeld in paragraaf 5, eerste, tweede en vierde lid, met een beveiligde zending op de hoogte gebracht van die beslissing."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"§5. Binnen een vervaltermijn van negentig dagen na het instellen van het beroep conform paragraaf 1, tweede lid, neemt de Vlaamse minister, bevoegd voor omgeving, een beslissing over het beroep en in voorkomend geval een nieuwe bestuurlijke herstelbeslissing."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"De Vlaamse minister, bevoegd voor omgeving, kan ook een beslissing nemen over de dwangsommen die eventueel op grond van de bestreden beslissing al verbeurd zijn."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"De Vlaamse minister, bevoegd voor omgeving, kan de beslissingstermijn, vermeld in het eerste lid, eenmalig verlengen met zestig dagen, op voorwaarde dat de beroepsindiener van die termijnverlenging op de hoogte wordt gebracht met een kennisgeving die verzonden wordt binnen de initiële termijn van negentig dagen."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-391f553c98ca2eb8f841d157","versionStart":"2026-04-01","quote":"ART 14. (vanaf 2026-04-01)"},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-651b21429096b56b45b8d572","versionId":"1483394","versionStart":"2023-09-08","quote":"worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren."}],"actor":{"text":"Not named: the text uses the passive voice ('worden ... op de hoogte gebracht'); who sends the notification stays UNKNOWN. Recipients: the appellant and the restoration authority that took the administrative restoration decision.","evidenceIds":["e1"]},"action":{"text":"The appellant and the restoration authority are informed of the decision by secured dispatch.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to the decisions referred to in art. 14, § 5, first, second and fourth paragraphs: the decision on the appeal (and any new administrative restoration decision), the decision on penalty payments already forfeited, and the one-off sixty-day extension of the decision term.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Within ten days after the date of the decision.","evidenceIds":["e1"]},{"text":"The decree applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e5"]}],"quantities":[{"text":"Ten days.","evidenceIds":["e1"]}],"limitations":["Successor of lk-c4234dd9-f4ea-4016-b0cd-da46ead3c490 (split in LR5 improvement 2026-12-17): covers only the ten-day notification of art. 14, § 6. Decision term, extension, suspension and lapse: lk-73626a06-3f24-4d56-9b2d-64072cb64384.","The decree does not state the consequence of a notification sent after ten days; it stays UNKNOWN. For the extension (§ 5, fourth paragraph) the condition that the appellant is notified by a notice sent within the initial ninety days applies in addition, and a late extension notice makes the restoration decision lapse (see the decision-term record); how the ten-day rule relates to that condition is not stated. The notice of lapse (§ 5, sixth paragraph) is in writing and is not within § 6.","For a construction company that appeals a restoration decision, this is the notice of the minister's decision; later remedies (Kaderdecreet art. 102/2, appeal to the Handhavingscollege) are in lk-9f9d1348-0fc6-42ad-85f4-7b93dc691fd6 and are not stated here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Art. 14 and art. 25 are archived in one version each, from 1 April 2026. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-c4234dd9-f4ea-4016-b0cd-da46ead3c490: blind Opus final reviews run-lr5-opus-w24-g3-fa and -fb found the § 6 ten-day notification (different trigger and unnamed actor) joined to the § 5 decision term.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4234dd9-f4ea-4016-b0cd-da46ead3c490","evidenceIds":["e1"],"note":"Atomic successor: art. 14, § 6 ten-day notification of the decision."},{"type":"DEPENDS_ON","target":"lk-73626a06-3f24-4d56-9b2d-64072cb64384","evidenceIds":["e1","e2"],"note":"Notifies 'de beslissing, vermeld in paragraaf 5', stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e6","e7","e8","e9"],"note":"Start of the version printed in the Codex Vlaanderen text; the decree applies from this date (art. 25, 3°). Transition: under Kaderdecreet Vlaamse Handhaving art. 105, § 2, procedures for administrative restoration measures that were formally started before that decree became applicable to the regulation concerned are completed under the procedural rules then in force, by the authorities then competent (see lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505

- inputSha256: `02f69d6790229afb313e668bd325ab606bb785517a6c8917235268a8f5f4bd4a`
- dependencyDigests: `{"lk-0ae81321-b37c-442a-847c-1e8a8ac54858": "3aa7911a29e44434da0c6c9d1afacc823353a087dd06dda76faf5888a08a451e"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-548a34ad5d3120a2ee3a649a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-cbfc212d3baa59eb8e754aae (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1698f167eae7aac6f3de50cc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-36cb6dd20526b411b2997663 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-dcd7dad47800ba41b337a4bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (context), flemish-vlarema-amendment-decree-2026-06-05/p-79e9030d6358a574e5425159 (context), flemish-vlarema-amendment-decree-2026-06-05/p-6c962169505f2cd2d3e43e78 (cited), flemish-vlarema-amendment-decree-2026-06-05/p-8d5063b5080b0cabee414c8e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505","kind":"definition","title":"Omgevingshandhavingsbesluit art. 6 § 3: the leading official of a Flemish entity listed in art. 6 § 2 may, taking account of the entity's tasks, appoint categories of supervisors among its staff whose supervision and investigation remit is limited to one or more competence packages (Spatial Planning Code; environmental-management regulations; environmental-hygiene regulations; environmental noise rules) or who do not have the status of judicial police agent","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cbfc212d3baa59eb8e754aae","versionStart":"2026-04-01","quote":"§3. Onder de personeelsleden, vermeld in §2, kan de leidend ambtenaar van hun entiteit, rekening houdend met de taken van de entiteit, categorieën van toezichthouders aanstellen waarvan de toezichts- en opsporingsopdracht op de volgende wijze wordt beperkt:"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cbfc212d3baa59eb8e754aae","versionStart":"2026-04-01","quote":"1° ze kan worden beperkt tot een of meer van de volgende bevoegdheidspakketten:\na) de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;\nb) de handhaving van de milieubeheerregelgeving;\nc) de handhaving van de milieuhygiëneregelgeving;\nd) de handhaving van milieuvoorschriften voor geluid;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cbfc212d3baa59eb8e754aae","versionStart":"2026-04-01","quote":"2° ze kan worden beperkt tot toezichthouders zonder hoedanigheid van agent van gerechtelijke politie."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-36cb6dd20526b411b2997663","versionStart":"2026-04-01","quote":"§1. In dit artikel wordt verstaan onder milieubeheerregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 2°, 3°, 4°, 5°/1, 7°, 9°, 11°, 12°, 14°, 15°, 16°, 17°bis, 19°, 21°, 22°, van het decreet van 5 april 1995, artikel 12 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en de regelgeving, vermeld in artikel 3, 1°, 2°, 5°, 8°, 13°, 22° en 24°, van dit besluit."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"8° milieuhygiëneregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 1°, 5°, 5°/1, 6°, 8°, 9°, 10°, 12°, 13°bis, 17°, 17°bis, 18°, 19°, 19°bis, 19°ter, 21°, 23°, van het decreet van 5 april 1995, en de regelgeving, vermeld in artikel 3, 3°, 4°, 6°, 7°, 9° tot en met 12°, 14° t/m 21°, 23°, 25° tot en met 34°, en in artikel 4, van dit besluit;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"ART 2. (vanaf 2026-07-23)"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-85cf009726543395cffa4a18","versionStart":"2026-04-01","quote":"ART 6. (vanaf 2026-04-01)"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e11","sourceId":"flemish-vlarema-amendment-decree-2026-06-05","passageId":"p-6c962169505f2cd2d3e43e78","versionStart":"2026-07-23","quote":"In artikel 2, 8° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt de zinsnede “tot en met 32°,” vervangen door de zinsnede “tot en met 34°,”."}],"actor":{"text":"The leading official (leidend ambtenaar) of an entity listed in art. 6, § 2.","evidenceIds":["e1"]},"action":{"text":"May appoint, among the staff of art. 6, § 2 and taking account of the entity's tasks, categories of supervisors whose supervision and investigation remit is limited to one or more competence packages, or limited to supervisors without the status of judicial police agent.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The competence packages are: (a) enforcement of the Flemish Spatial Planning Code of 15 May 2009; (b) enforcement of environmental-management regulations (milieubeheerregelgeving, defined in art. 6, § 1 by listed points of DABM art. 16.1.1, § 1, first paragraph, Materials Decree art. 12 and listed points of art. 3 of the decree); (c) enforcement of environmental-hygiene regulations (milieuhygiëneregelgeving, defined in art. 2, 8°); (d) enforcement of environmental rules on noise.","evidenceIds":["e2","e4","e5"]}],"timing":[{"text":"Applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e6"]}],"limitations":["Successor of lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5 (split in LR5 improvement 2026-12-17): covers only the remit limitation of art. 6, § 3.. The definition and the list of entities are in lk-0ae81321-b37c-442a-847c-1e8a8ac54858; the class 1 exclusion for local supervisors is in lk-0bf62619-6a50-4cd2-a657-d6a434436a42.","Which categories an entity has actually appointed, and with which limited remit, follows from appointment decisions that are not archived; a company cannot infer from this record that a given inspector lacks competence. Kaderdecreet art. 8, § 3 separately allows the Flemish Government to limit the remit of categories of supervisors or withhold the status of judicial police agent; that power is not restated here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5 after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound; quotations re-checked against the archived decree.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 6, § 3 limitation of remits by the leading official."},{"type":"DEPENDS_ON","target":"lk-0ae81321-b37c-442a-847c-1e8a8ac54858","evidenceIds":["e1"],"note":"Applies to the staff of art. 6, § 2 (\"Onder de personeelsleden, vermeld in §2\"), stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e7","e8","e9","e10","e11"],"note":"Start of the quoted wording of art. 2, 8° (definition of environmental-hygiene regulations). The power of art. 6, § 3, with its four packages has applied since 1 April 2026 (art. 25, 3°). The decree of 5 June 2026 (art. 25) only extended a cross-reference in art. 2, 8°, from 'tot en met 32°' to 'tot en met 34°' with effect from 23 July 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7

- inputSha256: `436b33e72b58cc4e761a4e064a3ffecb8d447eae918f744dda8d2e25d29e3195`
- dependencyDigests: `{"lk-18a27428-1674-4472-a493-4a54789a7b6d": "d5d00c4b8348ce44fedd87064f50e70b1e01b2c9189223c75d17ec4a3c867ab3"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-9d98b1883b38203f0524dcd2 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-819b763c1ff82934c55f0c70 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-14e01bf6b56e7d02f3cf6193 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-11ce53f04c9226d4540ca20d (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c761ede7bd4616f2e73087bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-dcd7dad47800ba41b337a4bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ce6793b8698d91cad06208b5 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-391f553c98ca2eb8f841d157 (cited), flemish-vlarema-amendment-decree-2026-06-05/p-79e9030d6358a574e5425159 (context), flemish-vlarema-amendment-decree-2026-06-05/p-6c962169505f2cd2d3e43e78 (cited), flemish-vlarema-amendment-decree-2026-06-05/p-8d5063b5080b0cabee414c8e (context), flemish-enforcement-framework-decree-2023-codex/p-0da898db09cdc81e9979bea8 (context), flemish-enforcement-framework-decree-2023-codex/p-651b21429096b56b45b8d572 (cited), flemish-enforcement-framework-decree-2023-codex/p-b7a13fbea9f4d273a499f72c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7","kind":"deadline","title":"Omgevingshandhavingsbesluit art. 14 § 4: for an admissible appeal against an administrative restoration decision, the department (Department of Environment) gives an advice on the appeal within forty-five days from the date of the notice of admissibility, and the advice is immediately sent to the Flemish minister for environment; where the restoration file could not be consulted in the measures register for technical reasons, the term starts only the day after the department has received the full file from the restoration authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-819b763c1ff82934c55f0c70","versionStart":"2026-04-01","quote":"§4. Bij een ontvankelijk beroep als vermeld in paragraaf 2, 2°, geeft het departement binnen vijfenveertig dagen vanaf de datum van de kennisgeving van de ontvankelijkheid, vermeld in paragraaf 2, 2°, een advies over het beroep, dat onmiddellijk aan de Vlaamse minister, bevoegd voor omgeving, bezorgd wordt."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-819b763c1ff82934c55f0c70","versionStart":"2026-04-01","quote":"In het geval, vermeld in paragraaf 3, tweede lid, begint de termijn, vermeld in het eerste lid, pas te lopen de dag nadat het departement het integrale dossier van de herstelinstantie heeft ontvangen."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9d98b1883b38203f0524dcd2","versionStart":"2026-04-01","quote":"In geval van technische onmogelijkheid wordt de herstelinstantie die de herstelbeslissing heeft genomen, verzocht het hersteldossier integraal over te maken aan het departement binnen de termijn die het departement bepaalt."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9d98b1883b38203f0524dcd2","versionStart":"2026-04-01","quote":"§3. De Vlaamse minister, bevoegd voor omgeving, en het departement nemen kennis van het hersteldossier via het maatregelenregister."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-11ce53f04c9226d4540ca20d","versionStart":"2026-04-01","quote":"2° als het beroep ontvankelijk wordt bevonden, brengt het departement de beroepsindiener, de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen daarvan gelijktijdig met een beveiligde zending op de hoogte binnen veertien dagen nadat het beroep is ontvangen."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"2° departement: het departement Omgeving;"},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"ART 2. (vanaf 2026-07-23)"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-391f553c98ca2eb8f841d157","versionStart":"2026-04-01","quote":"ART 14. (vanaf 2026-04-01)"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e12","sourceId":"flemish-vlarema-amendment-decree-2026-06-05","passageId":"p-6c962169505f2cd2d3e43e78","versionStart":"2026-07-23","quote":"In artikel 2, 8° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt de zinsnede “tot en met 32°,” vervangen door de zinsnede “tot en met 34°,”."},{"id":"e13","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-651b21429096b56b45b8d572","versionId":"1483394","versionStart":"2023-09-08","quote":"worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren."}],"actor":{"text":"The department (departement Omgeving, art. 2, 2°).","evidenceIds":["e1","e6"]},"action":{"text":"Gives an advice on an admissible appeal; the advice is immediately sent to the Flemish minister for environment.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to an appeal found admissible and notified as such under art. 14, § 2, 2°.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Where the minister and the department cannot take note of the restoration file through the measures register because of technical impossibility, the restoration authority is asked to transfer the full file to the department within a term the department sets (art. 14, § 3, second paragraph); the forty-five days then start only on the day after the department has received the full file.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Within forty-five days from the date of the notice of admissibility under art. 14, § 2, 2°; in the case of art. 14, § 3, second paragraph, from the day after the department receives the full file.","evidenceIds":["e1","e2"]},{"text":"The decree applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e7"]}],"quantities":[{"text":"Forty-five days.","evidenceIds":["e1"]}],"limitations":["Successor of lk-9090318c-e648-4634-a430-6ebf86735c4c (split in LR5 improvement 2026-12-17): covers only the departmental advice term of art. 14, § 4. Admissibility notice: lk-18a27428-1674-4472-a493-4a54789a7b6d; ministerial decision term, suspension, extension and lapse: lk-73626a06-3f24-4d56-9b2d-64072cb64384.","The decree does not say whether the advice binds the minister or what happens if the advice is late; both stay UNKNOWN. The minister's ninety-day decision term runs from the lodging of the appeal (art. 14, § 5) and § 5 provides a suspension only for the Flemish Restoration Council advice, not for this departmental advice; how the two terms fit together when the file is transferred late under § 3 is not stated.","For a construction company that appeals a restoration decision, this is an internal step of the appeal procedure; it imposes nothing on the appellant.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Art. 14 and art. 25 are archived in one version each, from 1 April 2026. The authentic Gazette text, corrections and amendments after the archive date were not verified. The definition of 'departement' (art. 2, 2°) is quoted from the version of art. 2 archived from 23 July 2026; the wording of art. 2 in force from 1 April 2026 to 22 July 2026 is not archived and was not read.","LR5 improvement 2026-12-17: created as an atomic successor of lk-9090318c-e648-4634-a430-6ebf86735c4c: blind Opus final reviews run-lr5-opus-w24-g3-fa and -fb found the art. 14, § 4 advice term joined to the § 2 admissibility notice (different trigger and consequence); the postponed start under § 4, second paragraph, is now stated with § 3.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9090318c-e648-4634-a430-6ebf86735c4c","evidenceIds":["e1"],"note":"Atomic successor: art. 14, § 4 departmental advice term."},{"type":"DEPENDS_ON","target":"lk-18a27428-1674-4472-a493-4a54789a7b6d","evidenceIds":["e1"],"note":"The term runs from 'de kennisgeving van de ontvankelijkheid, vermeld in paragraaf 2, 2°', stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e8","e9","e10","e11","e12","e13"],"note":"Art. 14 of the decree of 23 May 2025 has applied since 1 April 2026 (art. 25, 3°). Art. 2, 2° (department), is quoted from the version of 23 July 2026; the amending decree of 5 June 2026 (art. 25) changed only point 8° of art. 2. Transition: under Kaderdecreet Vlaamse Handhaving art. 105, § 2, procedures for administrative restoration measures that were formally started before that decree became applicable to the regulation concerned are completed under the procedural rules then in force, by the authorities then competent (see lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad

- inputSha256: `9f7c03bb5443d11f74be574e668ae7af4190106ad3011145224a98e159c638f7`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-988dc4c72408495f3856d134 (context), flemish-permit-decree-2014/p-e94f33cee78e11eff55837ee (cited), flemish-permit-decree-2014/p-09737c60d8985ff9d9cdce5a (context), flemish-permit-decree-2014/p-b61ad2b39abea164f53e6f87 (context), flemish-permit-decree-2014/p-07e8b00b06f43ccf494c63df (cited), flemish-permit-decree-2014/p-5d23a5c972c481915d0e78b4 (context), flemish-permit-decree-2014/p-508718e4e83049cacb0e6dc4 (context), flemish-permit-decree-2014/p-7ad986d151cb9ef15f2fa0c9 (cited), flemish-permit-decree-2014/p-dca1b2815edacbcc05be24f1 (cited), flemish-permit-decree-2014/p-5b6d21006e8b72d958472fe6 (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (context), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context), flemish-permit-decree-2014/p-38d8c4cb6ea122069933fd04 (cited), flemish-permit-decree-2014/p-5b0992b1444f9bee9e2e1b59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad","kind":"prohibition","title":"Environmental Permit Decree art. 55 (version from 23 February 2017): an organised administrative appeal suspends the execution of the contested decision until the day after service of the decision in last administrative instance; it does not suspend a permit for continued operation of a classified installation or activity applied for at least twelve months before the end date of the permit, a permit for operation after a trial period (art. 69), or a permit for an operation that became permit-bound through a change of the classification list","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-e94f33cee78e11eff55837ee","versionId":"1254580","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de betekening van de beslissing in laatste administratieve aanleg."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-e94f33cee78e11eff55837ee","versionId":"1254580","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid werkt het beroep niet schorsend ten aanzien van:\n1° de vergunning voor de verdere exploitatie van een ingedeelde inrichting of activiteit waarvoor ten minste twaalf maanden voor de einddatum van de omgevingsvergunning een vergunningsaanvraag is ingediend;\n2° de vergunning voor de exploitatie na een proefperiode als vermeld in artikel 69;\n3° de vergunning voor de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-07e8b00b06f43ccf494c63df","versionId":"1254595","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"§ 1. De bevoegde overheid kan voor de exploitatie van een ingedeelde inrichting of activiteit van een project waarvoor geen vergunningsplichtige stedenbouwkundige handeling is vereist, een omgevingsvergunning op proef verlenen voor minimaal zes maanden en ten hoogste twee jaar om na te gaan of de exploitatie na de proefperiode verder aanvaardbaar is voor de mens en het milieu."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-7ad986d151cb9ef15f2fa0c9","versionId":"1280611","versionStart":"2017-02-23","quote":"Een aanvraag van een milieuvergunning of een erkenning, een mededeling van een kleine verandering, een melding van een derdeklasse-inrichting, een overname of een verzoek tot verlenging overeenkomstig artikel 45ter, § 3, van het decreet van 28 juni 1985 betreffende de milieuvergunning, ingediend met toepassing van het decreet van 28 juni 1985 betreffende de milieuvergunning voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-dca1b2815edacbcc05be24f1","versionId":"1280621","versionStart":"2017-02-23","quote":"Een aanvraag voor een stedenbouwkundige vergunning of een verkavelingsvergunning, gedaan met toepassing van titel IV, hoofdstuk 7, van de VCRO, die is ingediend voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"Procedures in beroepen tegen uitdrukkelijke of stilzwijgende beslissingen worden behandeld op grond van de procedureregels die van toepassing waren in eerste administratieve aanleg."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-38d8c4cb6ea122069933fd04","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 4. Aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 1 juni 2017 tot en met 31 december 2017, worden van rechtswege behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat:\n1° het college van burgemeester en schepenen de bevoegde overheid is;\n2° het college van burgemeester en schepenen besloten heeft toepassing te maken van de mogelijkheid, vermeld in paragraaf 2, eerste lid, tot 1 juni 2017;\n3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gezamenlijk akte hebben genomen van de beslissing, vermeld in punt 2°."}],"actor":{"text":"Permit holder (or anyone relying on the contested decision) whose permit decision is contested by an organised administrative appeal.","evidenceIds":["e1"]},"action":{"text":"The contested decision cannot be executed while the appeal suspends it: the appeal suspends its execution until the day after the date of service of the decision in last administrative instance. Framing this as a prohibition addressed to the holder is a consequence of the suspensive effect, not the text's own wording.","evidenceIds":["e1"]},"conditions":[{"text":"The trial-period case refers to art. 69: a trial permit for the operation of a classified installation or activity of a project needing no permit-bound urban-development act, for at least six months and at most two years.","evidenceIds":["e3"]}],"exceptions":[{"text":"The appeal does not suspend a permit for continued operation applied for at least twelve months before the permit's end date, a permit for operation after a trial period, or a permit for an operation that became permit-bound through a change of the classification list.","evidenceIds":["e2"]}],"timing":[{"text":"Suspension lasts until the day after the date of service (betekening) of the decision in last administrative instance.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 55 is shown in its version from 23 February 2017 (Codex version 1254580). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 55 (Codex version 1513497) with start date 3000-01-01, the publisher's placeholder for a date still to be set; it shows only the reworded sentence that the administrative appeal ('Het administratieve beroep') suspends execution and does not show the three non-suspensive cases. Codex placeholder versions may show only an amended part (the future versions of arts. 46 and 66 are shown only as '...'), so whether the three derogations would remain under the future text was not established. The placeholder dates (start 3000-01-01, end 2999-12-31 of the present version) are not operative dates. The future text is not covered here.","The rule concerns only the execution of the decision contested by the appeal; it is not a general ban on other works. Who may appeal, the appeal period, effective filing and service (arts. 52 to 54 and the procedural rules) and any other legal constraint on starting works were not established here.","The appeal period and the persons who may appeal (arts. 52 to 54, among them the applicant, the concerned public and advisory bodies) were read as context but not cited; an annulment appeal to the Council for Permit Disputes is not covered by this article.","For Flie: a project may record that an appeal is pending, as company-entered information; Flie must not decide whether works may start.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the action now states the suspensive effect in the text's terms, the art. 69 trial permit is bound with evidence, the narrow scope is stated, and the future placeholder version's omission of the three derogations is named.","LR5 improvement 2026-12-23: after two Opus final reviews (claude-w25-rev-a and -b), the limitation on the future placeholder version no longer states that the three derogations are dropped; it states only what the placeholder shows.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen versions of arts. 55 and 69 of the Environmental Permit Decree. Under the transitional rules of the Environmental Permit Decree of 25 April 2014, older rules still applied to some files: applications filed before 23 February 2017 are handled under the rules valid when they were filed (arts. 387 and 393), and where the municipal executive (college van burgemeester en schepenen) was the competent authority, had chosen the older procedure rules and the ministers had acknowledged that choice, applications and notifications filed up to 31 December 2017 at the latest could still be handled under the procedure rules valid on 22 February 2017 (art. 397, §§ 2 and 4). Appeals in those municipal files follow the procedure rules that applied in first instance (art. 397, § 2, last subparagraph)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date is fixed. The archive shows that the quoted versions of arts. 55 and 69 end on a date that the Flemish Government still has to set (publisher's placeholder 31 December 2999), and it already holds future versions of both articles without a start date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-080d82a9-833a-4715-8a10-2d88d13eda66

- inputSha256: `645ca93c4906bac20fb9ae57643eade483beba19ed792a90ead40fde1d64e62c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-83c67ba6d43ea239a9150349 (context), flemish-permit-government-decree-2015/p-2ea842eab46bdcc3baf1bc11 (cited), flemish-permit-government-decree-2015/p-3b8bd9b46aa3b76dba20ca20 (context), flemish-permit-government-decree-2015/p-b9a945997945e87050914a05 (context), flemish-permit-government-decree-2015/p-be8f8f533b4e45a3610d7337 (cited), flemish-permit-government-decree-2015/p-7ebf1380a80dfd92b7d97ffd (context), flemish-permit-decree-2014/p-508718e4e83049cacb0e6dc4 (context), flemish-permit-decree-2014/p-7ad986d151cb9ef15f2fa0c9 (cited), flemish-permit-decree-2014/p-dca1b2815edacbcc05be24f1 (cited), flemish-permit-decree-2014/p-5b6d21006e8b72d958472fe6 (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (context), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context), flemish-permit-decree-2014/p-38d8c4cb6ea122069933fd04 (cited), flemish-permit-decree-2014/p-5b0992b1444f9bee9e2e1b59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-080d82a9-833a-4715-8a10-2d88d13eda66","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 84, second paragraph (version from 23 February 2017): if the competent authority finds during the simplified permit procedure that the ordinary procedure applies, it stops the procedure; no administrative appeal is possible against the stop, the applicant is informed and must file an application under the ordinary procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2ea842eab46bdcc3baf1bc11","versionId":"1283700","versionStart":"2017-02-23","quote":"Als de bevoegde overheid tijdens de vereenvoudigde vergunningsprocedure vaststelt dat de gewone vergunningsprocedure van toepassing is, wordt de procedure stopgezet. Tegen de stopzetting van de procedure is geen administratief beroep mogelijk. De vergunningsaanvrager wordt van de stopzetting op de hoogte gebracht en is er toe gehouden een vergunningsaanvraag in te dienen conform de gewone vergunningsprocedure."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-be8f8f533b4e45a3610d7337","versionId":"1284577","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :"},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-7ad986d151cb9ef15f2fa0c9","versionId":"1280611","versionStart":"2017-02-23","quote":"Een aanvraag van een milieuvergunning of een erkenning, een mededeling van een kleine verandering, een melding van een derdeklasse-inrichting, een overname of een verzoek tot verlenging overeenkomstig artikel 45ter, § 3, van het decreet van 28 juni 1985 betreffende de milieuvergunning, ingediend met toepassing van het decreet van 28 juni 1985 betreffende de milieuvergunning voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-dca1b2815edacbcc05be24f1","versionId":"1280621","versionStart":"2017-02-23","quote":"Een aanvraag voor een stedenbouwkundige vergunning of een verkavelingsvergunning, gedaan met toepassing van titel IV, hoofdstuk 7, van de VCRO, die is ingediend voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-38d8c4cb6ea122069933fd04","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 4. Aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 1 juni 2017 tot en met 31 december 2017, worden van rechtswege behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat:\n1° het college van burgemeester en schepenen de bevoegde overheid is;\n2° het college van burgemeester en schepenen besloten heeft toepassing te maken van de mogelijkheid, vermeld in paragraaf 2, eerste lid, tot 1 juni 2017;\n3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gezamenlijk akte hebben genomen van de beslissing, vermeld in punt 2°."}],"actor":{"text":"Competent authority handling an application in the simplified permit procedure; the permit applicant.","evidenceIds":["e1"]},"action":{"text":"The authority stops the simplified procedure when the ordinary procedure applies and informs the applicant, who must file a new application under the ordinary procedure.","evidenceIds":["e1"]},"conditions":[{"text":"Applies when the authority finds, during the simplified procedure, that the ordinary permit procedure applies.","evidenceIds":["e1"]}],"exceptions":[{"text":"No administrative appeal is possible against the stop of the procedure.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 84 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 46 of the decree of 25 April 2014 and the time limits of the simplified procedure were not read; possible judicial remedies against the stop were not examined.","The first paragraph of art. 84 (the minimum content of a decision on the application taken under art. 46 of the decree of 25 April 2014) is a separate rule and is not stated in this record.","LR5 improvement 2026-12-23: the timing entry and its evidence on art. 84, first paragraph (minimum content of a decision), were removed because that is a separate rule and not a time element of the stop of the simplified procedure (findings of reviews claude-w25-rev-a and claude-w25-rev-b).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of art. 84 of the Flemish Government decree of 27 November 2015; its art. 798 puts that decree in force on 23 February 2017, and art. 84 is not among the listed exceptions. Under the transitional rules of the Environmental Permit Decree of 25 April 2014, older rules still applied to some files: applications filed before 23 February 2017 are handled under the rules valid when they were filed (arts. 387 and 393), and where the municipal executive (college van burgemeester en schepenen) was the competent authority, had chosen the older procedure rules and the ministers had acknowledged that choice, applications and notifications filed up to 31 December 2017 at the latest could still be handled under the procedure rules valid on 22 February 2017 (art. 397, §§ 2 and 4)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684

- inputSha256: `40742c4d28f54e3c010b14a7ef430f27b182920d1c32bd7d2c91fa66b8d8ebc0`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-6f225306456045a321d9def3 (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (cited), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (context), flemish-permit-government-decree-2015/p-b9a945997945e87050914a05 (context), flemish-permit-government-decree-2015/p-be8f8f533b4e45a3610d7337 (cited), flemish-permit-government-decree-2015/p-7ebf1380a80dfd92b7d97ffd (context), flemish-permit-decree-2014/p-508718e4e83049cacb0e6dc4 (context), flemish-permit-decree-2014/p-7ad986d151cb9ef15f2fa0c9 (cited), flemish-permit-decree-2014/p-dca1b2815edacbcc05be24f1 (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (context), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context), flemish-permit-decree-2014/p-38d8c4cb6ea122069933fd04 (cited), flemish-permit-decree-2014/p-5b0992b1444f9bee9e2e1b59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684","kind":"definition","title":"Flemish Environmental Permit Government Decree 2015, art. 12 (version from 23 February 2017): a change to the permitted operation of a classified installation or activity counts as a limited change (beperkte verandering) when it brings no significant additional risk for people or the environment and does not significantly increase nuisance; a change adding a new class 1 or 2 classification rubric, a change by addition under DABM art. 5.1.1, 12°, c), an extension of permitted installations by more than 50% and certain changes to IPPC (GPBV) installations are always deemed significant","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;\n2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :\n1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-be8f8f533b4e45a3610d7337","versionId":"1284577","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :"},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-7ad986d151cb9ef15f2fa0c9","versionId":"1280611","versionStart":"2017-02-23","quote":"Een aanvraag van een milieuvergunning of een erkenning, een mededeling van een kleine verandering, een melding van een derdeklasse-inrichting, een overname of een verzoek tot verlenging overeenkomstig artikel 45ter, § 3, van het decreet van 28 juni 1985 betreffende de milieuvergunning, ingediend met toepassing van het decreet van 28 juni 1985 betreffende de milieuvergunning voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3."},{"id":"e10","sourceId":"flemish-permit-decree-2014","passageId":"p-38d8c4cb6ea122069933fd04","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 4. Aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 1 juni 2017 tot en met 31 december 2017, worden van rechtswege behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat:\n1° het college van burgemeester en schepenen de bevoegde overheid is;\n2° het college van burgemeester en schepenen besloten heeft toepassing te maken van de mogelijkheid, vermeld in paragraaf 2, eerste lid, tot 1 juni 2017;\n3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gezamenlijk akte hebben genomen van de beslissing, vermeld in punt 2°."}],"actor":{"text":"Operator (exploitant) of a permitted classified installation or activity that changes its operation; the competent authority judging the change.","evidenceIds":["e1"]},"action":{"text":"Treats the change as a limited change when it brings no significant additional risk to people or the environment and does not significantly increase nuisance. Art. 11, 1°, a) refers to this definition; the procedure that follows from it is described in lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6, not here.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Always deemed significant (not a limited change): a change by modification and extension that adds a new classification rubric with a class 1 or class 2 installation or activity, and a change by addition as defined in DABM art. 5.1.1, 12°, c).","evidenceIds":["e2"]},{"text":"Always deemed significant: certain changes of IPPC (GPBV) installations, namely those with significant negative effects and those that on their own meet the threshold of a rubric marked X in the fourth column of the classification list.","evidenceIds":["e4"]}],"quantities":[{"text":"An extension of one or more permitted installations or activities by more than 50% is always deemed significant; the 50% is measured against the installation or activity permitted after a procedure with a public inquiry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 12 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The classification list (indelingslijst, annex 1 to VLAREM II) and DABM art. 5.1.1 were not checked; whether a given depot, workshop or site installation is classified, and in which class, was not verified.","Art. 17, §§ 3 and 4, of the decree of 25 April 2014, which art. 11 reserves (archived flemish-permit-decree-2014, version from 1 September 2019, passages p-20818f5d529b7a4d6e4fe6bc and p-d404a2c2e05d2279ac855364), make the simplified permit procedure inapplicable to projects whose application must include an environmental impact report, a safety report or an appropriate assessment under art. 36ter, § 3, of the decree of 21 October 1997 on nature conservation, and to projects for which a decision of the municipal council under art. 31 on the construction, change, relocation or removal of a municipal road is required. They limit the procedure, not the definition of a limited change.","LR5 improvement 2026-12-23: the consequence under art. 11, 1°, a) now states its two qualifiers from the art. 11 text: only for a project that concerns exclusively the operation of a classified installation or activity, and without prejudice to art. 17, §§ 3 and 4, of the decree of 25 April 2014 (finding of review claude-w25-rev-a).","LR5 improvement 2026-12-24: the action now keeps only the art. 12 test and refers to lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6 for the art. 11, 1°, a) procedure (finding f1 of the blind Opus final review claude-w25-rev-a); the limitation that art. 17, §§ 3 and 4, of the decree of 25 April 2014 were not read is replaced by their content from the archived text (finding f1 of claude-w25-rev-b, package lp-8e09609e22f7115d53809a94).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of art. 12 of the Flemish Government decree of 27 November 2015; its art. 798 puts that decree in force on 23 February 2017, and art. 12 is not among the listed exceptions. The definition stands in art. 12 alone. Art. 11, 1°, a), which only refers to it, is quoted in its archived version from 23 October 2020; the earlier wording of art. 11 is not archived. Under the transitional rules of the Environmental Permit Decree of 25 April 2014, older rules still applied to some files: applications filed before 23 February 2017 are handled under the rules valid when they were filed (art. 387), and where the municipal executive (college van burgemeester en schepenen) was the competent authority, had chosen the older procedure rules and the ministers had acknowledged that choice, applications and notifications filed up to 31 December 2017 at the latest could still be handled under the procedure rules valid on 22 February 2017 (art. 397, §§ 2 and 4)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-21afa945-f924-4a0e-a973-7eb90b86b4f2

- inputSha256: `023138aa55a5fc6cc2f171058972d54c1d9ced72e69c65fe2e93eb77dcc39fa5`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-387ffbe2e5bac6820dc98615 (context), flemish-permit-government-decree-2015/p-2c20d1af119d7e54a2d30c57 (cited), flemish-permit-government-decree-2015/p-1561599049d9d0fc5405ceaf (context), flemish-permit-government-decree-2015/p-e387591e5451cc6cfed60198 (cited), flemish-permit-government-decree-2015/p-3ca90a8678e074425480184e (context), vcro-codex/p-760ebb2c3759b0a98979d5ce (context), vcro-codex/p-76017944172658422393ecec (cited), vcro-codex/p-c803303b139b81db17c3a525 (cited), vcro-codex/p-746cd607c17cbc81827eb641 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21afa945-f924-4a0e-a973-7eb90b86b4f2","kind":"definition","title":"Flemish Spatial Planning Code (VCRO) art. 4.1.1, 11° (version from 20 July 2024), repeated in addenda B38 and B39 of the Omgevingsvergunningsbesluit notification forms (attached outbuildings and subordinate dwelling units, version from 3 November 2026): for the application of the VCRO title that contains art. 4.1.1, stability works (stabiliteitswerken) are works on the structural elements of a construction, such as replacing roof trusses or load-bearing roof beams (except local repairs) and wholly or partly rebuilding or replacing exterior walls or load-bearing interior walls, even when the existing bricks are reused; the forms ask whether the notification concerns such works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2c20d1af119d7e54a2d30c57","versionId":"1552757","versionStart":"2026-11-03","quote":"Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:\na) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,\nb) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2c20d1af119d7e54a2d30c57","versionId":"1552757","versionStart":"2026-11-03","quote":"Heeft de melding betrekking op stabiliteitswerken?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e387591e5451cc6cfed60198","versionId":"1552757","versionStart":"2026-11-03","quote":"Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:"},{"id":"e4","sourceId":"vcro-codex","passageId":"p-76017944172658422393ecec","versionId":"1510516","versionStart":"2024-07-20","quote":"Voor de toepassing van deze titel wordt verstaan onder :"},{"id":"e5","sourceId":"vcro-codex","passageId":"p-76017944172658422393ecec","versionId":"1510516","versionStart":"2024-07-20","quote":"11° stabiliteitswerken : werken die betrekking hebben op de constructieve elementen van een constructie, zoals :"},{"id":"e6","sourceId":"vcro-codex","passageId":"p-c803303b139b81db17c3a525","versionId":"1510516","versionStart":"2024-07-20","quote":"a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,\nb) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen;"},{"id":"e7","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"In hetzelfde besluit worden de volgende artikelen opgeheven:\n1° artikel 2 tot en met 4;"},{"id":"e8","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person notifying an attached outbuilding (B38) or a subordinate dwelling unit (B39), who answers the form question; the definition itself binds no actor.","evidenceIds":["e2","e3"]},"action":{"text":"States in the notification whether it concerns stability works, which the form describes in the words of VCRO art. 4.1.1, 11°.","evidenceIds":["e4","e5","e6","e1","e2"]},"exceptions":[{"text":"Local repairs of roof trusses or beams are excluded from the examples.","evidenceIds":["e6","e1"]}],"timing":[{"text":"Art. 2, 1° of the Flemish Government decree of 6 February 2026 repeals arts. 2 to 4 of the notification decree (art. 4 of the notification decree concerned the attached outbuildings of addendum B38), in force on 1 March 2026; acts notified before that date are handled under the procedural rules valid on the date of notification (its art. 3).","evidenceIds":["e7","e9","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The definition is VCRO art. 4.1.1, 11° (vcro-codex, version 1510516 from 20 July 2024, the only version of art. 4.1.1 in the archived consolidation, p-76017944172658422393ecec and p-c803303b139b81db17c3a525); it applies 'voor de toepassing van deze titel', the VCRO title that contains art. 4.1.1, and gives examples ('zoals') rather than a closed list. The form text repeats it with the same examples. Whether the notification decree or the forms rely on that definition is not stated in the texts read. In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) art. 1 keeps only the definition of 'het goed', the other definitions having been removed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026 (see lk-25165a94-d2ef-4f27-bdb1-3edc581a73df). Consequences of answering 'yes' (for example the need for an architect) are not stated in these passages.","Could help a renovation company label work orders that touch structural elements, as a reminder for the office; Flie should not decide whether a notification or permit is required.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-23: the definition now rests on the archived VCRO art. 4.1.1, 11°, with its scope, and the B38 and B39 form text is cited only as its repetition; the notes that no operative definition is archived and that the repealing decree is not archived are corrected, the repeal of art. 4 from 1 March 2026 and the transitional rule of art. 3 of the decree of 6 February 2026 are stated (findings of reviews claude-w25-rev-a and claude-w25-rev-b).","Art. 2, 1° of the Flemish Government decree of 6 February 2026 (flemish-notification-acts-amendment-decree-2026-02-06, archived, described in lk-25165a94-d2ef-4f27-bdb1-3edc581a73df) repeals arts. 2 to 4 of the notification decree, and its art. 4 puts it in force on 1 March 2026; under its art. 3, acts notified before that date are handled under the procedural rules valid on the date of notification. Art. 4 of the notification decree concerned the attached outbuildings of addendum B38, although the form version from 3 November 2026 still carries B38; art. 5/1 (addendum B39) is not among the repealed articles. The term 'stabiliteitswerken' is also used, without a definition, in the exemption decree of 16 July 2010 (arts. 2.1 and 3.1, version from 5 September 2026)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of the quoted part of annex (bijlage) 2, the addenda, of the Omgevingsvergunningsbesluit; the archive index labels this annex 'Art. 2', but it is not article 2 of the decree. This date is for the question in addenda B38 and B39. The definition that they repeat, VCRO art. 4.1.1, 11°, is archived in a version from 20 July 2024 and so already applied before this date. Earlier versions of the addenda or of the definition may have applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-35c4413d-847c-464d-8778-ab117cc303c7

- inputSha256: `cf988242f07acd7b234153a847d343a6516519eb521d099e9a21c5033cccd6f1`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-a06df09c68ae91f97841662a (context), flemish-permit-government-decree-2015/p-6c1210063c930ca66967d19e (cited), flemish-permit-government-decree-2015/p-d0f7bcd28a9e9c7482b62694 (context), flemish-permit-government-decree-2015/p-b9a945997945e87050914a05 (context), flemish-permit-government-decree-2015/p-be8f8f533b4e45a3610d7337 (cited), flemish-permit-government-decree-2015/p-7ebf1380a80dfd92b7d97ffd (context), flemish-permit-decree-2014/p-7ad986d151cb9ef15f2fa0c9 (context), flemish-permit-decree-2014/p-dca1b2815edacbcc05be24f1 (cited), flemish-permit-decree-2014/p-5b6d21006e8b72d958472fe6 (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (context), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context), flemish-permit-decree-2014/p-38d8c4cb6ea122069933fd04 (cited), flemish-permit-decree-2014/p-5b0992b1444f9bee9e2e1b59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35c4413d-847c-464d-8778-ab117cc303c7","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 155 (version from 23 February 2017): when an application or notification is filed digitally and an architect's involvement is mandatory, the architect responsible for the plans logs in to the omgevingsloket as architect and co-signs it; the architect is registered with the Order of Architects; digitally co-signed applications and notifications are exempt from the Order's visa, and if the architect signs the application digitally the applicant's co-signature is not required (the text says this of an application, not of a notification)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"Als de vergunningsaanvraag of de melding digitaal wordt ingediend en de medewerking van een architect verplicht is, meldt de architect die verantwoordelijk is voor de plannen bij de aanvraag of melding, zich aan in het omgevingsloket in de hoedanigheid van architect en ondertekent hij mee de aanvraag of melding in het omgevingsloket. De architect in kwestie is ingeschreven bij de Orde van Architecten en is als zodanig opgenomen in hun databank van ingeschreven architecten."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"De aanvragen of meldingen die conform het eerste lid digitaal worden medeondertekend, zijn vrijgesteld van het visum van de Orde van Architecten."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"Als de architect de aanvraag digitaal ondertekent, is de medeondertekening door de aanvrager niet vereist."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-be8f8f533b4e45a3610d7337","versionId":"1284577","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :"},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-dca1b2815edacbcc05be24f1","versionId":"1280621","versionStart":"2017-02-23","quote":"Een aanvraag voor een stedenbouwkundige vergunning of een verkavelingsvergunning, gedaan met toepassing van titel IV, hoofdstuk 7, van de VCRO, die is ingediend voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-dca1b2815edacbcc05be24f1","versionId":"1280621","versionStart":"2017-02-23","quote":"Als een melding voor de datum van de inwerkingtreding van dit decreet verricht werd met toepassing van artikel 4.2.2 van de VCRO, wordt de melding behandeld overeenkomstig de bepalingen die geldig waren op het tijdstip waarop de melding werd ingediend."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-38d8c4cb6ea122069933fd04","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 4. Aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 1 juni 2017 tot en met 31 december 2017, worden van rechtswege behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat:\n1° het college van burgemeester en schepenen de bevoegde overheid is;\n2° het college van burgemeester en schepenen besloten heeft toepassing te maken van de mogelijkheid, vermeld in paragraaf 2, eerste lid, tot 1 juni 2017;\n3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gezamenlijk akte hebben genomen van de beslissing, vermeld in punt 2°."}],"actor":{"text":"The architect responsible for the plans of a digitally filed permit application or notification.","evidenceIds":["e1"]},"action":{"text":"Logs in to the omgevingsloket as architect and co-signs the application or notification there.","evidenceIds":["e1"]},"conditions":[{"text":"Applies when the application or notification is filed digitally and the involvement of an architect is mandatory; the architect is registered with the Order of Architects and listed in its database.","evidenceIds":["e1"]}],"exceptions":[{"text":"Digitally co-signed applications or notifications are exempt from the visa of the Order of Architects.","evidenceIds":["e2"]},{"text":"If the architect signs the application (aanvraag) digitally, the applicant's co-signature is not required. The sentence names only an application; it says nothing of a notification (melding), so it is not extended to notifications.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…, copy taken on 5 December 2026); in that copy art. 155 has a single version (1283771), from 23 February 2017 with no end date. Any amendment after the copy was taken was not verified.","Art. 155 does not say when an architect's involvement is mandatory. That follows from other rules, among them the Architect Act of 20 February 1939, art. 4 (lk-6d292207-ef99-486d-8fdc-0b5d02c312dc) and the exemptions in the Flemish government decree of 23 May 2003 (lk-0b854c15-4ac4-4ebc-976f-31588df5be0b, lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd); this record does not restate them and does not decide when an architect is required.","LR5 improvement 2026-12-23: the title now names notifications as well as applications for the visa exemption (e2: 'De aanvragen of meldingen'), and the applicant's co-signature exemption is limited to an application, as the third paragraph of art. 155 names only 'de aanvraag' (e3); the version statement now reflects the single art. 155 version in the 5 December 2026 copy; the trigger for mandatory architect involvement is cross-referenced to the records on the Architect Act art. 4 and the Flemish exemption decree of 23 May 2003 instead of being called unchecked.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of art. 155 of the Flemish Government decree of 27 November 2015; its art. 798 puts that decree in force on 23 February 2017, and art. 155 is not among the listed exceptions. Under the transitional rules of the Environmental Permit Decree of 25 April 2014, older rules still applied to some files: applications and notifications filed before 23 February 2017 are handled under the rules valid when they were filed (art. 393), and where the municipal executive (college van burgemeester en schepenen) was the competent authority, had chosen the older procedure rules and the ministers had acknowledged that choice, applications and notifications filed up to 31 December 2017 at the latest could still be handled under the procedure rules valid on 22 February 2017 (art. 397, §§ 2 and 4)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6645c996-0e5a-4644-8094-ac2d6e36945d

- inputSha256: `ff5d0fe8f8eeda235f84f5e4c8ec93af5a51f882bca36f5e97b8ef8eeafdab43`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (context), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (cited), flemish-permit-government-decree-2015/p-3969f3eee05d7e7949b87027 (context), flemish-permit-government-decree-2015/p-b9a945997945e87050914a05 (context), flemish-permit-government-decree-2015/p-be8f8f533b4e45a3610d7337 (cited), flemish-permit-government-decree-2015/p-7ebf1380a80dfd92b7d97ffd (context), flemish-permit-decree-2014/p-508718e4e83049cacb0e6dc4 (context), flemish-permit-decree-2014/p-7ad986d151cb9ef15f2fa0c9 (cited), flemish-permit-decree-2014/p-dca1b2815edacbcc05be24f1 (cited), flemish-permit-decree-2014/p-5b6d21006e8b72d958472fe6 (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (context), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context), flemish-permit-decree-2014/p-38d8c4cb6ea122069933fd04 (cited), flemish-permit-decree-2014/p-5b0992b1444f9bee9e2e1b59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6645c996-0e5a-4644-8094-ac2d6e36945d","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 16 (version from 23 February 2017): where a public inquiry must be held it lasts thirty days and starts within ten days after the application is declared admissible and complete (or after a decision to hold a new inquiry); without such a declaration the ten days run from the fortieth day after filing; the application is announced by a poster on the site (art. 20), the municipal website (art. 21), where applicable a newspaper (art. 22) and individual notice (art. 23), inspection at the town hall (art. 24) and where applicable an information meeting (art. 25)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"Als een openbaar onderzoek moet worden gehouden, duurt dat onderzoek dertig dagen en begint het binnen de periode van tien dagen :\n1° na de datum waarop de vergunningsaanvraag ontvankelijk en volledig is verklaard in geval van een eerste openbaar onderzoek in eerste aanleg;\n2° in voorkomend geval, na de datum van de beslissing van de bevoegde overheid om een openbaar onderzoek te organiseren naar aanleiding van de toepassing van een administratieve lus of een wijziging van de vergunningsaanvraag."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"Bij gebrek aan een ontvankelijk- en volledigverklaring begint de termijn van tien dagen, vermeld in het eerste lid, 1°, te lopen op de veertigste dag na de indiening van de vergunningsaanvraag."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"De vergunningsaanvraag wordt bekendgemaakt door :\n1° de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 20;\n2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 21;\n3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;\n4° in voorkomend geval, de individuele kennisgeving, conform artikel 23;\n5° de analoge of digitale terinzagelegging van de vergunningsaanvraag in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 24;\n6° in voorkomend geval, een informatievergadering, conform artikel 25."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° de publicatie op de website van de bevoegde overheid, conform artikel 21;\n2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;\n3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :\na) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;\n4° in voorkomend geval, een informatievergadering, conform artikel 25."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-be8f8f533b4e45a3610d7337","versionId":"1284577","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :"},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-7ad986d151cb9ef15f2fa0c9","versionId":"1280611","versionStart":"2017-02-23","quote":"Een aanvraag van een milieuvergunning of een erkenning, een mededeling van een kleine verandering, een melding van een derdeklasse-inrichting, een overname of een verzoek tot verlenging overeenkomstig artikel 45ter, § 3, van het decreet van 28 juni 1985 betreffende de milieuvergunning, ingediend met toepassing van het decreet van 28 juni 1985 betreffende de milieuvergunning voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-dca1b2815edacbcc05be24f1","versionId":"1280621","versionStart":"2017-02-23","quote":"Een aanvraag voor een stedenbouwkundige vergunning of een verkavelingsvergunning, gedaan met toepassing van titel IV, hoofdstuk 7, van de VCRO, die is ingediend voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3."},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-38d8c4cb6ea122069933fd04","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 4. Aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 1 juni 2017 tot en met 31 december 2017, worden van rechtswege behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat:\n1° het college van burgemeester en schepenen de bevoegde overheid is;\n2° het college van burgemeester en schepenen besloten heeft toepassing te maken van de mogelijkheid, vermeld in paragraaf 2, eerste lid, tot 1 juni 2017;\n3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gezamenlijk akte hebben genomen van de beslissing, vermeld in punt 2°."}],"actor":{"text":"The competent authority and the municipality handling an environmental permit application that needs a public inquiry, and the applicant on whose project site the poster hangs. Art. 16 itself names no actor; see the limitation on art. 20.","evidenceIds":["e1","e3"]},"action":{"text":"Hold a thirty-day public inquiry, announced by a poster at the place of the project, the municipal website, inspection at the town hall and, where applicable, a newspaper, individual notice and an information meeting.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Applies where a public inquiry must be held; art. 16 does not itself say when that is the case.","evidenceIds":["e1"]}],"exceptions":[{"text":"Projects or changes to projects consisting exclusively of mobile or movable installations or activities are announced, by way of derogation from the third paragraph, by the competent authority's website, where applicable a newspaper, inspection at the town hall (one municipality) or the provincial house (supra-municipal) and where applicable an information meeting; neither a poster on site nor individual notice is listed.","evidenceIds":["e4"]}],"timing":[{"text":"The inquiry lasts thirty days and starts within ten days after the admissibility and completeness declaration (first inquiry in first instance) or after the decision to hold a new inquiry after an administrative loop or a change of the application.","evidenceIds":["e1"]},{"text":"Without an admissibility and completeness declaration, the ten-day period of the first paragraph, 1° (first inquiry in first instance), starts on the fortieth day after the application was filed.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 16 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Arts. 21 to 25 (website, newspaper, individual notice, inspection and information meeting) were only partly read. Art. 20 was read at review: the applicant puts up the poster at the latest on the day before the inquiry starts and tells the municipality the start date. That rule is the subject of proposition lk-094b16cf-3765-4d54-9197-718ba89652df and is not quoted here.","LR5 improvement 2026-12-23: the exception for exclusively mobile or movable projects now also states that individual notice is not listed and names the provincial house, and the fortieth-day rule is tied to the first paragraph, 1°, after the INITIAL_REVIEW finding of chatgpt-20261220-1724-lr7c-f93b.","LR5 improvement 2026-12-23: the condition no longer adds '(the ordinary procedure)', which is not in art. 16; when a public inquiry must be held follows from other provisions that are not quoted here; after the FINAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of art. 16 of the Flemish Government decree of 27 November 2015; its art. 798 puts that decree in force on 23 February 2017, and art. 16 is not among the listed exceptions. Under the transitional rules of the Environmental Permit Decree of 25 April 2014, older rules still applied to some files: applications filed before 23 February 2017 are handled under the rules valid when they were filed (arts. 387 and 393), and where the municipal executive (college van burgemeester en schepenen) was the competent authority, had chosen the older procedure rules and the ministers had acknowledged that choice, applications and notifications filed up to 31 December 2017 at the latest could still be handled under the procedure rules valid on 22 February 2017 (art. 397, §§ 2 and 4)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391

- inputSha256: `b16276294eabb2b81e0b25ff3b0b5b6b00fa94a63ddf939e8c76eaab28267f84`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-695c7afd66b9b0dd91580af5 (context), flemish-permit-government-decree-2015/p-2e252d849a63cdda8b62a281 (cited), flemish-permit-government-decree-2015/p-5ee4640136bf77d0fc0b5724 (context), flemish-permit-government-decree-2015/p-b9a945997945e87050914a05 (context), flemish-permit-government-decree-2015/p-be8f8f533b4e45a3610d7337 (cited), flemish-permit-government-decree-2015/p-7ebf1380a80dfd92b7d97ffd (context), flemish-permit-decree-2014/p-508718e4e83049cacb0e6dc4 (context), flemish-permit-decree-2014/p-7ad986d151cb9ef15f2fa0c9 (cited), flemish-permit-decree-2014/p-dca1b2815edacbcc05be24f1 (cited), flemish-permit-decree-2014/p-5b6d21006e8b72d958472fe6 (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (context), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context), flemish-permit-decree-2014/p-38d8c4cb6ea122069933fd04 (cited), flemish-permit-decree-2014/p-5b0992b1444f9bee9e2e1b59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 58 (version from 23 February 2017): in case of disputes about the publication of a decision on an environmental permit, the municipality or the permit applicant makes the necessary declarations or evidence available to the competent administration (bevoegde bestuur) after being asked to do so","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2e252d849a63cdda8b62a281","versionId":"1283674","versionStart":"2017-02-23","quote":"In geval van betwistingen over de bekendmaking stelt de gemeente of de vergunningsaanvrager de nodige verklaringen of bewijsstukken ter beschikking van het bevoegde bestuur, nadat daarom verzocht is."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-be8f8f533b4e45a3610d7337","versionId":"1284577","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :"},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-7ad986d151cb9ef15f2fa0c9","versionId":"1280611","versionStart":"2017-02-23","quote":"Een aanvraag van een milieuvergunning of een erkenning, een mededeling van een kleine verandering, een melding van een derdeklasse-inrichting, een overname of een verzoek tot verlenging overeenkomstig artikel 45ter, § 3, van het decreet van 28 juni 1985 betreffende de milieuvergunning, ingediend met toepassing van het decreet van 28 juni 1985 betreffende de milieuvergunning voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-dca1b2815edacbcc05be24f1","versionId":"1280621","versionStart":"2017-02-23","quote":"Een aanvraag voor een stedenbouwkundige vergunning of een verkavelingsvergunning, gedaan met toepassing van titel IV, hoofdstuk 7, van de VCRO, die is ingediend voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-38d8c4cb6ea122069933fd04","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 4. Aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 1 juni 2017 tot en met 31 december 2017, worden van rechtswege behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat:\n1° het college van burgemeester en schepenen de bevoegde overheid is;\n2° het college van burgemeester en schepenen besloten heeft toepassing te maken van de mogelijkheid, vermeld in paragraaf 2, eerste lid, tot 1 juni 2017;\n3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gezamenlijk akte hebben genomen van de beslissing, vermeld in punt 2°."}],"actor":{"text":"The municipality or the permit applicant (vergunningsaanvrager).","evidenceIds":["e1"]},"action":{"text":"Makes the necessary declarations or evidence available to the competent administration (bevoegde bestuur).","evidenceIds":["e1"]},"conditions":[{"text":"Only in case of disputes about the publication (bekendmaking), and after a request to that effect.","evidenceIds":["e1"]}],"timing":[{"text":"After the request (nadat daarom verzocht is); art. 58 states no period.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 58 is shown in a single version, from 23 February 2017 with no end date, and the copy lists no future article version. Any amendment after the copy was taken was not verified.","Art. 58 does not say which declarations or evidence are meant, nor which of the municipality and the applicant must provide them in a given case. The applicant's start-date declaration under art. 59, § 2 is stated in lk-795e0b5b-5484-4db8-9478-0dfd59ddb284; the forms of publication are in lk-3f9e418e-779b-4035-9e8a-0bb0de7d9426.","LR5 improvement 2026-12-23: split from the compound record lk-38c37932-d611-4c88-b6bf-24869964fa10 after the FINAL_REVIEW ATOMICITY findings of claude-w25-rev-a and claude-w25-rev-b (package lp-d85915f1d03953e2e9375b71); this record states art. 58. Quotation taken over from the original and re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-38c37932-d611-4c88-b6bf-24869964fa10","evidenceIds":["e1"],"note":"Atomic successor: art. 58 (declarations or evidence on request in disputes about the publication)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of art. 58 of the Flemish Government decree of 27 November 2015; its art. 798 puts that decree in force on 23 February 2017, and art. 58 is not among the listed exceptions. Under the transitional rules of the Environmental Permit Decree of 25 April 2014, older rules still applied to some files: applications filed before 23 February 2017 are handled under the rules valid when they were filed (arts. 387 and 393), and where the municipal executive (college van burgemeester en schepenen) was the competent authority, had chosen the older procedure rules and the ministers had acknowledged that choice, applications and notifications filed up to 31 December 2017 at the latest could still be handled under the procedure rules valid on 22 February 2017 (art. 397, §§ 2 and 4)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321

- inputSha256: `9b80b2839215002312a33e5f0f83d073c252127e2cc373477f2076634f2f1114`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-c6f958634064c866f7ee5033 (cited), flemish-permit-government-decree-2015/p-18764b6c74793145d89df5de (cited), flemish-permit-government-decree-2015/p-0c67ca6956ccf0d47ef6f4fd (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (cited), flemish-permit-government-decree-2015/p-56635c8b4898ed410d004b82 (context), flemish-permit-government-decree-2015/p-5a19a08ff843ac755c309566 (cited), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321","kind":"reference","title":"Omgevingsvergunningsbesluit notification form OV-07 (version from 1 December 2025) and addendum R53B (version from 3 November 2026): in a notification, dewatering of rubrics 53.1.1° (test dewatering), 53.2 (temporary dewatering) and 53.5 (permanent dewatering) and discharge of dewatering water of rubric 3.8 are described in addendum R53B and boreholes of rubric 55 in addendum R55, and only the addendum questions marked with a 3 must be answered; R53B lists which questions apply to each rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"3.8 lozen van bemalingswater R53B"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"53.1.1°, 53.2, 53.5 bemalingen R53B"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"55 boringen R55"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;\nbij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c6f958634064c866f7ee5033","versionId":"1534556","versionStart":"2025-12-01","quote":"3.5 Als de melding betrekking heeft op een of meer van de indelingsrubrieken en omschrijvingen uit de onderstaande tabel, voegt u de gegevens die gevraagd worden in het bijbehorende addendum, als bijlage bij dit formulier. U hoeft alleen de vragen te beantwoorden die gekenmerkt zijn met een 3."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"Vul de gegevens van de proef- en tijdelijke bemaling in."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f502453b0b7e5f00cb55615d","versionId":"1552759","versionStart":"2026-11-03","quote":"Vul de gegevens van de permanente bemaling in."},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5a19a08ff843ac755c309566","versionId":"1552759","versionStart":"2026-11-03","quote":"Voor de rubrieken 53.5.1°, 53.5.3° en 53.11.1° vult u een nettodebiet in, voor de rubrieken 53.5.2° en 53.11.2° vult u een brutodebiet in."}],"actor":{"text":"A person filing a notification with form OV-07 that concerns a dewatering, a discharge of dewatering water or a borehole. The rubric-to-addendum table quoted is that of the notification form; the permit-application form was not read.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Attaches addendum R53B (dewatering and dewatering-water discharge) or R55 (boreholes) and answers, of the questions R53B lists for the rubric concerned, those marked with a 3.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"In question 1 of addendum R53B (data of the test and temporary dewatering), a net flow is filled in for rubrics 53.1.1°, 53.2 and 53.11.1°, and additionally a gross flow for rubric 53.11.2°.","evidenceIds":["e7","e6"]},{"text":"In question 3 of addendum R53B (data of the permanent dewatering), a net flow is filled in for rubrics 53.5.1°, 53.5.3° and 53.11.1°, and a gross flow for rubrics 53.5.2° and 53.11.2°.","evidenceIds":["e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025 (OV-07 table) and 3 November 2026 (addendum R53B). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The classification list (VLAREM I annex 1, rubrics 3.8, 53 and 55) and its class thresholds were not read here; whether a given site dewatering is classified, and in which class, was not verified.","This is a form-routing rule: it does not establish whether an activity is classified, in which class, or whether a permit or a notification is required. R53B also refers to rubrics 53.11.1° and 53.11.2° for net and gross flows (e6), which the OV-07 table does not list; how those rubrics are routed was not verified.","LR5 improvement 2026-12-23: added the OV-07 point 3.5 limit (only questions marked with a 3 are answered in a notification), restricted the actor to the notifier because the quoted table is that of the notification form, and added the form-routing limitation and the 53.11 reference, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and the chatgpt-lr7c-20261220-1725-e7b3 review.","LR5 improvement 2026-12-23: the net/gross flow condition is now tied to question 1 of addendum R53B (test and temporary dewatering), and the different question 3 instruction for permanent dewatering is added; after the FINAL_REVIEW finding of claude-w25-rev-b.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e6","e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of the quoted part of annex (bijlage) 2, the addenda, of the Omgevingsvergunningsbesluit; the archive index labels this annex 'Art. 2', but it is not article 2 of the decree. The quoted notification form OV-07 is annex 7, in its version from 1 December 2025. An earlier version of the addendum may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c21bf795-521b-4596-abed-e488064c9dd8

- inputSha256: `abfcee6b06e8a2ac0c68d3e1c79c3eb589a59c43ae0f9ae3c8ab22a437e3a916`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-b7bc2b51d835bfc200c68560 (context), flemish-permit-government-decree-2015/p-3b60caddffbb38f1e2524e90 (cited), flemish-permit-government-decree-2015/p-65a4030e1609f5e15cfcdb02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c21bf795-521b-4596-abed-e488064c9dd8","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R61.2.2° (version from 3 November 2026): an application for an intermediate storage site for excavated soil (tussentijdse opslagplaats, TOP) with a capacity of more than 10,000 m³ describes the site and its surroundings, the soil, subsoil and groundwater of the site and within 100 m of the boundaries, and adds a proposed storage work plan based on the groundwater situation and a survey plan of the heightening with ground level and storage-capacity calculation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b60caddffbb38f1e2524e90","versionId":"1552759","versionStart":"2026-11-03","quote":"Addendum R61.2.2° Tussentijdse opslagplaats voor uitgegraven bodem (TOP) met een capaciteit van meer dan 10.000 m³"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b60caddffbb38f1e2524e90","versionId":"1552759","versionStart":"2026-11-03","quote":"Geef de kenmerken van de bodem en de ondergrond van het terrein waarop de tussentijdse opslag met uitgegraven bodem is gepland, en van de omgeving in een straal van 100 meter rond de perceelsgrenzen.\nBeschrijf daarbij ook de grondwaterhuishouding van het terrein waarop de tussentijdse opslagplaats wordt ingericht, en van de omgeving."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b60caddffbb38f1e2524e90","versionId":"1552759","versionStart":"2026-11-03","quote":"Voeg bij het formulier als bijlage R61.2.2°bis bij het formulier een voorstel van een werkplan voor de opslag overeenkomstig de algemene en sectorale voorwaarden, dat is opgesteld op basis van de grondwaterhuishouding van het terrein en de omgeving."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b60caddffbb38f1e2524e90","versionId":"1552759","versionStart":"2026-11-03","quote":"Voeg bij het formulier als bijlage R61.2.2°ter bij het formulier een opmetingsplan voor de ophogingen, met opgave van het maaiveld en de berekening van de opslagcapaciteit."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b60caddffbb38f1e2524e90","versionId":"1552759","versionStart":"2026-11-03","quote":"Geef een algemene beschrijving van het terrein en de omgeving.\nVermeld daarbij het huidige gebruik, de begroeiing, het bodemgebruik en de eventuele bebouwing."}],"actor":{"text":"Applicant for an intermediate storage site for excavated soil with a capacity above 10,000 m³.","evidenceIds":["e1"]},"action":{"text":"Describes the site, soil, subsoil and groundwater and adds a storage work plan and a survey plan with capacity calculation.","evidenceIds":["e5","e2","e3","e4"]},"quantities":[{"text":"Capacity above 10,000 m³; surroundings within 100 m of the parcel boundaries.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The classification rubric 61.2.2° and the VLAREM II and VLAREBO rules for intermediate storage sites and soil movement were not read here. Most construction companies deliver soil to such sites rather than operate them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of the quoted part of annex (bijlage) 2, the addenda, of the Omgevingsvergunningsbesluit; the archive index labels this annex 'Art. 2', but it is not article 2 of the decree. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06b860d6-cff6-4f8e-898b-0812d82b5209

- inputSha256: `494656faa6a82d74c5d2879767920d8fddab86df2025f62c5d3a0219b3ed1703`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context), flemish-vlarebo-2007/p-2e8d4ae2265ea56b3723060d (cited), flemish-vlarebo-2007/p-5b6c4c4874283773c85656ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06b860d6-cff6-4f8e-898b-0812d82b5209","kind":"exception","title":"VLAREBO: actual recreational use of destination type V land","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2e8d4ae2265ea56b3723060d","versionId":"1356702","versionStart":"2019-04-01","quote":"§ 3. gronden die op basis van de artikel 2, 3 of 4 onder bestemmingstype V worden ingedeeld, maar die feitelijk voor recreatie worden gebruikt, moeten worden beoordeeld alsof ze in bestemmingstype IV ingedeeld zouden zijn."}],"actor":{"text":"Person assessing land classified destination type V","evidenceIds":["e1"]},"action":{"text":"Assess land actually used for recreation as if destination type IV.","evidenceIds":["e1"]},"conditions":[{"text":"Type V classification based on articles 2, 3 or 4 of Annex IV.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1356702. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO Annex IV. The quoted text probably applied earlier: the same words stood in the Codex on 1 June 2008 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887

- inputSha256: `0d7b881f00a402b57267ada4f14d8179de0c77e0cd80a162ed7b7da54be193c1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-682a9e55e9049414fa092eea (cited), flemish-vlarebo-2007/p-1c5868c4e981ff95882954dd (cited), flemish-vlarebo-2007/p-f4e08f15c54d44f912507579 (context), flemish-vlarebo-2007/p-a58eaf83f851334e519971a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887","kind":"threshold","title":"VLAREBO Annex IV footnote (1): converted heavy-metal standard for types I–III capped at the type IV standard","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Als de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype I, II of III na omrekening naar het gehalte aan klei, organisch materiaal en pH-KCl in het te toetsen monster hoger is dan de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype IV wordt de omgerekende bodemsaneringsnorm gelijkgesteld met de bodemsaneringsnorm voor het vaste deel van de aard voor bestemmingstype IV."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster"}],"actor":{"text":"Person testing solid-soil concentrations against the soil remediation standards of VLAREBO Annex IV","evidenceIds":["e1","e2"]},"action":{"text":"Where the Annex IV footnote (1) conversion to the sample's clay, organic material and pH-KCl gives a solid-soil standard for destination type I, II or III that is higher than the table's solid-soil standard for destination type IV, use the type IV standard as the converted standard.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to the standards converted under Annex IV footnote (1): arsenic, cadmium, copper and zinc for destination types I and II, and copper and zinc for destination type III, in the solid part of the soil. It does not apply to the organic-material conversions of footnotes (3), (6), (7) and (9), for which the text sets no such cap.","evidenceIds":["e1","e2"]}],"limitations":["Draft from archived Codex version 1356702 of VLAREBO Annex IV (from 2019-04-01, no end date and no future version of Annex IV archived). Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","The conversion formulas and the clay, organic-material and pH-KCl bounds of footnote (1) are recorded in lk-26249996-b7de-404a-a71f-3aff632d0127; this record only states the cap.","LR5 improvement 2026-12-16: scope narrowed to the footnote (1) conversion (As, Cd, Cu, Zn for types I–II; Cu, Zn for type III) with evidence from the footnote's opening sentence; title, actor and action reworded and the earlier 'verify preceding passage' warning replaced after reading footnote (1) in full."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO Annex IV. The quoted text probably applied earlier: the same words stood in the Codex on 1 June 2008 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc

- inputSha256: `5efbeb809f6b8d6a8566864d094c2be903fb0c87555d1b8e2e3147e36632270a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-31a7c23e2c6b78c388223247 (cited), flemish-vlarebo-2007/p-947aa2e237806c240ebe27e1 (cited), flemish-vlarebo-2007/p-6f9e2d6cd038742a69808c0e (context), flemish-vlarebo-2007/p-f827bd794bd26d7d207b97fa (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc","kind":"exception","title":"VLAREBO art. 167: use of soil materials within a delimited zone for on-site use","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-947aa2e237806c240ebe27e1","versionId":"1356538","versionStart":"2019-04-01","quote":"In afwijking van artikel 161 en 162 kunnen bodemmaterialen binnen een zone voor gebruik ter plaatse gebruikt worden conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een zone voor gebruik ter plaatse wordt op voorstel van de OVAM vastgesteld door de minister."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"Een zone voor gebruik ter plaatse wordt afgebakend conform een code van goede praktijk. De code van goede praktijk om een zone af te bakenen voor gebruik ter plaatse, wordt op voorstel van de OVAM vastgesteld door de minister."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"Een zone voor gebruik ter plaatse kan worden afgebakend voor :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"1° de aanleg of het herstel van nutsleidingen;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"2° het herstel van oevers en dijkprofielen;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"3° het gebruik van uitgegraven teelaarde in vergunde ontginningen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"4° het herstel van stranden en duinen na noodweer;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"5° archeologisch onderzoek."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;"}],"actor":{"text":"Person using soil materials within a zone for on-site use delimited under VLAREBO art. 166","evidenceIds":["e1","e2"]},"action":{"text":"May use the soil materials within that zone according to the ministerial code of good practice for use within a zone for on-site use, by derogation from articles 161 and 162 only.","evidenceIds":["e1"]},"conditions":[{"text":"The soil materials are put back at the same place: a zone for on-site use is the zone in which the soil materials are put back at the same place (art. 158, 13°).","evidenceIds":["e9"]},{"text":"The zone is delimited in accordance with the ministerial code of good practice for delimiting a zone for on-site use (art. 166, first paragraph).","evidenceIds":["e2"]},{"text":"The zone is delimited for one of the five purposes listed in art. 166, second paragraph: laying or repairing utility lines; repairing banks and dyke profiles; using excavated topsoil in permitted extraction sites; restoring beaches and dunes after storms; archaeological research.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"The use within the zone follows the ministerial code of good practice for the use of soil materials within a zone for on-site use (art. 167).","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex versions 1356538 (art. 167), 1356537 (art. 166) and 1494947 (art. 158), each in force without an archived end date. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-16: added the conditions of art. 158, 13° and art. 166 (zone delimited under the ministerial code of good practice, for one of the five listed purposes, materials put back at the same place). Backfilling on an ordinary building site outside those purposes is not covered and stays under arts. 161 and 162.","LR5 improvement 2026-12-16: the derogation concerns arts. 161 and 162 only. The ban on mixing batches of excavated soil in art. 160 is not derogated (see lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33); the exemption from the technical report, earth-moving permit and soil management report for re-use within the zone is a separate rule in art. 173, first paragraph, 3° (see lk-3b97731e-7026-40a6-a1c5-6492fec690fe).","LR5 improvement 2026-12-16: both ministerial codes of good practice (delimiting the zone; use within the zone) are not archived; their content stays unknown. The decree of 16 October 2026 amending VLAREBO (archived) does not change arts. 158, 166 or 167."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen versions of arts. 166 and 167, which hold the rule. The definition in art. 158, 13°, is quoted from the archived version of 1 September 2024; the same words stood in the Codex on 1 April 2019 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-26249996-b7de-404a-a71f-3aff632d0127

- inputSha256: `25696b2b028a24bf4e1d0d932960778d2c641c5f496f8f6f5815c8905755dedd`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-682a9e55e9049414fa092eea (cited), flemish-vlarebo-2007/p-1c5868c4e981ff95882954dd (cited), flemish-vlarebo-2007/p-f4e08f15c54d44f912507579 (context), flemish-vlarebo-2007/p-a58eaf83f851334e519971a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26249996-b7de-404a-a71f-3aff632d0127","kind":"threshold","title":"VLAREBO Annex IV footnote (1): bounds for clay, organic material and pH-KCl in the heavy-metal normalisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Als het gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Als het gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Als de pH-KCl lager is dan 4, dan wordt gerekend met een veronderstelde pH-KCl van 4. Is de pH-KCl hoger dan 7, dan wordt gerekend met een veronderstelde pH-KCl van 7."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de bodemsaneringsnormen rekening te kunnen houden met de kenmerken van de bodem, worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"Voor arseen voor bestemmingstype I en II: BSN (x) = 19,82 + 38,18 * log(x)"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"Voor cadmium voor bestemmingstype I en II: BSN (z) = 2*10(-0,17*(5-z))"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"1° Het gehalte aan klei ligt tussen 2 % en 50 %;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"2° Het gehalte aan organisch materiaal ligt tussen 1 % en 10 %;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"3° De pH-KCl ligt tussen 4 en 7."}],"actor":{"text":"Person testing concentrations of arsenic, cadmium, copper or zinc in the solid part of the earth against the Annex IV soil-remediation standards converted under footnote (1)","evidenceIds":["e4"]},"action":{"text":"Where a measured clay content, organic-material content or pH-KCl used in the substance's footnote (1) formula lies outside the range within which the formulas may be applied, calculate with the nearest bound as the assumed value.","evidenceIds":["e1","e2","e3","e7","e8","e9","e10"]},"conditions":[{"text":"Only the footnote (1) conversion of the soil-remediation standards for the solid part of the earth: arsenic, cadmium, copper and zinc for destination types I and II, and copper and zinc for destination type III.","evidenceIds":["e4"]},{"text":"Each bound applies only to the variables the substance's formula uses: the arsenic formula uses only the clay content (x); the cadmium formula uses only pH-KCl (z); the copper and zinc formulas use clay (x), organic material (y) and pH-KCl (z).","evidenceIds":["e5","e6","e4"]},{"text":"The formulas may only be applied with clay between 2 % and 50 %, organic material between 1 % and 10 % and pH-KCl between 4 and 7; outside those ranges the bound is used as the assumed value.","evidenceIds":["e7","e8","e9","e10","e1","e2","e3"]}],"quantities":[{"text":"Clay 2–50%; organic material 1–10%; pH-KCl 4–7.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft from archived Codex version 1356702 (Annex IV, in force since 2019-04-01, no archived end or later version). Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","LR5 improvement 2026-12-16: moved the footnote (1) scope (substances, destination types, solid part of the earth) and the per-formula variables into conditions with evidence from the footnote passage p-682a9e55e9049414fa092eea; replaced the generic actor and the earlier unevidenced scope warning.","LR5 improvement 2026-12-16: related rules in the same footnote and annex are separate records: the cap of a converted type I-III standard at the type IV standard (lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887) and the separate organic-material conversion with the same 1-10 % bound for organic compounds under footnote (3) (lk-99f63570-eacb-4525-9870-9cabffbacdc7). The copper and zinc formulas are cited by reference here and not restated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO Annex IV. The quoted text probably applied earlier: the same words stood in the Codex on 1 June 2008 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-45f21869-f95a-4b33-a615-bb9c5b8ea372

- inputSha256: `0ca05954a6dc1b9500998ecba899c1ea7689fa7b0c8b138d5f0dbf31d7831485`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2ca687835df7a3441098758f (context), flemish-vlarebo-2007/p-a9824cc2f66aeabcc6d595d4 (cited), flemish-vlarebo-2007/p-398fe70d0ab612ccdf17f22b (cited), flemish-vlarebo-2007/p-c67d27b2fb9eb0cabccc5b20 (context), flemish-vlarebo-2007/p-613c441bfc3a8d82b7900450 (context), flemish-vlarebo-2007/p-15d43f4eb81bffbf8a015780 (cited), flemish-vlarebo-2007/p-f81da76a2c5b607fb286e2b7 (context), flemish-soil-decree-2006/p-495fa598aba771ad91d1021b (context), flemish-soil-decree-2006/p-c13248e9a4fbf00dc1a55fb1 (cited), flemish-soil-decree-2006/p-95fbebc445e1413100c5fa0e (context), flemish-soil-decree-2006/p-2be65d9939e141e71c31b313 (context), flemish-soil-decree-2006/p-5ff338290e4604382c720c37 (cited), flemish-soil-decree-2006/p-d9dc8fd43804ca0f0b80fb8f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45f21869-f95a-4b33-a615-bb9c5b8ea372","kind":"obligation","title":"VLAREBO: limited remediation project dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"Het beperkt bodemsaneringsproject bevat minstens de volgende gegevens :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"1° een niet-technische samenvatting van het beperkt bodemsaneringsproject;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"2° de volgende identificatiegegevens :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"a) de identificatie van de te saneren gronden waarop het beperkt bodemsaneringsproject betrekking heeft;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"b) de identificatie van de gronden waarop werken noodzakelijk zijn om de bodemsanering uit te voeren, inclusief de coördinaten van hun eigenaar en gebruiker en, indien van toepassing, de coördinaten van de vereniging van mede-eigenaars;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"3° de volgende specifieke informatie in geval van :"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"a) een gefaseerd beperkt bodemsaneringsproject : de motivatie waarom een gefaseerd beperkt bodemsaneringsproject wordt opgesteld;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"b) aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject : de aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"c) een nieuw beperkt bodemsaneringsproject : de motivatie waarom een nieuw beperkt bodemsaneringsproject wordt opgesteld;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"4° als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 4.3.2, § 2bis, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r-screeningnota moet worden opgesteld: een project-m.e.r.-screeningnota waarin voor de voormelde voorgenomen activiteiten wordt aangegeven of er aanzienlijke effecten voor mens en milieu te verwachten zijn;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"5° een overzicht van de verontreinigingstoestand en andere randvoorwaarden :"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"a) de resultaten van de relevante oriënterende en beschrijvende bodemonderzoeken, beschrijvende bodemonderzoeken of waterbodemonderzoeken die in voorkomend geval geactualiseerd werden;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"b) de resultaten van de andere maatregelen, vermeld in hoofdstuk VI van Titel III van het Bodemdecreet, die in voorkomend geval genomen werden, voor zover die een impact hebben op het beperkt bodemsaneringsproject;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"c) de resultaten van de pilootproeven die in voorkomend geval werden uitgevoerd;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"6° de volgende informatie over de behandeling van de bodemverontreiniging en de eventuele nazorg :"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"a) wat de technische mogelijkheden betreft om de bodemverontreiniging te behandelen :"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"1) de verschillende relevante technische mogelijkheden om de bodemverontreiniging te behandelen en de resultaten van de eventueel uitgevoerde onderzoeken naar de haalbaarheid van die technische mogelijkheden;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"2) een raming van de kostprijs van die technische mogelijkheden;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"3) een aanduiding van de impact van die technische mogelijkheden op het leefmilieu en van de resultaten waartoe ze zullen leiden, rekening houdend met de bepalingen van artikel 10 of 21 van het Bodemdecreet en met de eventuele beperkingen die ze zullen meebrengen bij het toekomstig gebruik van de verontreinigde gronden;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"4) een afweging van de in overweging genomen relevante technische mogelijkheden om de beste beschikbare techniek voor te stellen overeenkomstig artikel 48;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"b) de maatregelen die de opsteller van het bodemsaneringsproject voorstelt te nemen overeenkomstig artikel 10 of 21 van het Bodemdecreet en de termijnen waarbinnen die maatregelen zullen worden genomen;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"c) de verenigbaarheid van het potentiële gebruik van de verontreinigde gronden na bodemsanering met de vigerende of voorlopig vastgelegde bestemming;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"d) de beperkingen die tijdens of na de uitvoering van de bodemsanering zullen gelden krachtens artikel 72 van het Bodemdecreet;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"e) de wijze waarop de tijdelijk of definitief weggenomen verontreinigende stoffen of delen van de bodem of opstallen zullen worden behandeld of verwerkt;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"f) de beschrijving van de maatregelen die zullen worden genomen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"g) de weerslag van de uitvoering van de bodemsaneringswerken op de naburige gronden;"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"h) de activiteiten op de naburige gronden voor zover die een impact kunnen hebben op de bodemsanering;"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"i) de eventuele nazorg en de termijn waarvoor die van kracht is;"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"7° het schriftelijk akkoord, vermeld in artikel 56 van het Bodemdecreet."},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-15d43f4eb81bffbf8a015780","versionId":"1277580","versionStart":"2016-02-01","quote":"Het beperkt bodemsaneringsproject is onvolledig als het niet minstens de gegevens, vermeld in artikel 91, bevat."},{"id":"e31","sourceId":"flemish-soil-decree-2006","passageId":"p-c13248e9a4fbf00dc1a55fb1","versionId":"1124455","versionStart":"2009-02-14","quote":"Als bodemverontreiniging kan worden behandeld door bodemsaneringswerken die maximaal hon-derdtachtig dagen in beslag nemen en slechts een beperkte impact hebben op mens en milieu, kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld"},{"id":"e32","sourceId":"flemish-soil-decree-2006","passageId":"p-5ff338290e4604382c720c37","versionId":"1505128","versionStart":"2026-12-06","quote":"De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de niet-ontvankelijkheid van het beperkt bodemsaneringsproject tot gevolg"}],"actor":{"text":"Drafter (opsteller) of a limited soil-remediation project (beperkt bodemsaneringsproject)","evidenceIds":["e1","e21","e31"]},"action":{"text":"Include at least all items of Art. 91 VLAREBO: 1° a non-technical summary; 2° identification of the land to be remediated and of the land where works are needed, with the contact details of its owner and user and, where applicable, of the association of co-owners; 3° for a phased, supplemented or amended, or new limited project, the reasons or the supplements or amendments; 4° where the works include activities for which a project-m.e.r. screening note must be drawn up under DABM art. 4.3.2, § 2bis, that screening note; 5° the contamination status and other boundary conditions (results of the relevant soil or water-bed investigations, updated where applicable, of other measures under Title III, Chapter VI of the Soil Decree that affect the project, and of any pilot tests); 6° on treatment and aftercare: a) the relevant technical options with feasibility results, cost estimate, environmental impact and results (having regard to Soil Decree art. 10 or 21 and future-use restrictions) and a weighing to propose the best available technique under Art. 48; b) the proposed measures under Soil Decree art. 10 or 21 and their time limits; c) compatibility of the potential use after remediation with the current or provisionally fixed land-use designation; d) the restrictions under Soil Decree art. 72 during or after remediation; e) how removed contaminating substances, soil parts or structures will be treated or processed; f) the environmental-safety and occupational-safety measures for the works; g) the impact of the works on neighbouring land; h) activities on neighbouring land that may affect the remediation; i) any aftercare and its duration; 7° the written agreement referred to in Soil Decree art. 56. A limited project that lacks any of these items is incomplete (Art. 92, second paragraph).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},"conditions":[{"text":"Applies only where, under Soil Decree art. 56, a limited soil-remediation project is drawn up instead of a full soil-remediation project: the contamination can be treated by works taking at most 180 days with only a limited impact on people and the environment, and the owners and users of the land where works are needed agree in writing. From 6 December 2026 (Soil Decree art. 57, version 1505128), a decision that a project-MER must be drawn up makes the limited project inadmissible by operation of law.","evidenceIds":["e31","e29","e32"]},{"text":"Items 3° (a) to (c), 4°, 5° (b) and (c), and 6° (i) apply only in the case or to the extent the text states (phased, amended or new project; activities needing a screening note; other measures or pilot tests taken; aftercare).","evidenceIds":["e6","e7","e8","e9","e10","e13","e14","e28"]}],"limitations":["Unreviewed research from archived Codex version 1520652 of Art. 91 (in force from 23 January 2025, no end date or later version archived). Verify authentic publication and the particular actor and site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Under Art. 92, the inadmissibility grounds of the first paragraph and the e-loket submission under Art. 90 are separate rules not stated here.","Item 4° refers to DABM art. 4.3.2, § 2bis. In the archived DABM, the art. 4.3.2 version in force from 20 August 2026 concerns plans and programmes and has no § 2bis; the archived project-m.e.r. text with § 2bis carries a placeholder start (3000-01-01). Which activities now require a project-m.e.r. screening note for item 4° is therefore unknown from the archive; the implementing MER rules were not checked.","Soil Decree art. 57 (version 1505128, from 6 December 2026) also applies art. 47bis, § 1, § 2 and § 3, first to fifth paragraphs, to limited projects; a decision that a project-MER must be drawn up makes the limited project inadmissible by operation of law. Art. 47bis was not checked for this record.","The contents of Soil Decree arts. 10, 21 and 72 and VLAREBO art. 48, to which items 6° a) and b) to d) refer, are not restated here.","LR5 improvement 2026-12-16: completed the action with Art. 91, 6° b) to i) and 7° from the archived passage p-398fe70d0ab612ccdf17f22b, removed the stale limitation that the full article remained to be checked, added the Soil Decree art. 56 scope, the Art. 92 incompleteness consequence, the 6 December 2026 Soil Decree art. 57 version and the unknown status of the DABM art. 4.3.2, § 2bis cross-reference."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO art. 91, which holds the content list. An earlier version may have applied before this date. The rule of Soil Decree art. 57 on a project-MER, named in the conditions, applies only from 6 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-environmental-enforcement-government-decree-2025-05-23 p-14e01bf6b56e7d02f3cf6193 (cited by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§5. Binnen een vervaltermijn van negentig dagen na het instellen van het beroep conform paragraaf 1, tweede lid, neemt de Vlaamse minister, bevoegd voor omgeving, een beslissing over het beroep en in voorkomend geval een nieuwe bestuurlijke herstelbeslissing.
De Vlaamse minister, bevoegd voor omgeving, kan ook een beslissing nemen over de dwangsommen die eventueel op grond van de bestreden beslissing al verbeurd zijn.
Als het ingestelde beroep betrekking heeft op publieke herstelmaatregelen voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening worden beschermd, wint de Vlaamse minister, bevoegd voor omgeving, het advies in van de Vlaamse Herstelraad, vermeld in artikel 16. Het advies onderzoekt of de publieke herstelmaatregelen overeenstemmen met de vereisten, vermeld in artikel 48 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en de algemene beleidslijnen van herstel, vermeld in artikel 76 van het voormelde decreet. Het advies is niet bindend. Indien het advies niet wordt verleend binnen vijfenveertig dagen na de betekening van de adviesaanvraag, kan aan de adviesvereiste worden voorbijgegaan.
De Vlaamse minister, bevoegd voor omgeving, kan de beslissingstermijn, vermeld in het eerste lid, eenmalig verlengen met zestig dagen, op voorwaarde dat de beroepsindiener van die termijnverlenging op de hoogte wordt gebracht met een kennisgeving die verzonden wordt binnen de initiële termijn van negentig dagen.
De termijn van negentig dagen is geschorst vanaf de adviesaanvraag, vermeld in het derde lid, tot de dag dat het advies wordt verleend of tot de termijn voor het verlenen van advies is verstreken.
Als de Vlaamse minister, bevoegd voor omgeving, niet tijdig beslist over het beroep of als de kennisgeving van een termijnverlenging niet tijdig wordt gedaan, vervalt de herstelbeslissing. Degene aan wie het bestuurlijk herstelbevel is opgelegd en de herstelinstantie die de bestreden bestuurlijke herstelbeslissing heeft genomen, worden schriftelijk op de hoogte gebracht van het verval.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c5086fa5552281050bb9fa48 (cited by lk-83889b1a-6610-4bd7-8272-b6e37465eeba)

```text
§6. De beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, worden binnen tien dagen na de datum van de beslissing, vermeld in paragraaf 5, eerste, tweede en vierde lid, met een beveiligde zending op de hoogte gebracht van die beslissing.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9d6bac7e968f55fcce40a0da (context by lk-83889b1a-6610-4bd7-8272-b6e37465eeba)

```text
ART 15. (vanaf 2026-04-01)
De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de regels en de forfaitaire bedragen, vermeld in bijlage 4, die bij dit besluit is gevoegd.
Als de Vlaamse Regering regels en forfaitaire bedragen bepaalt voor de monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, voor de publieke schade aan door milieuvoorschriften beschermde belangen, worden die regels en forfaitaire bedragen opgenomen in een bijlage bij dit besluit, met een omschrijving van de specifieke publieke schade waarop zij van toepassing zijn.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-819b763c1ff82934c55f0c70 (cited by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§4. Bij een ontvankelijk beroep als vermeld in paragraaf 2, 2°, geeft het departement binnen vijfenveertig dagen vanaf de datum van de kennisgeving van de ontvankelijkheid, vermeld in paragraaf 2, 2°, een advies over het beroep, dat onmiddellijk aan de Vlaamse minister, bevoegd voor omgeving, bezorgd wordt.
In het geval, vermeld in paragraaf 3, tweede lid, begint de termijn, vermeld in het eerste lid, pas te lopen de dag nadat het departement het integrale dossier van de herstelinstantie heeft ontvangen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ce6793b8698d91cad06208b5 (context by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§3. De behandelende overheid, vermeld in paragraaf 1, brengt de verzoeker zo snel mogelijk en in elk geval binnen zestig dagen na de kennisgeving van een handhavingsverzoek met een beveiligde zending op de hoogte van haar beslissing.
Zolang niet definitief is beslist over een eerder handhavingsverzoek voor dezelfde schade, kan de verzoeker geen nieuw handhavingsverzoek voor dezelfde schade indienen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-391f553c98ca2eb8f841d157 (cited by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
ART 14. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c761ede7bd4616f2e73087bc (context by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de Vlaamse minister, bevoegd voor omgeving, conform artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
Het beroep schorst de bestuurlijke herstelbeslissingen met uitzondering van de daarin opgelegde inperkende maatregelen en met uitzondering van de beslissingen van bestuursdwang buiten de context van een bestuurlijk herstelbevel zoals vermeld in artikel 52, tweede lid van het KVH.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de Vlaamse minister, bevoegd voor omgeving, op het adres van het departement. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het derde lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
De beroepsindiener kan met een beveiligde zending gevraagd worden om het beroepschrift dat niet voldoet aan de voorwaarden uit het derde lid, te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

### flemish-enforcement-framework-decree-2023-codex p-0da898db09cdc81e9979bea8 (context by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
```

### flemish-enforcement-framework-decree-2023-codex p-651b21429096b56b45b8d572 (cited by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
```

### flemish-enforcement-framework-decree-2023-codex p-b7a13fbea9f4d273a499f72c (context by lk-83889b1a-6610-4bd7-8272-b6e37465eeba, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-548a34ad5d3120a2ee3a649a (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
§2. De volgende personeelsleden kunnen toezichthouders zijn als vermeld in artikel 8, §2, eerste lid, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die bevoegd zijn voor omgevingshandhaving:
1° de personeelsleden van het departement;
2° de personeelsleden van het Agentschap voor Natuur en Bos;
3° de personeelsleden van de Openbare Vlaamse Afvalstoffenmaatschappij;
4° de personeelsleden van het Vlaams Energie- en Klimaatagentschap;
5° de personeelsleden van de Vlaamse Milieumaatschappij;
6° de personeelsleden van de Vlaamse Landmaatschappij;
7° de personeelsleden van het Departement Zorg;
8° de personeelsleden van het Agentschap Wegen en Verkeer;
9° de personeelsleden van het Departement Mobiliteit en Openbare Werken;
10° de personeelsleden van het Agentschap voor Maritieme Dienstverlening en Kust;
11° de personeelsleden van het agentschap De Vlaamse Waterweg nv.
De personeelsleden, vermeld in het eerste lid, worden aangesteld door de leidend ambtenaar van hun entiteit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-cbfc212d3baa59eb8e754aae (cited by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
§3. Onder de personeelsleden, vermeld in §2, kan de leidend ambtenaar van hun entiteit, rekening houdend met de taken van de entiteit, categorieën van toezichthouders aanstellen waarvan de toezichts- en opsporingsopdracht op de volgende wijze wordt beperkt:
1° ze kan worden beperkt tot een of meer van de volgende bevoegdheidspakketten:
a) de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
b) de handhaving van de milieubeheerregelgeving;
c) de handhaving van de milieuhygiëneregelgeving;
d) de handhaving van milieuvoorschriften voor geluid;
2° ze kan worden beperkt tot toezichthouders zonder hoedanigheid van agent van gerechtelijke politie.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1698f167eae7aac6f3de50cc (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
§4. De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3°, 4°, 5°, 7° en 8°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn niet bevoegd voor het toezicht en de opsporing betreffende milieuvoorschriften voor inrichtingen die conform de indelingslijst zijn ingedeeld als inrichtingen van klasse 1.
In afwijking van het eerste lid kunnen de toezichthouders, bevoegd voor omgevingshandhaving, vermeld in het eerste lid, ook voor inrichtingen van klasse 1 vaststellingen verrichten op basis van zintuiglijke waarneming en kunnen ze zaken onderzoeken conform artikel 15 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 met inbegrip van het betredingsrecht, vermeld in artikel 18 van het voormelde decreet, dat voor die vaststellingen en onderzoeken nodig is.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (cited by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-36cb6dd20526b411b2997663 (cited by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
§1. In dit artikel wordt verstaan onder milieubeheerregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 2°, 3°, 4°, 5°/1, 7°, 9°, 11°, 12°, 14°, 15°, 16°, 17°bis, 19°, 21°, 22°, van het decreet van 5 april 1995, artikel 12 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en de regelgeving, vermeld in artikel 3, 1°, 2°, 5°, 8°, 13°, 22° en 24°, van dit besluit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-dcd7dad47800ba41b337a4bc (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
ART 9. (vanaf 2026-04-01)
In geval van een incident of ongeval dat de mens of het leefmilieu aanzienlijk beïnvloedt in een GPBV-installatie of in een installatie die organische oplosmiddelen gebruikt als vermeld in rubriek 59 van de indelingslijst, leggen de bevoegde toezichthouders of herstelinstanties de persoon die verantwoordelijk is voor het aanzienlijke risico, alle passende aanvullende maatregelen op die nodig zijn om de gevolgen voor de mens of het leefmilieu te beperken en om verdere mogelijke ongevallen en incidenten te voorkomen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7cbe20897bfbece1a8e09a80 (cited by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4e7edad199579e18abe6860c (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-79e9030d6358a574e5425159 (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
16 06 35 niet onder 16 06 23, 16 06 25, 16 06 27, 16 06 29, 16 06 31 of 16 06 33 vallend afval van de vervaardiging van batterijen”;
4° de code 19 02 11* wordt opgeheven;
5° vóór de code 19 02 99 worden de volgende codes ingevoegd:
“19 02 12* vaste zouten en oplossingen die zware metalen van de recycling van batterijen bevatten
19 02 13* overig afval dat gevaarlijke stoffen bevat”;
6° tussen de code 19 13 08 en hoofdstuk 20 worden de volgende codes ingevoegd:
“19 14 tussenfracties van de thermische en/of mechanische bewerking van afgedankte batterijen en van afval van de vervaardiging van batterijen
19 14 01* tussenfractie van de thermische en/of mechanische bewerking van afgedankte lood-zuurbatterijen en van afval van de vervaardiging van lood-zuurbatterijen die een mengsel van elektrodemateriaal bevat
19 14 02* tussenfractie van de thermische en/of mechanische bewerking van afgedankte lithiumbatterijen en van afval van de vervaardiging van lithiumbatterijen die een mengsel van elektrodemateriaal bevat
19 14 03* tussenfractie van de thermische en/of mechanische bewerking van afgedankte nikkelbatterijen en van afval van de vervaardiging van nikkelbatterijen die een mengsel van elektrodemateriaal bevat
19 14 04* tussenfractie van de thermische en/of mechanische bewerking van afgedankte alkalinebatterijen en van afval van de vervaardiging van alkalinebatterijen die een mengsel van elektrodemateriaal bevat
19 14 05* tussenfractie van de thermische en/of mechanische bewerking van afgedankte zinkbatterijen en van afval van de vervaardiging van zinkbatterijen die een mengsel van elektrodemateriaal bevat
19 14 06* tussenfractie van de thermische en/of mechanische bewerking van afgedankte natriumbatterijen en van afval van de vervaardiging van natriumbatterijen die een mengsel van elektrodemateriaal bevat
19 14 07* niet onder 19 14 01-19 14 06 vallende tussenfractie van de thermische en/of mechanische bewerking van afgedankte batterijen en van afval van de vervaardiging van batterijen die een mengsel van elektrodemateriaal bevat
19 14 08 metaallegeringen van de recycling van afgedankte batterijen (in massieve vorm)”;
7° de codes 20 01 33* en 20 01 34 worden opgeheven;
8° tussen de code 20 01 41 en de code 20 01 99 worden de volgende codes ingevoegd:
“20 01 42* onder 16 06 01-16 06 04, 16 06 08-16 06 11 of 16 06 14 vermelde afgedankte batterijen en gemengde afgedankte batterijen met die afgedankte batterijen en ook batterijen onder 16 06 07
20 01 43* onder 16 06 07 vermelde afgedankte lithiumbatterijen
20 01 44 niet onder 20 01 42 en 20 01 43 vallende afgedankte batterijen”.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-6c962169505f2cd2d3e43e78 (cited by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
ART 25. (vanaf 2026-07-23)
In artikel 2, 8° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt de zinsnede “tot en met 32°,” vervangen door de zinsnede “tot en met 34°,”.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-8d5063b5080b0cabee414c8e (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
ART 26. (vanaf 2026-07-23)
In artikel 3, van hetzelfde besluit, wordt een punt 33° en 34° toegevoegd, die luiden als volgt:
“33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG;”.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9d98b1883b38203f0524dcd2 (cited by lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§3. De Vlaamse minister, bevoegd voor omgeving, en het departement nemen kennis van het hersteldossier via het maatregelenregister.
In geval van technische onmogelijkheid wordt de herstelinstantie die de herstelbeslissing heeft genomen, verzocht het hersteldossier integraal over te maken aan het departement binnen de termijn die het departement bepaalt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-11ce53f04c9226d4540ca20d (cited by lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7)

```text
§2. Het departement onderzoekt het beroep, vermeld in paragraaf 1, op zijn ontvankelijkheid:
1° als het beroep onontvankelijk is, brengt het departement de beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, daarvan met een beveiligde zending op de hoogte binnen veertien dagen nadat het beroep is ontvangen. In dat geval is de procedure voor het niet-ontvankelijk bevonden beroep daarmee beëindigd;
2° als het beroep ontvankelijk wordt bevonden, brengt het departement de beroepsindiener, de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen daarvan gelijktijdig met een beveiligde zending op de hoogte binnen veertien dagen nadat het beroep is ontvangen.
```

### flemish-permit-decree-2014 p-988dc4c72408495f3856d134 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het beroep wordt op straffe van onontvankelijkheid ingesteld binnen een termijn van dertig dagen die ingaat:
1° de dag na de datum van de betekening van de bestreden beslissing voor die personen of instanties aan wie de beslissing betekend wordt;
2° de dag na het verstrijken van de beslissingstermijn als de omgevingsvergunning in eerste administratieve aanleg stilzwijgend geweigerd wordt;
3° de dag na de eerste dag van de aanplakking van de bestreden beslissing in de overige gevallen.
```

### flemish-permit-decree-2014 p-e94f33cee78e11eff55837ee (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de betekening van de beslissing in laatste administratieve aanleg.
In afwijking van het eerste lid werkt het beroep niet schorsend ten aanzien van:
1° de vergunning voor de verdere exploitatie van een ingedeelde inrichting of activiteit waarvoor ten minste twaalf maanden voor de einddatum van de omgevingsvergunning een vergunningsaanvraag is ingediend;
2° de vergunning voor de exploitatie na een proefperiode als vermeld in artikel 69;
3° de vergunning voor de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst.
```

### flemish-permit-decree-2014 p-09737c60d8985ff9d9cdce5a (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het resultaat van het onderzoek, vermeld in artikel 57, wordt aan de beroepsindiener binnen een termijn van dertig dagen die ingaat de dag na de datum van de verzending van het beroepschrift per beveiligde zending meegedeeld.
De onvolledigheid of onontvankelijkheid heeft van rechtswege de stopzetting van de beroepsprocedure tot gevolg. De beslissing wordt ter kennis gebracht van:
1° de beroepsindiener;
2° de vergunningsaanvrager;
3° de deputatie als die in eerste administratieve aanleg de beslissing heeft genomen;
4° het college van burgemeester en schepenen.
```

### flemish-permit-decree-2014 p-b61ad2b39abea164f53e6f87 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
De Vlaamse Regering bepaalt de nadere regels voor de procedure in laatste administratieve aanleg.
```

### flemish-permit-decree-2014 p-07e8b00b06f43ccf494c63df (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
§ 1. De bevoegde overheid kan voor de exploitatie van een ingedeelde inrichting of activiteit van een project waarvoor geen vergunningsplichtige stedenbouwkundige handeling is vereist, een omgevingsvergunning op proef verlenen voor minimaal zes maanden en ten hoogste twee jaar om na te gaan of de exploitatie na de proefperiode verder aanvaardbaar is voor de mens en het milieu.
```

### flemish-permit-decree-2014 p-5d23a5c972c481915d0e78b4 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
§ 2. Voor het verstrijken van de proefperiode neemt de vergunningverlenende overheid een beslissing over de verdere exploitatie van de ingedeelde inrichting of activiteit.
Als de bevoegde overheid, vermeld in artikel 15, geen beslissing neemt voor het verstrijken van de proefperiode, wordt de omgevingsvergunning geacht te zijn geweigerd.
Als de bevoegde overheid, vermeld in artikel 52, geen beslissing neemt voor het verstrijken van de proefperiode van een door haar verleende omgevingsvergunning op proef, wordt de bestreden beslissing uit eerste administratieve aanleg als definitief beschouwd.
```

### flemish-permit-decree-2014 p-508718e4e83049cacb0e6dc4 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen deze beslissing beroep instellen bij de Vlaamse Regering.
Het beroep schorst de beslissing.
De Vlaamse Regering neemt een beslissing over het ingestelde beroep binnen een termijn van honderdtwintig dagen die ingaat, ofwel vanaf de dag na de datum dat de vergunninghouder of de exploitant op de hoogte wordt gebracht dat zijn beroep ontvankelijk en volledig is, ofwel bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop het beroep werd ingediend.
Als geen beslissing is genomen binnen de in het derde lid vastgestelde termijn wordt het beroep geacht te zijn ingewilligd en vervalt de bestreden beslissing.
```

### flemish-permit-decree-2014 p-7ad986d151cb9ef15f2fa0c9 (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
Een aanvraag van een milieuvergunning of een erkenning, een mededeling van een kleine verandering, een melding van een derdeklasse-inrichting, een overname of een verzoek tot verlenging overeenkomstig artikel 45ter, § 3, van het decreet van 28 juni 1985 betreffende de milieuvergunning, ingediend met toepassing van het decreet van 28 juni 1985 betreffende de milieuvergunning voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend.
Hetzelfde geldt voor de procedures tot aanvulling, wijziging of afwijking van milieuvoorwaarden, schorsing of opheffing van de vergunning en inzake genetisch gemodificeerde of pathogene organismen.
De vergunningverlenende overheid kan beslissen om de vergunning voor onbepaalde duur te verlenen. De vergunningen die voor onbepaalde duur worden verleend, vermelden de geactualiseerde vergunningssituatie. De bijzondere milieuvoorwaarden die als gevolg van hun tijdelijk karakter, van een veranderde exploitatie of van enige wettelijke of reglementaire bepaling geen uitwerking meer hebben, worden in de geactualiseerde vergunningssituatie niet vermeld. De bevoegde overheid bezorgt de voormelde vergunningen aan de afdeling Milieu, bevoegd voor omgevingsvergunning. De Vlaamse Regering kan hierover verdere regels vaststellen.
Artikel 18, tweede lid, en artikel 106 zijn niet van toepassing voor aspecten van exploitatie van ingedeelde inrichtingen en activiteiten waarvoor voor de datum van inwerkingtreding van het decreet een melding voor een derde klasse inrichting is gebeurd of een milieuvergunningsaanvraag werd ingediend waarvoor nog geen definitieve beslissing werd genomen of waarvoor een milieuvergunning werd of wordt verleend.
```

### flemish-permit-decree-2014 p-dca1b2815edacbcc05be24f1 (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
Een aanvraag voor een stedenbouwkundige vergunning of een verkavelingsvergunning, gedaan met toepassing van titel IV, hoofdstuk 7, van de VCRO, die is ingediend voor de datum van de inwerkingtreding van dit decreet, wordt behandeld op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend.
Als een melding voor de datum van de inwerkingtreding van dit decreet verricht werd met toepassing van artikel 4.2.2 van de VCRO, wordt de melding behandeld overeenkomstig de bepalingen die geldig waren op het tijdstip waarop de melding werd ingediend.
Tot de datum van inwerkingtreding van het decreet betreffende de organisatie en de rechtspleging van sommige Vlaamse bestuursrechtcolleges zijn de bepalingen van afdeling 2, 3, 5 en 6, van titel IV, hoofdstuk VIII, van de VCRO van overeenkomstige toepassing op de behandeling van beroepen tegen beslissingen betreffende een omgevingsvergunning, genomen in laatste administratieve aanleg.
Artikel 18, tweede lid, en artikel 106 zijn niet van toepassing voor aspecten van stedenbouwkundige handelingen waarvoor voor de datum van inwerkingtreding van het decreet de melding is gebeurd of een vergunningsaanvraag werd ingediend waarvoor nog geen definitieve beslissing werd genomen of waarvoor een stedenbouwkundige vergunning werd of wordt verleend.
```

### flemish-permit-decree-2014 p-5b6d21006e8b72d958472fe6 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
Personen die op de datum van goedkeuring van het besluit van de Vlaamse Regering waarmee de datum van inwerkingtreding wordt vastgelegd aangesteld zijn als gemeentelijke stedenbouwkundige ambtenaar en die houder zijn van een diploma dat toegang geeft tot niveau A, B of C worden geacht als gemeentelijke omgevingsambtenaar te zijn aangewezen.
Het eerste lid is eveneens van toepassing als het personen betreft die zijn aangesteld in toepassing van artikel 15 en 18 van het besluit van de Vlaamse Regering van 19 mei 2000 tot vaststelling van de voorwaarden waaraan personen moeten voldoen om als ambtenaar van ruimtelijke ordening te kunnen worden aangesteld.
```

### flemish-permit-decree-2014 p-516d783deee75cd5865ea7a7 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
§ 1. Dit decreet treedt in werking op 23 februari 2017, met uitzondering van:
1° artikel 2, dat al in werking is getreden met toepassing van artikel 3 van het besluit van de Vlaamse Regering van 13 februari 2015 tot aanwijzing van de Vlaamse en provinciale projecten ter uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° artikel 9, 10 en 16 die uitwerking hebben vanaf 28 november 2016;
3° artikel 204 tot en met 206, die in werking treden op 1 januari 2018;
4° paragraaf 2 en 3 die in werking treden op 1 februari 2017.
```

### flemish-permit-decree-2014 p-16d2c2f27dca92e43d4f91c3 (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3.
Er wordt evenwel gebruikgemaakt van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het DABM, zoals deze zal gelden op 23 februari 2017.
De bepalingen van het eerste en tweede lid gelden ook voor de procedures tot bijstelling of afwijking van de milieuvoorwaarden, schorsing of opheffing van de vergunning en inzake genetisch gemodificeerde of pathogene organismen.
Vergunningen die worden verleend op basis van aanvragen gedaan vanaf 23 februari 2017 die behandeld worden op grond van de procedureregels die geldig waren op 22 februari 2017, gelden voor onbepaalde duur. In afwijking op de onbepaalde duur kan de bevoegde overheid beslissen een vergunning geheel of gedeeltelijk voor een bepaalde duur te verlenen in de gevallen, vermeld in artikel 68.
De verplichtingen, vermeld in artikel 387, derde lid, zijn van overeenkomstige toepassing. De Vlaamse Regering kan hierover verdere regels vaststellen.
Procedures in beroepen tegen uitdrukkelijke of stilzwijgende beslissingen worden behandeld op grond van de procedureregels die van toepassing waren in eerste administratieve aanleg.
```

### flemish-permit-decree-2014 p-3f5632c1a861164362d93bde (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
§ 3. Het college van burgemeester en schepenen kan slechts gebruikmaken van de mogelijkheid om aanvragen, meldingen, verzoeken of initiatieven te behandelen op grond van de bepalingen die geldig waren op 22 februari 2017, als vermeld in paragraaf 2, als de bevoegde ministers hiervan akte hebben genomen.
Het verzoek tot aktename, vermeld in het eerste lid, wordt behandeld als volgt:
1° het college van burgemeester en schepenen deelt, op straffe van onontvankelijkheid, uiterlijk op 14 februari 2017, haar beslissing tot toepassing van de mogelijkheid, vermeld in paragraaf 1, mee aan het Departement Ruimtelijke Ordening, Woonbeleid en Onroerend Erfgoed, met een aangetekend schrijven;
2° het college van burgemeester en schepenen vermeldt in haar beslissing tot wanneer zij de bepalingen die geldig waren op 22 februari 2017 wenst toe te passen, met als uiterste datum 1 juni 2017;
3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor Leefmilieu, nemen gezamenlijk akte van deze mededeling.
```

### flemish-permit-decree-2014 p-38d8c4cb6ea122069933fd04 (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
§ 4. Aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 1 juni 2017 tot en met 31 december 2017, worden van rechtswege behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat:
1° het college van burgemeester en schepenen de bevoegde overheid is;
2° het college van burgemeester en schepenen besloten heeft toepassing te maken van de mogelijkheid, vermeld in paragraaf 2, eerste lid, tot 1 juni 2017;
3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gezamenlijk akte hebben genomen van de beslissing, vermeld in punt 2°.
De bepalingen van paragraaf 2, tweede tot en met zesde lid, zijn van toepassing.
```

### flemish-permit-decree-2014 p-5b0992b1444f9bee9e2e1b59 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad, lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
§ 1. Milieueffectrapportages over projecten waarvoor de kennisgeving, vermeld in artikel 4.3.4, § 2, van het DABM, ter beschikking is gesteld van de administratie die bevoegd is voor milieueffectrapportage, vóór de datum van de inwerkingtreding van dit decreet, worden uitgevoerd overeenkomstig de procedure die van toepassing was op de datum van de terbeschikkingstelling van de kennisgeving.
```

### flemish-permit-government-decree-2015 p-83c67ba6d43ea239a9150349 (context by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over een ingesteld beroep wordt bekendgemaakt conform titel 3, hoofdstuk 9, afdeling 3.
```

### flemish-permit-government-decree-2015 p-2ea842eab46bdcc3baf1bc11 (cited by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over de vergunningsaanvraag, genomen conform artikel 46 van het decreet van 25 april 2014, bevat ten minste de gegevens, vermeld in titel 3, hoofdstuk 9, afdeling 1, van dit besluit.
Als de bevoegde overheid tijdens de vereenvoudigde vergunningsprocedure vaststelt dat de gewone vergunningsprocedure van toepassing is, wordt de procedure stopgezet. Tegen de stopzetting van de procedure is geen administratief beroep mogelijk. De vergunningsaanvrager wordt van de stopzetting op de hoogte gebracht en is er toe gehouden een vergunningsaanvraag in te dienen conform de gewone vergunningsprocedure.
```

### flemish-permit-government-decree-2015 p-3b8bd9b46aa3b76dba20ca20 (context by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over de vergunningsaanvraag wordt bekendgemaakt conform titel 3, hoofdstuk 9, afdeling 3.
```

### flemish-permit-government-decree-2015 p-b9a945997945e87050914a05 (context by lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
...
```

### flemish-permit-government-decree-2015 p-be8f8f533b4e45a3610d7337 (cited by lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :
1° artikel 3, 4, 5, 39, 40, 141 tot en met 146, die uitwerking hebben vanaf 28 november 2016;
2° artikel 24, § 4, dat in werking treedt op 15 mei 2017;
3° artikel 173, dat in werking treedt op 1 januari 2018.
```

### flemish-permit-government-decree-2015 p-7ebf1380a80dfd92b7d97ffd (context by lk-080d82a9-833a-4715-8a10-2d88d13eda66, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-35c4413d-847c-464d-8778-ab117cc303c7, lk-6645c996-0e5a-4644-8094-ac2d6e36945d, lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-permit-government-decree-2015 p-6f225306456045a321d9def3 (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De aanvraag wordt ingediend bij de overheid die bevoegd is conform artikel 15 van het decreet van 25 april 2014.
```

### flemish-permit-government-decree-2015 p-15669fa538a338555791d202 (cited by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

```text
De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot.
De volgende veranderingen van de exploitatie van een ingedeelde inrichting of activiteit worden in elk geval geacht een betekenisvol bijkomend risico voor de mens of het milieu in te houden of de hinder significant te vergroten :
1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;
2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;
3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;
4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst.
```

### flemish-permit-government-decree-2015 p-5d6a793a0a30eb1b8fd9f09b (cited by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684, lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

```text
Als een openbaar onderzoek moet worden gehouden, duurt dat onderzoek dertig dagen en begint het binnen de periode van tien dagen :
1° na de datum waarop de vergunningsaanvraag ontvankelijk en volledig is verklaard in geval van een eerste openbaar onderzoek in eerste aanleg;
2° in voorkomend geval, na de datum van de beslissing van de bevoegde overheid om een openbaar onderzoek te organiseren naar aanleiding van de toepassing van een administratieve lus of een wijziging van de vergunningsaanvraag.
Bij gebrek aan een ontvankelijk- en volledigverklaring begint de termijn van tien dagen, vermeld in het eerste lid, 1°, te lopen op de veertigste dag na de indiening van de vergunningsaanvraag.
De vergunningsaanvraag wordt bekendgemaakt door :
1° de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 20;
2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 21;
3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;
4° in voorkomend geval, de individuele kennisgeving, conform artikel 23;
5° de analoge of digitale terinzagelegging van de vergunningsaanvraag in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 24;
6° in voorkomend geval, een informatievergadering, conform artikel 25.
In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :
1° de publicatie op de website van de bevoegde overheid, conform artikel 21;
2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;
3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :
a) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;
b) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;
4° in voorkomend geval, een informatievergadering, conform artikel 25.
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De gewestelijke omgevingsambtenaar is in eerste administratieve aanleg bevoegd om een beslissing te nemen over de volgende vergunningsaanvragen :
1° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de vereenvoudigde vergunningsprocedure;
2° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de gewone procedure en het advies van de gewestelijke omgevingsvergunningscommissie in de desbetreffende aanleg niet hoeft te worden gevraagd.
De gewestelijke omgevingsambtenaar is bevoegd om een beslissing te nemen over beroepen tegen beslissingen over vergunningsaanvragen, waarvoor de deputatie in eerste administratieve aanleg bevoegd is, als de aanvragen behandeld zijn conform de vereenvoudigde vergunningsprocedure.
In procedures waarvoor de beslissingsbevoegdheid zich op gewestelijk niveau situeert, is de gewestelijke omgevingsambtenaar gemachtigd om:
1° te beslissen over de toepassing van:
a) de administratieve lus, vermeld in artikel 13 van het decreet van 25 april 2014;
b) het toestaan van wijzigingen aan de vergunningsaanvraag, vermeld in artikel 30, 45 en 64 van het decreet van 25 april 2014;
2° het vergunningsbesluit aan te passen conform artikel 79 van het decreet van 25 april 2014.
De regeling, vermeld in het eerste, tweede en derde lid, houdt niet in dat de Vlaamse Regering de mogelijkheid om beslissingen te nemen, verliest.
```

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :
1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :
a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;
b) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;
c) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;
d) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;
e) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM.
2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;
3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;
4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan.
```

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De vereenvoudigde vergunningsprocedure is van toepassing op :
1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :
a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;
b) de handelingen hebben geen betrekking op :
1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;
ii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;
iii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;
2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;
3) uitgevoerd buiten industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;
ii) het verbouwen van kleinere gebouwen en constructies waardoor die dezelfde oppervlakte bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 500 vierkante meter;
4) uitgevoerd buiten een industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;
ii) het verbouwen van kleinere gebouwen of constructies waardoor die een brutovolume van meer dan 3000 kubieke meter bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 3000 kubieke meter;
5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :
i) het ontbossen;
ii) het aanmerkelijk wijzigen van het reliëf van de bodem;
iii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;
```

### flemish-permit-government-decree-2015 p-387ffbe2e5bac6820dc98615 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
6
Wat is de afstand van het nieuwe gebouw tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 5 meter bedragen.
m
7
Wat is de afstand van het nieuwe gebouw tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 30 meter bedragen.
m
8
Tot welke klasse behoort het gebouw op basis van de brandbelasting voor industriegebouwen?
Deze informatie is belangrijk in het kader van de brandwetgeving. Voor industriegebouwen is niet de hoogte van het gebouw bepalend, maar wel de brandbelasting per m², uitgedrukt in MJ/m², zoals bepaald in het koninklijk besluit van 7 juli 1994. Enkel gebouwen van klasse A mogen gemeld worden.
klasse A. De brandbelasting bedraagt minder dan 350 MJ/m².
klasse B. De brandbelasting bedraagt tussen 350 MJ/m² en 900 MJ/m².
klasse C. De brandbelasting bedraagt meer dan 900 MJ/m².
9
Ligt het nieuw gebouw volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw?
Nee. Het gebouw mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-2c20d1af119d7e54a2d30c57 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B38 Melding bijgebouwen aangebouwd aan de woning
1
Vul dit addendum in voor elk bijgebouw waarop de melding betrekking heeft.
2
Wat is het nummer van het bijgebouw op de plannen?
3
Heeft de melding betrekking op stabiliteitswerken?
Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
Ja
Nee
4
Waar ligt het bijgebouw?
zijtuin
achtertuin
5
Vul de gegevens van het bijgebouw in.
Grondoppervlakte nieuw aangebouwd bijgebouw
m²
```

### flemish-permit-government-decree-2015 p-1561599049d9d0fc5405ceaf (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
grondoppervlakte bestaande aangebouwde bijgebouwen
m²
volume
m³
hoogste kroonlijsthoogte
m
hoogste nokhoogte
m
afstand tot de dichtstbijzijnde perceelsgrens
m
```

### flemish-permit-government-decree-2015 p-e387591e5451cc6cfed60198 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B39 Melding: ondergeschikte wooneenheid
1
Heeft de melding betrekking op stabiliteitswerken?
Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
Ja
Nee
2
Waarop heeft de melding betrekking?
zorgwoning in bestaande woning
zorgwoning in bestaand losstaand bijgebouw
zorgwoning in nieuw te plaatsen tijdelijke, verplaatsbare constructie
tijdelijk huisvesten van hetzij asielzoekers en vluchtelingen, hetzij burgers van wie de woning onbewoonbaar is geworden door onvoorziene omstandigheden
3
Wat is de brutovloeroppervlakte van de ondergeschikte wooneenheid (eventuele gemeenschappelijke delen niet meegerekend)?
m²
4
Als de ondergeschikte wooneenheid wordt voorzien in een bestaande woning, wat is dan de brutovloeroppervlakte van de totale woning ?
m²
```

### flemish-permit-government-decree-2015 p-3ca90a8678e074425480184e (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B40 Units
1
Waarop heeft de aanvraag betrekking?
een te verbouwen unit in een gebouw. Kruis aan wat van toepassing is.
De bestaande unit behoudt dezelfde afmetingen.
De bestaande unit wordt vergroot.
De bestaande unit wordt verkleind.
De bestaande unit wordt gesplitst.
Verbouwen van meerdere units in een gebouw. Kruis aan wat van toepassing is.
Samenvoegen van twee of meer units.
Herverdelen van bestaande units.
Toevoegen van een of meer nieuwe units.
2
Geef de bestaande, bij de werken betrokken unitnummers en hun hoofdfunctie.
Mogelijke hoofdfuncties zijn wonen, detailhandel (winkel), dancing, restaurant en café, kantoorfunctie, dienstverlening en vrije beroepen, land- en tuinbouw in de ruime zin, industrie en bedrijvigheid, dagrecreatie, met inbegrip van sport, verblijfsrecreatie, gemeenschapsvoorzieningen en openbare nutsvoorzieningen, militaire functie.
unitnummer
bestaande hoofdfunctie
3
Geef de nieuwe, bij de werken betrokken unitnummers en hun hoofdfunctie.
unitnummer
```

### vcro-codex p-760ebb2c3759b0a98979d5ce (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Op verzoek van de onteigenende instantie wordt de afdeling Vastgoedtransacties bij de Vlaamse Belastingdienst belast met alle aankopen en onteigeningen van percelen ter uitvoering van de ruimtelijke uitvoeringsplannen.
```

### vcro-codex p-76017944172658422393ecec (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Voor de toepassing van deze titel wordt verstaan onder :
1° bestemmingsvoorschrift : een stedenbouwkundig voorschrift dat is neergelegd in :
a) een gewestplan, in welk geval het betrekking heeft op de omschrijving van de bestemmingsgebieden, in de zin van artikel 1, § 1, tweede lid, van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerpgewestplannen en gewestplannen,
b) een algemeen plan van aanleg, in welk geval het betrekking heeft op de omschrijving van de algemene bestemming van de verschillende delen van het grondgebied voor bewoning, nijverheid, landbouw of enig ander gebruik,
c) een bijzonder plan van aanleg, in welk geval het betrekking heeft op de omschrijving van de gedetailleerde bestemming van de verschillende delen van het grondgebied voor bewoning, nijverheid, landbouw of enig ander gebruik,
d) een ruimtelijk uitvoeringsplan, in welk geval het betrekking heeft op de omschrijving van de bestemming van een gebied overeenkomstig artikel 2.2.5, § 1, eerste lid, 3°;
e) het herkenbare onderdeel van een projectbesluit dat geldt als ruimtelijk uitvoeringsplan, in welk geval het betrekking heeft op de omschrijving van de bestemming van een gebied conform artikel 2.2.5, § 1, eerste lid, 3°;
2° bouwvolume : het bruto-bouwvolume van een constructie en haar fysisch aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw, zoals een aangebouwde garage, veranda of berging, gemeten met inbegrip van buitenmuren en dak, en met uitsluiting van het volume van de gebruikelijke onderkeldering onder het maaiveld;
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
4° gebouwencomplex : een functioneel geheel bestaande uit fysiek niet met elkaar verbonden gebouwen;
5° handelingen van algemeen belang : door de Vlaamse Regering aangewezen handelingen die betrekking hebben op openbare infrastructuur of openbare wegen, nutsvoorzieningen, infrastructuur op het grondgebied van meerdere gemeenten of infrastructuur ten behoeve of ten bate van de uitoefening van een openbare dienst;
6° herbouwen : een constructie volledig afbreken, of méér dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
7° hoofdzakelijk vergund : een vergunningstoestand, waarbij voor de omgevingsvergunning voor stedenbouwkundige handelingen geldt dat:
a) bedrijven en hun constructies slechts hoofdzakelijk vergund zijn indien de voor een normale bedrijfsvoering noodzakelijke constructies vergund of vergund geacht zijn, ook wat de functie betreft,
b) overige constructies slechts hoofdzakelijk vergund zijn indien ten minste negentig procent van het bruto-bouwvolume van de constructie, gemeten met inbegrip van buitenmuren en dak, en met uitsluiting van het volume van de gebruikelijke onderkeldering onder het maaiveld en van de fysisch aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw, vergund of vergund geacht is, ook wat de functie betreft;
8° ...;
9° onderhoudswerken : werken, andere dan stabiliteitswerken, die het gebruik van een constructie voor de toekomst ongewijzigd veilig stellen door het bijwerken, herstellen of vervangen van geërodeerde of versleten materialen of onderdelen;
9°/1 publiciteitsinrichting: elk visueel middel en elke constructie, met inbegrip van alle onderdelen ervan en ongeacht het verplaatsbare of tijdelijke karakter ervan, met als doel publiciteitsboodschappen op een vaste plaats kenbaar te maken aan het publiek;
10° rechtens toegelaten bewijsmiddelen : de bewijsmiddelen, vermeld in boek 8, hoofdstuk 3, van het Burgerlijk Wetboek;
11° stabiliteitswerken : werken die betrekking hebben op de constructieve elementen van een constructie, zoals :
```

### vcro-codex p-c803303b139b81db17c3a525 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
13° ...;
14° verkavelen : een grond vrijwillig verdelen in twee of meer kavels om ten minste één van deze kavels te verkopen of te verhuren voor méér dan negen jaar, om er een recht van erfpacht of opstal op te vestigen, of om één van deze overdrachtsvormen aan te bieden, zelfs onder opschortende voorwaarde, zulks met het oog op woningbouw of de oprichting van constructies;
15° verkrot : niet voldoend aan de elementaire eisen van stabiliteit;
16° woning : een goed, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
17° zonevreemde constructie : hetzij een constructie die niet beantwoordt aan de voor het perceel geldende bestemmingsvoorschriften en die niet gelegen is binnen een minder dan vijftien jaar oude niet-vervallen verkaveling, hetzij een constructie die gelegen is in een reservatiestrook en die niet behoort tot de nutswerken waarvoor de reservatiestrook is afgebakend;
18° zorgwonen: een vorm van wonen waarbij voldaan is aan alle hiernavolgende voorwaarden:
a) in of bij een bestaande hoofdzakelijk vergunde woning wordt één ondergeschikte wooneenheid gecreëerd;
b) de ondergeschikte wooneenheid, vermeld in punt a), wordt gecreëerd met het oog op:
1) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon 65 jaar of ouder is;
2) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon die zorgbehoevend is. Een zorgbehoevende persoon is een persoon met een handicap, een persoon die in aanmerking komt voor een zorgbudget voor zwaar zorgbehoevenden, een zorgbudget voor ouderen met een zorgnood of een basisondersteuningsbudget als vermeld in artikel 4, eerste lid, 1°, 2° en 3°, van het decreet van 18 mei 2018 houdende de Vlaamse sociale bescherming, of een persoon die behoefte heeft aan ondersteuning om zich in zijn thuismilieu te kunnen handhaven. De kinderen ten laste van de zorgbehoevende persoon worden niet meegerekend bij het bepalen van het maximum van twee personen;
3) de huisvesting van de zorgverlener als de personen, vermeld in punt 1) of 2), gehuisvest blijven in de hoofdwooneenheid;
c) de eigendom, of ten minste de blote eigendom, op enerzijds de hoofdwooneenheid en anderzijds de ondergeschikte wooneenheid, vermeld in punt a), of de grond waarop die ondergeschikte wooneenheid tijdelijk wordt geplaatst, berust bij dezelfde titularis of titularissen.
```

### vcro-codex p-746cd607c17cbc81827eb641 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
§ 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter.
De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-government-decree-2015 p-a06df09c68ae91f97841662a (context by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, bepalen samen :
1° de stukken en gegevens die het uitwisselingsplatform minstens bevat;
2° de personen en instanties die toegang hebben tot de stukken en de gegevens, vermeld in punt 1° ;
3° de voorwaarden van toegang tot de stukken en de gegevens, vermeld in punt 1°. Ze kunnen daarbij in differentiatie voorzien voor de stukken, vermeld in punt 1°, waartoe de personen en instanties, vermeld in punt 2°, toegang hebben, het tijdstip waarop en de duur waarbinnen ze toegang hebben.
```

### flemish-permit-government-decree-2015 p-6c1210063c930ca66967d19e (cited by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
Als de vergunningsaanvraag of de melding digitaal wordt ingediend en de medewerking van een architect verplicht is, meldt de architect die verantwoordelijk is voor de plannen bij de aanvraag of melding, zich aan in het omgevingsloket in de hoedanigheid van architect en ondertekent hij mee de aanvraag of melding in het omgevingsloket. De architect in kwestie is ingeschreven bij de Orde van Architecten en is als zodanig opgenomen in hun databank van ingeschreven architecten.
De aanvragen of meldingen die conform het eerste lid digitaal worden medeondertekend, zijn vrijgesteld van het visum van de Orde van Architecten.
Als de architect de aanvraag digitaal ondertekent, is de medeondertekening door de aanvrager niet vereist.
```

### flemish-permit-government-decree-2015 p-d0f7bcd28a9e9c7482b62694 (context by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
De adviezen, vermeld in dit besluit, worden via het uitwisselingsplatform aangevraagd en uitgebracht.
```

### flemish-permit-government-decree-2015 p-3969f3eee05d7e7949b87027 (context by lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

```text
De gemeente stelt de tekst ter beschikking die gebruikt wordt voor de bekendmaking, vermeld in artikel 16, derde lid, 1° tot en met 4°, of vierde lid, 1° en 2°.
De tekst, vermeld in het eerste lid, bevat minstens de volgende gegevens :
1° op welke vergunningsplicht of vergunningsplichten, vermeld in artikel 5 van het decreet van 25 april 2014, de aanvraag betrekking heeft;
1/1° een beknopte omschrijving van het voorwerp van de vergunningsaanvraag;
2° de ligging van het voorwerp van de vergunningsaanvraag;
3° de naam van de aanvrager of exploitant. Als de aanvraag wordt ondertekend door een natuurlijk persoon namens een rechtspersoon, wordt alleen de naam van de rechtspersoon vermeld;
4° de overheid die bevoegd is voor de vergunningsaanvraag;
5° de overheid waarbij relevante informatie kan worden verkregen;
6° de begin- en einddatum van het openbaar onderzoek;
7° de plaats waar de vergunningsaanvraag tijdens het openbaar onderzoek ter inzage ligt;
8° de mogelijkheid om standpunten, opmerkingen en bezwaren in te dienen over de vergunningsaanvraag of, in voorkomend geval, het nog niet goedgekeurd project-MER of nog niet goedgekeurd OVR, alsook de voorwaarden en modaliteiten waaronder ze ingediend kunnen worden;
9° in voorkomend geval, de datum, het uur en de plaats van de informatievergadering;
10° in voorkomend geval, een verwijzing naar de eerder gehouden openbare onderzoeken.
```

### flemish-permit-government-decree-2015 p-695c7afd66b9b0dd91580af5 (context by lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
De gemeente stelt de tekst ter beschikking die gebruikt wordt voor de bekendmaking, vermeld in artikel 56, eerste lid, 1° tot en met 3°, en tweede lid, 1° tot en met 3°.
De tekst, vermeld in het eerste lid, bevat minstens de volgende gegevens :
1° op welke vergunningsplicht of vergunningsplichten, vermeld in artikel 5 van het decreet van 25 april 2014, de aanvraag betrekking heeft;
1/1° een beknopte omschrijving van het voorwerp van de vergunningsaanvraag;
2° de ligging van het voorwerp van de vergunningsaanvraag;
3° de naam van de aanvrager of exploitant. Als de aanvraag wordt ondertekend door een natuurlijk persoon namens een rechtspersoon, wordt alleen de naam van de rechtspersoon vermeld;
4° de overheid die de beslissing heeft genomen;
5° de plaats waar de beslissing ter inzage ligt;
6° de mogelijkheid en de modaliteiten om beroep tegen de genomen beslissing in te stellen.
```

### flemish-permit-government-decree-2015 p-2e252d849a63cdda8b62a281 (cited by lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
In geval van betwistingen over de bekendmaking stelt de gemeente of de vergunningsaanvrager de nodige verklaringen of bewijsstukken ter beschikking van het bevoegde bestuur, nadat daarom verzocht is.
```

### flemish-permit-government-decree-2015 p-5ee4640136bf77d0fc0b5724 (context by lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391)

```text
§ 1. De gemeente publiceert de tekst, vermeld in artikel 57, op haar website op een voor bekendmakingen geëigende en opvallende plaats. De gemeente kan meer gegevens op de website publiceren.
De tekst wordt gepubliceerd uiterlijk tien dagen na de datum waarop de gemeente de beslissing heeft genomen, of na de datum waarop de beslissing ter beschikking is gesteld van de gemeente. De tekst blijft minstens gedurende een periode van dertig dagen, die ingaat op de dag na de eerste dag van de publicatie, op de website staan.
```

### flemish-permit-government-decree-2015 p-c6f958634064c866f7ee5033 (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
3. Gegevens van de ingedeelde inrichting of activiteit
U vult dit onderdeel in voor de exploitatie van elke ingedeelde inrichting of activiteit waarop uw melding betrekking heeft.
3.1 Geef een korte, niet-technische omschrijving van het voorwerp van de melding in een document dat u als bijlage C1 bij dit formulier voegt.
3.2 Waar ligt de ingedeelde inrichting of activiteit, of waar is ze gepland?
Als de ingedeelde inrichting of activiteit geen adres heeft, beschrijft u de ligging in een document dat u als bijlage C2 bij dit formulier voegt. Het inrichtingsnummer hoeft u alleen in te vullen als de ingedeelde inrichting of activiteit al over een inrichtingsnummer beschikt.
straat en nummer
postnummer en gemeente
inrichtingsnummer
3.3 Kruis aan waarop de melding betrekking heeft.
de melding van een nieuwe ingedeelde inrichting of activiteit van klasse 3
de melding van een verandering van een al eerder gemelde ingedeelde inrichting of activiteit die na de verandering ingedeeld blijft als inrichting of activiteit van klasse 3
de melding van een niet-ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst
3.4 Welke indelingsrubrieken zijn van toepassing op de ingedeelde inrichting of activiteit?
Vul hiervoor de tabel, vermeld in addendum C4A, in. Voeg de tabel als bijlage C4 bij dit formulier.
3.5 Als de melding betrekking heeft op een of meer van de indelingsrubrieken en omschrijvingen uit de onderstaande tabel, voegt u de gegevens die gevraagd worden in het bijbehorende addendum, als bijlage bij dit formulier. U hoeft alleen de vragen te beantwoorden die gekenmerkt zijn met een 3.
Nummer de bijlagen zoals aangegeven in deel 8 van dit formulier.
indelingsrubriek omschrijving van de inrichting of activiteit addendum
2.2 of 2.3 of 2.4 verwerking van afvalstoffen R2A
3, behalve 3.8 lozing van afvalwater en koelwater (ander dan bemalingswater) R3
3.2 of 3.6.1 lozing van huishoudelijk afvalwater R3A
```

### flemish-permit-government-decree-2015 p-18764b6c74793145d89df5de (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
3.4 of 3.6.3 of 3.6.6 of 3.6.7 lozing van bedrijfsafvalwater R3B
3.8 lozen van bemalingswater R53B
9.8 pelsdieren R9 en R9A
20.1.6 windturbines R20.1.6
31.1 stationaire motoren R43
43 stookinstallaties R43
53.1.2°, 53.3, 53.6 of 53.8 andere grondwaterwinning dan bemalingen R53A
53.1.1°, 53.2, 53.5 bemalingen R53B
55 boringen R55
3.6 Teken het uitvoeringsplan voor de ingedeelde inrichting of activiteit volgens de richtlijnen in addendum C8B. Voeg het uitvoeringsplan als bijlage C8B bij dit formulier.
3.7 Worden er stoffen vervaardigd of gebruikt die aan autorisatie of beperkingen volgens de REACH-Verordening onderworpen zijn?
ja. Vul addendum C9 in en voeg het als bijlage C9 bij dit formulier.
nee
3.8 Vraagt u een bijstelling van de bijzondere milieuvoorwaarden uit de meldingsakte?
ja. Vul addendum Q1 in en voeg het als bijlage Q1 bij dit formulier.
nee
3.9 Vraagt u een bijstelling van de milieuvoorwaarden in afwijking van de algemene of sectorale voorwaarden van titel II van het VLAREM?
U kunt de bijstelling alleen vragen als die mogelijkheid expliciet is opgenomen in het desbetreffende artikel.
ja. Vul addendum Q2 in en voeg het als bijlage Q2 bij dit formulier.
nee
```

### flemish-permit-government-decree-2015 p-0c67ca6956ccf0d47ef6f4fd (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
4. Relevante potentiële effecten van de melding op de omgeving (mens en milieu)
4.1 Heeft het project mogelijke effecten op biodiversiteit of kan de aanvraag een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone veroorzaken, zodat een voortoets, impactscoreberekening of een passende beoordeling nodig is?
ja. Voeg de gegevens die gevraagd worden in addendum E6 als bijlage E6 bij dit formulier.
nee. Er zijn geen effecten denkbaar.
4.2 Als de melding betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit, beschrijf dan de relevante potentiële effecten van de melding op de omgeving in een document dat u als bijlage E bij dit formulier voegt.
Er kunnen relevante potentiële effecten zijn op gebied van onder meer mobiliteit, bodem, watersysteem, luchtkwaliteit, geluid en trillingen, biodiversiteit, zware ongevallen of rampen, onroerend erfgoed, ruimtelijke aspecten, gezondheid en klimaat. Mogelijk zijn er relevante cumulatieve effecten met andere projecten.
Geef ook aan welke milderende maatregelen genomen zullen worden om geen effecten te veroorzaken.
```

### flemish-permit-government-decree-2015 p-9866069a63e559d5b7a456a5 (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
U kunt hiervoor de onderstaande tabel gebruiken.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam gebruikt u dezelfde naam als in vraag 12.
Conform bijlage 5.53.1 van titel II van het VLAREM voegt u een boorverslag en putschema toe als de put al geboord is. De gegevens die hierop te vinden zijn, hoeven niet bijkomend in de tabel te worden opgenomen.
peilputten
naam: naam:
nummer op het uitvoeringsplan
(verwachte) datum aanleg
(verwachte) boorfirma
boorverslag ja nee ja nee
putschema ja nee ja nee
3 14 Voeg bij het formulier de resultaten van de debiet-, peil- en temperatuursmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere vergunningsvoorwaarden van de bestaande vergunning, of ter uitvoering van artikel 5.53.6.2.9 en artikel 5.53.6.4.5 van titel II van het VLAREM, voor zover van toepassing. De resultaten worden toegevoegd in overzichtelijke tabellen en grafieken. U hoeft deze bijlage alleen toe te voegen als die resultaten niet gerapporteerd zijn via het IMJV.
15 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?
De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid.
ja. Voeg de volgende documenten bij het formulier:
een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;
een technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven.
nee
```

### flemish-permit-government-decree-2015 p-ad48a4af4c997e9ac0b3dca8 (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
Addendum R53B Bemalingen
Voeg de gegevens als bijlage R53B bij het formulier.
U moet de volgende vragen beantwoorden:
bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;
bij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;
bij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;
bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15.
OS3 1 Vul de gegevens van de proef- en tijdelijke bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u spanningsbemaling of ander type bemaling.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
De maximale verlaging van het grondwaterpeil wordt gedefinieerd als de verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf. U geeft die weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
```

### flemish-permit-government-decree-2015 p-f502453b0b7e5f00cb55615d (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
termijn (aantal dagen)
indelingsrubriek
ook ingedeeld in 53.11
3
2 Geef aan wat er met het onttrokken grondwater, afkomstig van de proefbemaling (indelingsrubriek 53.1.1°), gebeurt.
weer in de ondergrond brengen
nuttig gebruik
lozing in oppervlaktewater of kunstmatige afvoerweg voor hemelwater. Ga naar vraag 11.
lozing in openbare riolering. Ga naar vraag 11.
Motiveer de bovenstaande keuze.
Bespreek de noodzaak van de proefbemaling, en welke parameters u zult onderzoeken.
OS3 3 Vul de gegevens van de permanente bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u verbuisde boorput, niet-verbuisde boorput, filterput, batterij, ringput/steenput, drainagebuis of ander type.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
```

### flemish-permit-government-decree-2015 p-56635c8b4898ed410d004b82 (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
handelingen binnen in gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
vellen van bomen of reliëfwijzigingen. Vul addendum B20 in en voeg het als bijlage B20 bij dit formulier
2.2 Bent u al begonnen met de uitvoering van de stedenbouwkundige handelingen die u nu meldt?
Ja, er is geen proces-verbaal opgesteld.
Ja, er is een proces-verbaal opgesteld. Vul de gegevens in van het proces-verbaal.
datum dag maand jaar
opsteller
Ja, er is een rechterlijke uitspraak gedaan. Vul de gegevens in van de rechterlijke uitspraak.
datum dag maand jaar
opsteller
nee
2.3 Ga na of de voorziene stedenbouwkundige handelingen geen problemen met zich meebrengen op het vlak van waterhuishouding.
Vul hiertoe addendum B25 in en voeg het als bijlage B25 bij dit formulier.
"
2.4 Voeg de plannen en de documenten over de stedenbouwkundige handelingen bij dit formulier. Maak het dossier op volgens het van toepassing zijnde normenboek, dat de Vlaamse administratie ter beschikking stelt. Voeg de plannen en documenten als bijlage B27.X bij dit formulier, waarbij u de X invult overeenkomstig het normenboek.
```

### flemish-permit-government-decree-2015 p-5a19a08ff843ac755c309566 (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
De maximale verlaging van het grondwaterpeil is de beoogde verlaging van het grondwaterpeil. Bij verpomping vanuit een verzamelput vult u hier het afslagpeil van de pomp in. Die geeft u weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de rubrieken 53.5.1°, 53.5.3° en 53.11.1° vult u een nettodebiet in, voor de rubrieken 53.5.2° en 53.11.2° vult u een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
indelingsrubriek
ook ingedeeld in 53.11
OS3 4 Definieerde u meerdere bemalingseenheden?
ja. Ga naar vraag 5.
nee. Ga naar vraag 6.
OS3
5 Vul de maximale bemalingsdebieten in per watervoerende laag (HCOV).
Gebruik een kolom per watervoerende laag én per indelingsrubriek.
```

### flemish-permit-government-decree-2015 p-4c1f84f6cbdfd12e5ce64fdd (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de rubrieken 53.1.1°, 53.2, 53.5.1°, 53.5.3° en 53.11.1° vult u een nettodebiet in, voor de rubrieken 53.5.2° en 53.11.2° vult u een brutodebiet in. Het jaardebiet is het debiet per kalenderjaar, behalve voor de rubrieken 53.1.1° en 53.2. Bij de rubrieken 53.1.1° en 53.2 gebruikt u het volume per IIOA.
watervoerende lagen
HCOV: HCOV: HCOV: HCOV:
indelingsrubriek
maximaal dagdebiet m³/dag m³/dag m³/dag m³/dag
maximaal jaardebiet (permanente bemalingen) m³/jaar m³/jaar m³/jaar m³/jaar
maximaal volume per IIOA (proef- en tijdelijke bemalingen) m³ m³ m³ m³
3
6 Geef een beschrijving van de bemaling.
Pas de bemalingscascade toe en beschrijf ze. Beschrijf de maatregelen, met inbegrip van de beste beschikbare technieken, die worden ingezet om de effecten op de omgeving te voorkomen of te beperken. Baseer u hiervoor in voorkomend geval op de resultaten van de debiet-, peilmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere en sectorale vergunningsvoorwaarden van de bestaande vergunning.
Onderbouw het aangevraagde debiet en de aangevraagde maximale verlaging van het grondwaterpeil en geef aan op welke wijze die werden berekend. Geef aan wat er met de bemaling wordt beoogd en gedurende welke periode de bemaling wordt uitgevoerd. De onderbouwing van het gevraagde debiet en de verlaging van het grondwaterpeil bevat minstens de berekeningswijze.
Bepaal het zettingsrisico. Het zettingsrisico wordt bepaald op basis van de berekende invloedstraal en de aanwezigheid van zettingsgevoelige gronden, constructies … binnen de invloedstraal. Als een zettingsrisico bestaat, moet een berekening toegevoegd worden.
Bevinden er zich binnen de invloedstraal verdrogingsgevoelige elementen? Bepaal de verwachte verlaging van het grondwaterpeil ter plaatse.
Gebeurt de bemaling in (mogelijk) verzilt gebied? Bepaal het risico op verstoring van het contactvlak tussen zoet en zout grondwater.
Geef aan of de bemalingsfilters of onttrekkingspunten hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel waar verontreiniging in het grondwater verwacht kan worden (zie artikel 5.53.6.1.6 van titel II van het VLAREM).
Bepaal het effect van de bemaling op de bekende bodemverontreinigingen binnen de invloedstraal.
Elke berekening vermeldt de gebruikte formule, aannames en variabele parameters. Als een bemalingsnota of rekennota is opgemaakt, moet die toegevoegd worden.
OS3 7 Wat gebeurt er met het bemalingswater?
U kunt een of meer hokjes aankruisen.
```

### flemish-permit-government-decree-2015 p-b7bc2b51d835bfc200c68560 (context by lk-c21bf795-521b-4596-abed-e488064c9dd8)

```text
Addendum R60 Volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten
Voeg de gegevens als bijlage R60 bij het formulier, tenzij anders vermeld.
OS
1 Hoeveel bedraagt de maximale jaarlijkse opvulcapaciteit?
m³
2 Geef een algemene beschrijving van het terrein en de omgeving.
Vermeld daarbij het huidige gebruik, de begroeiing, het bodemgebruik en de eventuele bebouwing.
3 Voeg een studie ontvangende groeve en graverij toe als bijlage R60bis, zoals verplicht volgens artikel 5.60.2 van titel II van het VLAREM.
De standaardprocedure voor een studie ontvangende groeve en graverij kunt u raadplegen op de website van OVAM. Als u een bestaande studie toevoegt, voegt u ook een motivatie toe waaruit blijkt dat de studie nog als actueel kan worden beschouwd voor het aangevraagde project.
```

### flemish-permit-government-decree-2015 p-3b60caddffbb38f1e2524e90 (cited by lk-c21bf795-521b-4596-abed-e488064c9dd8)

```text
Addendum R61.2.2° Tussentijdse opslagplaats voor uitgegraven bodem (TOP) met een capaciteit van meer dan 10.000 m³
Voeg de gegevens als bijlage R61.1.2.2° bij het formulier, tenzij anders vermeld.
1
Geef een algemene beschrijving van het terrein en de omgeving.
Vermeld daarbij het huidige gebruik, de begroeiing, het bodemgebruik en de eventuele bebouwing.
2
Geef de kenmerken van de bodem en de ondergrond van het terrein waarop de tussentijdse opslag met uitgegraven bodem is gepland, en van de omgeving in een straal van 100 meter rond de perceelsgrenzen.
Beschrijf daarbij ook de grondwaterhuishouding van het terrein waarop de tussentijdse opslagplaats wordt ingericht, en van de omgeving.
3
Voeg bij het formulier als bijlage R61.2.2°bis bij het formulier een voorstel van een werkplan voor de opslag overeenkomstig de algemene en sectorale voorwaarden, dat is opgesteld op basis van de grondwaterhuishouding van het terrein en de omgeving.
4
Voeg bij het formulier als bijlage R61.2.2°ter bij het formulier een opmetingsplan voor de ophogingen, met opgave van het maaiveld en de berekening van de opslagcapaciteit.
```

### flemish-permit-government-decree-2015 p-65a4030e1609f5e15cfcdb02 (context by lk-c21bf795-521b-4596-abed-e488064c9dd8)

```text
Addendum R62.2 Introductie van uitheemse soorten op translocatie van plaatselijk niet-voorkomende soorten in een aquacultuurvoorziening
Voeg de gegevens als bijlage R62.2 bij het formulier.
1
Op welke soort aquacultuurvoorziening heeft de aanvraag betrekking?
Als de aanvraag de vernieuwing inhoudt van een verplaatsing naar een reeds vergunde open aquacultuurvoorziening, kan een nieuwe vergunningsaanvraag worden ingediend door te verwijzen naar de voorgaande vergunning.
een gesloten aquacultuurvoorziening. Voeg bij het formulier een document waarin aangetoond wordt dat voldaan is aan de definitie van een gesloten aquacultuurvoorziening , zoals bepaald in artikel 3 van de Verordening Aquacultuur.
een open aquacultuurvoorziening. Voeg bij het formulier:
voor routinematige verplaatsingen: een aquacultuurdossier, zoals bepaald in bijlage I van de Verordening Aquacultuur;
voor nietroutinematige verplaatsingen: een aquacultuurdossier en een milieurisicobeoordelingsdossier, zoals bepaald in bijlage I en II van de Verordening Aquacultuur;
voor nietroutinematige introducties en voor proefuitzettingen, voorafgaand aan het uitzetten van een aquatisch organisme: een noodplan, opgesteld conform artikel 17 van de Verordening Aquacultuur;
een document waarin de exploitant aantoont dat hij kan voldoen aan het koninklijk besluit van 9 november 2009 betreffende veterinairrechtelijke voorschriften voor aquacultuurdieren en de producten daarvan en betreffende de preventie en bestrijding van bepaalde ziekten bij waterdieren en het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
```

### flemish-vlarebo-2007 p-81a9c9b89244205e13290fee (context by lk-06b860d6-cff6-4f8e-898b-0812d82b5209)

```text
§ 2. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype IV of V worden ingedeeld, maar die feitelijk voor bewoning worden gebruikt, worden beoordeeld alsof ze in bestemmingstype III ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-2e8d4ae2265ea56b3723060d (cited by lk-06b860d6-cff6-4f8e-898b-0812d82b5209)

```text
§ 3. gronden die op basis van de artikel 2, 3 of 4 onder bestemmingstype V worden ingedeeld, maar die feitelijk voor recreatie worden gebruikt, moeten worden beoordeeld alsof ze in bestemmingstype IV ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-5b6c4c4874283773c85656ff (context by lk-06b860d6-cff6-4f8e-898b-0812d82b5209)

```text
Bijlage VII. Uitloogbaarheidswaarden voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik of in vormvast product
De uitloogbaarheidswaarden voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik of in vormvast product, vermeld in artikel 168, §2, 2°, van het VLAREBO-besluit van 14 december 2007, zijn aangegeven in de onderstaande tabel.
vast deel van de aarde (1)
(mg/kg droge stof)
ZWARE METALEN EN METALLOÏDEN
arseen
0,3
cadmium
0,02
chroom
0,1
koper
0,6
kwik
0,003
lood
0,3
nikkel
0,2
zink
```

### flemish-vlarebo-2007 p-682a9e55e9049414fa092eea (cited by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887, lk-26249996-b7de-404a-a71f-3aff632d0127)

```text
140
140
300
(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de bodemsaneringsnormen rekening te kunnen houden met de kenmerken van de bodem, worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster. Dat gebeurt op basis van de volgende formules:
Voor arseen voor bestemmingstype I en II: BSN (x) = 19,82 + 38,18 * log(x)
Voor cadmium voor bestemmingstype I en II: BSN (z) = 2*10(-0,17*(5-z))
Voor koper voor bestemmingstype I en II: BSN (x, y, z) = 0,67082* ((38,8 + 3,5 * z) * x + (22,1 + 23,5*z)* y)0,77
Voor koper voor bestemmingstype III:BSN (x, y, z) = 0,84115* ((38,8 + 3,5*z)* x + (22,1 + 23,5* z)* y)0,81
Voor zink voor bestemmingstype I, II en III: BSN (x, y, z) = 0,164714* ((38,8 + 3,5*z) * x + (22,1 + 23,5 * z) * y)1,13
waarbij:
- BSN(x): bodemsaneringsnorm bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(z): bodemsaneringsnorm met een pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(x,y,z): bodemsaneringsnorm bij een gehalte aan klei van x %, gehalte aan organisch materiaal van y % en met pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: het gehalte aan klei in het monster in %;
- y: het gehalte aan organisch materiaal in het monster in %;
- z: de pH-KCl van het monster.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1° Het gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gehalte aan organisch materiaal ligt tussen 1 % en 10 %;
3° De pH-KCl ligt tussen 4 en 7.
```

### flemish-vlarebo-2007 p-1c5868c4e981ff95882954dd (cited by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887, lk-26249996-b7de-404a-a71f-3aff632d0127)

```text
Als het gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
Als de pH-KCl lager is dan 4, dan wordt gerekend met een veronderstelde pH-KCl van 4. Is de pH-KCl hoger dan 7, dan wordt gerekend met een veronderstelde pH-KCl van 7.
Als de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype I, II of III na omrekening naar het gehalte aan klei, organisch materiaal en pH-KCl in het te toetsen monster hoger is dan de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype IV wordt de omgerekende bodemsaneringsnorm gelijkgesteld met de bodemsaneringsnorm voor het vaste deel van de aard voor bestemmingstype IV.
(2) Chroom is genormeerd op basis van drie-waardig chroom. Als er aanwijzingen zijn dat chroom in de vorm van zes-waardig chroom in de bodem aanwezig is, kunnen deze getallen niet meer worden gebruikt en moet een afzonderlijke risico-evaluatie worden uitgevoerd.
(3) Om bij het toetsen van de gemeten concentraties van monocyclische aromatische koolwaterstoffen, gechloreerde koolwaterstoffen, trimethylbenzenen, en de overige organische verbindingen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gehalte aan organisch materiaal in het te toetsen monster. Met uitzondering van benzeen in bestemmingstype I, II, III en IV gebeurt dat op basis van de formule:
BSN (y) = BSN (t) * y/2
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
- BSN(t): bodemsaneringsnorm, vermeld in de tabel;
- y: gehalte aan organisch materiaal in het monster in %.
De formule mag alleen worden gehanteerd op voorwaarde dat het gehalte aan organisch materiaal ligt tussen 1% en 10 %. Als het gehalte aan organisch materiaal lager is dan 1 %, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(4) Voor de isomeren van dichloorbenzeen moet aan de volgende aanvullende voorwaarde voldaan zijn:
1,2-dichloorbenzeen/bodemsaneringsnorm (1,2) + 1,3-dichloorbenzeen/bodemsaneringsnorm (1,3) ? 1
Waarbij 1,2-dichloorbenzeen, respectievelijk 1,3-dichloorbenzeen gelezen moet worden als de gemeten concentratie 1,2-dichloorbenzeen, respectievelijk de gemeten concentratie 1,3-dichloorbenzeen en bodemsaneringsnorm (1,2), respectievelijk bodemsaneringsnorm (1,3) als de bodemsaneringsnorm voor 1,2-dichloorbenzeen respectievelijk 1,3-dichloorbenzeen die behoort bij het relevante bodembestemmingstype.
(5) De bodemsaneringsnormen voor trichloorbenzeen en tetrachloorbenzeen gelden telkens voor de som van de isomeren.
(6) Om bij het toetsen van de concentraties van carcinogene gechloreerde koolwaterstoffen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gemeten gehalte aan organisch materiaal in het te toetsen monster. Dat gebeurt op basis van de formule:
BSN (y) = BSN (t) * (A + B* y)
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
```

### flemish-vlarebo-2007 p-f4e08f15c54d44f912507579 (context by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887, lk-26249996-b7de-404a-a71f-3aff632d0127)

```text
- BSN (t): bodemsaneringsnorm, vermeld in de tabel
- y: gehalte aan organisch materiaal in het monster in %
De coëfficiënten A en B kunnen afgelezen worden uit de volgende tabel:
Bestemmingstype
I
II
III
IV
V
A
B
A
B
A
B
A
B
A
B
1,2-dichloorethaan
```

### flemish-vlarebo-2007 p-a58eaf83f851334e519971a3 (context by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887, lk-26249996-b7de-404a-a71f-3aff632d0127)

```text
25
3000
Octaan (3)
75
75
90
90
90
600
Minerale olie (3)
1000
1000
1000
1500
1500
500
Methyltertiairbutylether (10)
2
2
9
```

### flemish-vlarebo-2007 p-31a7c23e2c6b78c388223247 (cited by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
Een zone voor gebruik ter plaatse wordt afgebakend conform een code van goede praktijk. De code van goede praktijk om een zone af te bakenen voor gebruik ter plaatse, wordt op voorstel van de OVAM vastgesteld door de minister.
Een zone voor gebruik ter plaatse kan worden afgebakend voor :
1° de aanleg of het herstel van nutsleidingen;
2° het herstel van oevers en dijkprofielen;
3° het gebruik van uitgegraven teelaarde in vergunde ontginningen;
4° het herstel van stranden en duinen na noodweer;
5° archeologisch onderzoek.
```

### flemish-vlarebo-2007 p-947aa2e237806c240ebe27e1 (cited by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
In afwijking van artikel 161 en 162 kunnen bodemmaterialen binnen een zone voor gebruik ter plaatse gebruikt worden conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een zone voor gebruik ter plaatse wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-6f9e2d6cd038742a69808c0e (context by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
§ 1. Bodemmaterialen die concentraties van stoffen bevatten die lager zijn dan of gelijk zijn aan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, kunnen worden gebruikt voor bouwkundig bodemgebruik of in een vormvast product.
```

### flemish-vlarebo-2007 p-f827bd794bd26d7d207b97fa (context by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
Met behoud van de toepassing artikel 164 kunnen bodemmaterialen alleen als bodem worden gebruikt binnen een kadastrale werkzone onder de volgende twee voorwaarden :
1° het gehalte aan stenen en steenachtig materiaal dat niet van nature aanwezig is, bedraagt maximaal vijfentwintig massaprocent;
2° het gehalte aan andere bodemvreemde materialen dan stenen of steenachtig materiaal bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-2ca687835df7a3441098758f (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend.
In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :
1° kennis te nemen van het bodemsaneringsproject op de zetel van de OVAM, en bij de diensten van de gemeente als de bodemsaneringswerken inrichtingen omvatten die vergunningsplichtig zijn krachtens het decreet betreffende de omgevingsvergunning;
2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving.
Als de grond waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren een mede-eigendom als vermeld in artikel 3.84 van het Burgerlijk Wetboek betreft, doet de OVAM de kennisgeving, in afwijking van het eerste lid, alleen aan de vereniging van mede-eigenaars. De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
```

### flemish-vlarebo-2007 p-a9824cc2f66aeabcc6d595d4 (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Het beperkt bodemsaneringsproject bevat minstens de volgende gegevens :
1° een niet-technische samenvatting van het beperkt bodemsaneringsproject;
2° de volgende identificatiegegevens :
a) de identificatie van de te saneren gronden waarop het beperkt bodemsaneringsproject betrekking heeft;
b) de identificatie van de gronden waarop werken noodzakelijk zijn om de bodemsanering uit te voeren, inclusief de coördinaten van hun eigenaar en gebruiker en, indien van toepassing, de coördinaten van de vereniging van mede-eigenaars;
3° de volgende specifieke informatie in geval van :
a) een gefaseerd beperkt bodemsaneringsproject : de motivatie waarom een gefaseerd beperkt bodemsaneringsproject wordt opgesteld;
b) aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject : de aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject;
c) een nieuw beperkt bodemsaneringsproject : de motivatie waarom een nieuw beperkt bodemsaneringsproject wordt opgesteld;
4° als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 4.3.2, § 2bis, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r-screeningnota moet worden opgesteld: een project-m.e.r.-screeningnota waarin voor de voormelde voorgenomen activiteiten wordt aangegeven of er aanzienlijke effecten voor mens en milieu te verwachten zijn;
5° een overzicht van de verontreinigingstoestand en andere randvoorwaarden :
a) de resultaten van de relevante oriënterende en beschrijvende bodemonderzoeken, beschrijvende bodemonderzoeken of waterbodemonderzoeken die in voorkomend geval geactualiseerd werden;
b) de resultaten van de andere maatregelen, vermeld in hoofdstuk VI van Titel III van het Bodemdecreet, die in voorkomend geval genomen werden, voor zover die een impact hebben op het beperkt bodemsaneringsproject;
c) de resultaten van de pilootproeven die in voorkomend geval werden uitgevoerd;
6° de volgende informatie over de behandeling van de bodemverontreiniging en de eventuele nazorg :
a) wat de technische mogelijkheden betreft om de bodemverontreiniging te behandelen :
1) de verschillende relevante technische mogelijkheden om de bodemverontreiniging te behandelen en de resultaten van de eventueel uitgevoerde onderzoeken naar de haalbaarheid van die technische mogelijkheden;
2) een raming van de kostprijs van die technische mogelijkheden;
3) een aanduiding van de impact van die technische mogelijkheden op het leefmilieu en van de resultaten waartoe ze zullen leiden, rekening houdend met de bepalingen van artikel 10 of 21 van het Bodemdecreet en met de eventuele beperkingen die ze zullen meebrengen bij het toekomstig gebruik van de verontreinigde gronden;
4) een afweging van de in overweging genomen relevante technische mogelijkheden om de beste beschikbare techniek voor te stellen overeenkomstig artikel 48;
```

### flemish-vlarebo-2007 p-398fe70d0ab612ccdf17f22b (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
b) de maatregelen die de opsteller van het bodemsaneringsproject voorstelt te nemen overeenkomstig artikel 10 of 21 van het Bodemdecreet en de termijnen waarbinnen die maatregelen zullen worden genomen;
c) de verenigbaarheid van het potentiële gebruik van de verontreinigde gronden na bodemsanering met de vigerende of voorlopig vastgelegde bestemming;
d) de beperkingen die tijdens of na de uitvoering van de bodemsanering zullen gelden krachtens artikel 72 van het Bodemdecreet;
e) de wijze waarop de tijdelijk of definitief weggenomen verontreinigende stoffen of delen van de bodem of opstallen zullen worden behandeld of verwerkt;
f) de beschrijving van de maatregelen die zullen worden genomen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
g) de weerslag van de uitvoering van de bodemsaneringswerken op de naburige gronden;
h) de activiteiten op de naburige gronden voor zover die een impact kunnen hebben op de bodemsanering;
i) de eventuele nazorg en de termijn waarvoor die van kracht is;
7° het schriftelijk akkoord, vermeld in artikel 56 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-c67d27b2fb9eb0cabccc5b20 (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een landmeter-expert, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken. De eigenaars en gebruikers van die gronden kunnen opmerkingen in het proces-verbaal van de plaatsbeschrijving laten opnemen.
```

### flemish-vlarebo-2007 p-613c441bfc3a8d82b7900450 (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Het beperkt bodemsaneringsproject wordt via het e-loket van de OVAM ingediend, zoals bepaald in de standaardprocedure, vermeld in artikel 57 en artikel 47, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-15d43f4eb81bffbf8a015780 (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Het beperkt bodemsaneringsproject is onontvankelijk in de volgende gevallen :
1° de kennisgeving van het beperkt bodemsaneringsproject wordt niet gedaan overeenkomstig artikel 90;
2° de OVAM is van oordeel dat de voorgestelde bodemsaneringswerken niet binnen een termijn van honderdtachtig dagen kunnen worden uitgevoerd;
3° de OVAM is van oordeel dat de voorgestelde bodemsaneringswerken meer dan slechts een beperkte impact hebben op mens en milieu.
Het beperkt bodemsaneringsproject is onvolledig als het niet minstens de gegevens, vermeld in artikel 91, bevat.
```

### flemish-vlarebo-2007 p-f81da76a2c5b607fb286e2b7 (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
...
```

### flemish-soil-decree-2006 p-495fa598aba771ad91d1021b (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond.
```

### flemish-soil-decree-2006 p-c13248e9a4fbf00dc1a55fb1 (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Als bodemverontreiniging kan worden behandeld door bodemsaneringswerken die maximaal hon-derdtachtig dagen in beslag nemen en slechts een beperkte impact hebben op mens en milieu, kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld, op voorwaarde dat de eigenaars en gebruikers van de gronden waarop bodemsaneringswerken zullen plaatsvinden die noodzakelijk zijn om het beperkt bodemsaneringsproject uit te voeren zich schriftelijk akkoord verklaren met de uitvoering van de bodemsaneringswerken. De beperkte impact kan nader omschreven worden in de standaardprocedure, vermeld in artikelen 57 en 47, § 2.
```

### flemish-soil-decree-2006 p-95fbebc445e1413100c5fa0e (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
§ 1. Tijdens de uitvoering van de bodemsaneringswerken kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken overgaan tot de uitvoering van een kleine wijziging of aanvulling van het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject overeenkomstig de standaardprocedure, vermeld in artikel 62.
De bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, meldt de kleine wijziging of aanvulling aan de OVAM die er akte van neemt. Dit gebeurt conform de standaardprocedure, vermeld in artikel 62.
De Vlaamse Regering bepaalt in welke gevallen en onder welke voorwaarden een kleine wijziging of aanvulling kan worden uitgevoerd.
```

### flemish-soil-decree-2006 p-2be65d9939e141e71c31b313 (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
§3. De Vlaamse Regering kan nadere regels vaststellen over de inhoud en de uitvoering van en de rapportage over de technische audit en de procesaudit, het auditverslag, de corrigerende maatregelen en het plan van aanpak.
```

### flemish-soil-decree-2006 p-5ff338290e4604382c720c37 (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
De bepalingen van artikelen 47 en 48 zijn van overeenkomstige toepassing.
De bepalingen van artikel 47bis, §1, §2, en §3, eerste tot en met vijfde lid, zijn van overeenkomstige toepassing. De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de niet-ontvankelijkheid van het beperkt bodemsaneringsproject tot gevolg
```

### flemish-soil-decree-2006 p-d9dc8fd43804ca0f0b80fb8f (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
§1. De verplichting om op eigen kosten de bodemsanering voor de verontreiniging, vermeld in artikel 130, §2, uit te voeren, rust op de beheerder van de waterbodem.
Als in het waterbodemonderzoek wordt vastgesteld op welke grond de verontreiniging van de waterbodem en van de gronden die verontreinigd zijn als gevolg van de verspreiding van de waterbodem of het oppervlaktewater tot stand gekomen is, rust in afwijking van het eerste lid de saneringsplicht voor de verontreiniging op de persoon, vermeld in artikel 22.
Als in het waterbodemonderzoek wordt vastgesteld op welke grond of gronden een deel van de verontreiniging van de waterbodem en van de gronden die verontreinigd zijn ten gevolge van de verspreiding van de verontreiniging van de waterbodem of het oppervlaktewater tot stand gekomen is, rust in afwijking van het eerste en het tweede lid, de saneringsplicht voor de verontreiniging gezamenlijk op de beheerder van de waterbodem en de persoon of personen, vermeld in artikel 22. De (pre)financiering van de gezamenlijke verplichting tot bodemsanering gebeurt door de saneringsplichtige personen volgens een verdeelsleutel die de OVAM op basis van de beschikbare gegevens naar alle redelijkheid vaststelt. De Vlaamse Regering bepaalt nadere regels voor de vaststelling van de verdeelsleutel.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM over de verdeelsleutel, vermeld in het derde lid, beroep aantekenen bij de Vlaamse Regering, conform artikel 153 tot en met 155.
```

