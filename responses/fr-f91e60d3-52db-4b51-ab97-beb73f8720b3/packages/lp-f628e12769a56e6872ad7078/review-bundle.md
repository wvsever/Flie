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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 }
]
```

## lk-2079112d-23e1-48c7-b360-78926c79860f

- inputSha256: `f83fb141b2924f6adbb491615c1840c601e9e103467e14f38f7fcf7bfc1ec67e`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-73413d8898837e054602045c (context), flemish-vlarema-2012/p-b3e93b9f9c477fbc54db8730 (cited), flemish-vlarema-2012/p-528e52c232ea0807b93a792e (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2079112d-23e1-48c7-b360-78926c79860f","kind":"threshold","title":"VLAREMA art. 2.3.2.1 § 2 (version from 29 June 2024) with art. 1.2.1 § 2, 3°: asphalt granulate (from breaking up or milling asphalt pavements), recycled bituminous granulates and asphalt screening sand need not meet the mineral-oil total concentration, but must meet the PAH limits of annex 2.3.2.A, checked with the PAK spray test; a yellow colouring means the limits are not met, an unclear colouring may be confirmed by infrared spectroscopy and, in case of doubt, by GC-MS chemical analysis","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;"}],"actor":{"text":"The producer of asphalt granulate or other recycled bituminous granulate for use as building material, and indirectly a road-works contractor whose milled asphalt is processed.","evidenceIds":["e1","e4"]},"action":{"text":"Shows that the asphalt-derived material meets the PAH total concentrations of annex 2.3.2.A, using the PAK spray test.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Asphalt granulate means granulate from breaking up or milling asphalt pavements.","evidenceIds":["e4"]},{"text":"A yellow colouring in the PAK spray test means the limits are deemed not met.","evidenceIds":["e2"]},{"text":"An unclear colouring may be confirmed by infrared spectroscopy (clear peaks mean not met); infrared may also be used without a prior spray test; in case of doubt a GC-MS chemical analysis decides.","evidenceIds":["e3"]}],"exceptions":[{"text":"These materials need not meet the total concentration for mineral oil.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 2.3.2.1 is shown in its version 'vanaf 2024-06-29' and art. 1.2.1 in its version from 23 July 2026. Annex 2.3.2.A and the unit regulation for recycled aggregates (test method) were not read.","Tar-containing asphalt is managed as hazardous waste under other provisions not read here; non-tar asphalt rubble is a separate stream under art. 4.3.2 § 1, 25°.","For Flie: a road-works site could keep the spray-test result supplied by the office or the crusher as a document; Flie does not interpret test results.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-394430ff-54aa-450b-a0c7-e4f68cf480d6

- inputSha256: `a833f4cea8e81a052138bc56747e6fd65883a454aba537fcd30f7841ff3c0076`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-51e8e7a33a2704ef807559d7 (context), flemish-vlarema-2012/p-260e8a93758cdd9994ba9218 (cited), flemish-vlarema-2012/p-f441822c886667e5c51e502e (cited), flemish-vlarema-2012/p-6e4ad417eefd9577e6f55fb0 (cited), flemish-vlarema-2012/p-7dc66cab50f4c9156a9211ff (cited), flemish-vlarema-2012/p-e5301cb5f2c2254e6fa2631d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-394430ff-54aa-450b-a0c7-e4f68cf480d6","kind":"obligation","title":"VLAREMA arts. 5.3.6.1-5.3.6.4 (versions from 1 June 2012): rubber granulate from recycled waste tyres may be used as infill in artificial turf fields only under these conditions: the field is laid on a sublayer clearly separated from the natural soil and designed to prevent leaching of harmful substances as far as possible; the field is kept free of rotting plant waste and scattered granulate is regularly swept up; when the turf mat is replaced the sublayer is checked for compactness and cracks repaired, and replaced when its load of harmful substances is too high; on decommissioning all components, including granulate, mats and sublayer, go to installations permitted to process them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-260e8a93758cdd9994ba9218","versionId":"1191465","versionStart":"2012-06-01","quote":"Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-f441822c886667e5c51e502e","versionId":"1191466","versionStart":"2012-06-01","quote":"De kunstgrasvelden moeten worden aangelegd op een onderlaag die duidelijk herkenbaar gescheiden wordt van de onderliggende bodem die van nature aanwezig is. Het kunstgrasveld en de onderlaag worden zo ontworpen dat de uitloging van schadelijke stoffen in de bodem maximaal wordt voorkomen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-6e4ad417eefd9577e6f55fb0","versionId":"1191467","versionStart":"2012-06-01","quote":"De kunstgrasvelden, ingestrooid met rubbergranulaat van gerecycleerde afvalbanden, moeten altijd vrij van rottend plantenafval worden gehouden.\nHet rubbergranulaat dat verspreid raakt in de omgeving rond het kunstgrasveld, moet regelmatig worden opgeveegd en opgeruimd."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"Bij vervanging van de kunstgrasmat moet worden gecontroleerd of de onderlaag nog een compacte structuur heeft. Scheurvormingen of onregelmatigheden moeten hersteld worden.\nDe onderlaag moet worden vervangen wanneer de belasting met schadelijke stoffen te hoog is."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"Bij afdanking van de kunstgrasvelden moeten alle componenten waaronder het rubbergranulaat, de kunstgrasmatten en de onderlaag afgevoerd worden naar inrichtingen die vergund zijn voor de verwerking van dergelijke afvalstoffen."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-f441822c886667e5c51e502e","versionId":"1191466","versionStart":"2012-06-01","quote":"De minister kan normen vastleggen voor de uitloging van schadelijke stoffen uit het kunstgrasveld en de onderlaag. De minister kan ook termijnen vastleggen waarbinnen bestaande kunstgrasvelden moeten voldoen aan de uitlogingsnormen."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"De minister kan hiervoor normen vastleggen"}],"actor":{"text":"Not named; read as whoever lays, maintains, renews or removes an artificial turf field infilled with recycled tyre granulate (owner, and in practice the landscaping or sports-field contractor).","evidenceIds":["e1","e2"]},"action":{"text":"Lay the field on a separated sublayer designed against leaching, maintain it, check and repair the sublayer at mat replacement, and send all components to permitted installations on decommissioning.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The conditions apply to the use of rubber granulate from recycled waste tyres as infill.","evidenceIds":["e1"]},{"text":"The sublayer is replaced when its load of harmful substances is too high, for which the minister may set standards; the minister may also set leaching standards for the field and sublayer and deadlines for existing fields.","evidenceIds":["e4","e6","e7"]}],"timing":[{"text":"At replacement of the turf mat (check of the sublayer) and at decommissioning of the field (removal of all components).","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.6.1-5.3.6.4 is shown in a single version (Codex version 1191465, 1191466, 1191467 and 1191468, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Whether the minister has set leaching standards or deadlines was not checked. EU restrictions on intentionally added microplastics (REACH annex XVII) may affect granular infill independently and were not examined.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-723bd37b-8c35-461c-adfb-842edda7b253

- inputSha256: `6c2366f45b72a607fe0089e2a09b9b939c3f5135464f0f0eec0ecd12de25bf5b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5b6f1c0eb054fd2258a9fee5 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6e34a2d9e53a566f1b3c41a2 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-da6768b5379595ffade901dc (context), flemish-vlarem-ii-1995/p-74f921c8b9790b0ffe307425 (context), flemish-vlarem-ii-1995/p-46bc517d024009b6d26da1ee (cited), flemish-vlarem-ii-1995/p-040477e7ef66aae526d87f58 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-723bd37b-8c35-461c-adfb-842edda7b253","kind":"amendment","title":"VLAREM II art. 4.1.12.2 § 3, third subparagraph (replaced by art. 16 of the decree of 1 October 2026, from 3 November 2026): if an incident (voorval) can adversely affect wastewater infrastructure, in the case of indirect discharge, or a drinking-water source, cross-border or not, the operator also immediately warns the manager of that installation, stating the measures taken to avert or remedy the harmful effects of the pollution on human health and the environment; under § 3 first subparagraph the operator already warns third parties who may be affected by the emission","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6e34a2d9e53a566f1b3c41a2","versionStart":"2026-11-03","quote":"In artikel 4.1.12.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt het derde lid vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6e34a2d9e53a566f1b3c41a2","versionStart":"2026-11-03","quote":"“Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.”."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46bc517d024009b6d26da1ee","versionStart":"2026-11-03","quote":"§ 3. In geval van een voorval, waarschuwt de exploitant onverwijld derden die gevolgen kunnen ondervinden van de emissie, met opgave van de maatregelen die ze kunnen treffen om het gevaar af te wenden of te beperken."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46bc517d024009b6d26da1ee","versionStart":"2026-11-03","quote":"Het eerste lid is niet van toepassing als de voorschriften, vastgesteld door de federale overheid in het kader van de civiele bescherming, van toepassing zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation at which an incident (voorval) occurs.","evidenceIds":["e2","e3"]},"action":{"text":"Warns third parties who may be affected by the emission without delay, stating the measures they can take; and, if the incident can adversely affect wastewater infrastructure (in the case of indirect discharge) or a drinking-water source, also immediately warns the manager of that installation, stating the measures taken to avert or remedy the harmful effects on human health and the environment.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"The duty to warn third parties (first subparagraph) does not apply where federal civil-protection rules apply.","evidenceIds":["e4"]}],"timing":[{"text":"The replaced third subparagraph applies from 3 November 2026; the warning is immediate.","evidenceIds":["e1","e2","e5"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","What counts as an incident and which installations section 4.1.12 covers (art. 4.1.12.1) were not read; the consolidated text was used only for § 3, first and second subparagraphs (unchanged by the decree). Under § 2 (consolidated text) the incident is also reported to the environmental enforcement division, immediately for IED installations and otherwise as soon as possible; not restated as a separate claim.","The earlier wording of the third subparagraph is not in this source. The explanatory report (not law) presents art. 16 as transposing art. 7, second paragraph, of the revised Industrial Emissions Directive and names Aquafin and drinking-water producers as the managers to be warned; that identification is not in the operative text.","Relevant to a construction company only for installations it operates itself (for example a classified dewatering, storage or treatment installation on its yard).","The decree-level duty is DABM art. 3.7.1 (version from 23 February 2017, archived as `flemish-dabm-decree-1995`): for accidental emissions that can cause pollution the operator notifies the competent supervisor without delay, warns third parties who may suffer damage and immediately warns the manager of a wastewater treatment plant that may be damaged; see lk-105bb45a-d794-40d5-a5e7-11ee37edaa3d. DABM art. 3.7.1 names wastewater treatment plants only, not drinking-water sources.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf

- inputSha256: `f0673e49e682616ba23054349b635713db169e99bfed80d1e4d6c855058a3839`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-b097d91e7d07110e22655d8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-50471ecf0c8c20ddbb7acf1a (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a10daebf51c6540853aaf132 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf","kind":"obligation","title":"VLAREM II art. 4.1.9.2.4 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): the operator appoints, replaces or removes an employed environmental coordinator, or appoints a temporary substitute, only after the prior agreement of the committee for prevention and protection at work or, without one, the trade-union delegation; the appointment file with the dated agreement between operator and coordinator is kept at the operating site for the supervisor, who may require another person to be appointed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-50471ecf0c8c20ddbb7acf1a","versionStart":"2026-11-03","quote":"Art. 4.1.9.2.4. §1. De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na het voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-a10daebf51c6540853aaf132","versionStart":"2026-11-03","quote":"§2. De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-a10daebf51c6540853aaf132","versionStart":"2026-11-03","quote":"Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt."},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-4a7c69718220251226d76e69","versionStart":"2026-11-03","quote":"§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling."},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation that must appoint an environmental coordinator who is its employee.","evidenceIds":["e1"]},"action":{"text":"Appoints, replaces or removes the employed coordinator, or appoints a temporary substitute, only after the prior agreement of the committee for prevention and protection at work (comité voor preventie en bescherming op het werk) or, where there is none, the trade-union delegation; keeps the appointment file, with the dated agreement between operator and coordinator and the documents showing a compliant appointment, at the operating site for the supervisor.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"The supervisor may require the operator to appoint another person within a set period if the coordinator does not meet the art. 4.1.9.2.2 conditions or does not perform the tasks properly.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 3 November 2026.","evidenceIds":["e5"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The prior-agreement rule concerns coordinators who are employees; for external coordinators the paragraph sets no such agreement.","The explanatory report (not law) states that the former possible role of the authority in an internal disagreement about the appointment was dropped.","Applies only where the company must appoint an environmental coordinator.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-7bc1e8a8-5256-4214-ab51-4db923ee6231

- inputSha256: `5491eff855c11c1a9beaf30c611eb7ab419b50291ce733f6a0431a6a172c8082`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-8660cb902ce1dedaa8e89eaa (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7bc1e8a8-5256-4214-ab51-4db923ee6231","kind":"obligation","title":"VLAREM II arts. 4.1.9.3.2 and 4.1.9.3.3 (inserted by art. 15 of the decree of 1 October 2026, from 3 November 2026): an environmental management system required by an M1 or M2 code contains at least environmental policy objectives with measures on waste, raw materials and circular economy, water, energy, soil, external safety and climate, the follow-up of the environmental coordinator's advice, objectives and performance indicators, energy audit results where applicable and the measures taken; the operator assesses it every year, for M2 installations first in 2029 at the latest","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.2. §1. Het milieubeheersysteem bevat ten minste:"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"a) de preventie en het beheer van afvalstoffen;\nb) het beheer van grondstoffen en circulaire economie;\nc) het optimaliseren van het waterbeheer, waaronder het waterhergebruik;\nd) het optimaliseren van het energiebeheer, waaronder het gebruik van hulpbronnen;\ne) het optimaliseren van het bodembeheer;\nf) het optimaliseren van de externe veiligheid;\ng) de vermindering van de impact op het klimaat;"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"2° de mate van opvolging van de voorstellen en adviezen van de milieucoördinator, vermeld in artikel 4.1.9.2.3;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"5° de maatregelen die zijn genomen om de milieudoelstellingen te verwezenlijken en risico’s voor de menselijke gezondheid of het milieu te voorkomen, met inbegrip van corrigerende en preventieve maatregelen waar nodig."},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"Als blijkt dat bepaalde aspecten uit het eerste lid niet van toepassing zijn, wordt daarvoor in een motivatie voorzien."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"Als bepaalde aspecten uit het eerste lid al overeenkomstig andere relevante regelgeving zijn ontwikkeld en aan dit artikel voldoen, volstaat een verwijzing in het milieubeheersysteem naar de desbetreffende documenten."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-8660cb902ce1dedaa8e89eaa","versionStart":"2026-11-03","quote":"§2. De mate van gedetailleerdheid en formalisering van het milieubeheersysteem is gerelateerd aan de aard, de omvang en de complexiteit van de ingedeelde inrichting of activiteit en alle mogelijke milieueffecten ervan."},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-715f6ec62930308a40fbe6e4","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-715f6ec62930308a40fbe6e4","versionStart":"2026-11-03","quote":"vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029."},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-715f6ec62930308a40fbe6e4","versionStart":"2026-11-03","quote":"vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028."},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"1° milieubeleidsdoelstellingen voor de continue verbetering van de milieuprestaties en de veiligheid van de ingedeelde inrichting of activiteit, die maatregelen omvatten voor:"},{"id":"e13","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"3° de doelstellingen en milieuprestatie-indicatoren met betrekking tot belangrijke milieuaspecten, waarbij, als dat van toepassing is, rekening wordt gehouden met benchmarks van de relevante BBT-conclusies;"},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"de resultaten van die audit of van de toepassing van het energiezorgsysteem en van de maatregelen om de aanbevelingen van die audit of dat energiezorgsysteem uit te voeren;"}],"actor":{"text":"Operator of a classified installation that must have an environmental management system because one of its activities carries code M1 or M2 in column 6 of the classification list.","evidenceIds":["e1","e8"]},"action":{"text":"Keeps an environmental management system containing at least: environmental policy objectives for continuous improvement with measures on waste prevention and management, raw materials and circular economy, water management and reuse, energy management, soil management, external safety and climate impact; the degree of follow-up of the environmental coordinator's proposals and advice; objectives and environmental performance indicators for important environmental aspects, taking account of the benchmarks of the relevant BAT conclusions where applicable; for installations that must carry out an energy audit or apply an energy management system under the Energiebesluit, the results of that audit or system and of the measures to carry out its recommendations; and the measures taken, including corrective and preventive measures. The operator assesses the system every year, expertly, independently and objectively, on the basis of the environmental coordinator's annual report.","evidenceIds":["e1","e2","e3","e4","e8","e12","e13","e14"]},"conditions":[{"text":"The level of detail and formality depends on the nature, size and complexity of the installation and its possible environmental effects.","evidenceIds":["e7"]}],"exceptions":[{"text":"Elements that do not apply need a written justification; elements already developed under other rules may be covered by a reference to those documents.","evidenceIds":["e5","e6"]}],"timing":[{"text":"First annual assessment at the latest in 2029 for an installation with an M2 code and in 2028 for one with an M1 code.","evidenceIds":["e9","e10"]},{"text":"The articles apply from 3 November 2026.","evidenceIds":["e11"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","Arts. 6.5.1, 6.5.9 and 6.5.16 of the Energiebesluit of 19 November 2010, which decide whether point 4° of art. 4.1.9.3.2 § 1 applies, were not read.","The deadline by which the system must exist (1 July 2027 for M1, 1 July 2028 for M2) is in art. 4.1.9.3.1 and is covered by the classification propositions from this decree.","Whether an existing ISO 14001 or EMAS system satisfies these requirements is not stated in the operative text; the explanatory report discusses it but is not law.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8af59d96-0650-48cf-8368-a91e046d33e5

- inputSha256: `3116b403fd379991547ad730939f455f28e18a76739bdd3099650fb62f947905`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-28173713cba7b2d90b8cb6af (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-b097d91e7d07110e22655d8b (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-50471ecf0c8c20ddbb7acf1a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8af59d96-0650-48cf-8368-a91e046d33e5","kind":"deadline","title":"VLAREM II art. 4.1.9.2.3 § 3 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): the environmental coordinator writes an annual report on how the tasks were done, with the advice given and its follow-up, and delivers it before 1 April of the following year to management, the works council and the committee for prevention and protection at work (or, without those bodies, the trade-union delegation); the report is kept available to the supervisor for at least five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-b097d91e7d07110e22655d8b","versionStart":"2026-11-03","quote":"§3. De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-b097d91e7d07110e22655d8b","versionStart":"2026-11-03","quote":"Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-b097d91e7d07110e22655d8b","versionStart":"2026-11-03","quote":"De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan de bedrijfsleiding, de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, aan de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd vóór 1 april van het jaar dat volgt op het eerste volledige jaar van bedrijvigheid."},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-b097d91e7d07110e22655d8b","versionStart":"2026-11-03","quote":"Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder."},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Environmental coordinator of a classified installation.","evidenceIds":["e1"]},"action":{"text":"Writes an annual report on how the coordinator tasks were carried out, including an overview of advice given and its follow-up, and delivers it to management, the works council and the committee for prevention and protection at work, or, if those bodies are absent, to the trade-union delegation.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Before 1 April of the year after the year reported on; for a newly started installation the first report is due before 1 April of the year after the first full year of activity.","evidenceIds":["e3"]},{"text":"The report is kept available to the supervisor for at least five years after the year it covers.","evidenceIds":["e4"]},{"text":"Applies from 3 November 2026.","evidenceIds":["e5"]}],"quantities":[{"text":"Retention at least five years.","evidenceIds":["e4"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","Which party keeps the report available to the supervisor is not named in the sentence; the operator is assumed responsible in practice but this was not verified.","Applies only where the company must appoint an environmental coordinator.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a

- inputSha256: `089e96f5e97758a2fc2f587ebc7455b498d3e6f747a632bddea0a3dbc4ee3d11`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-92aed85c975801910d0c3d5c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 § 4 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): the environmental coordinator follows at least thirty hours of relevant further training per calendar year; for a coordinator employed by the operator the training time counts as normal working time, and the operator reimburses the training costs; hours spent that year on the supplementary coordinator course count against the thirty hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-aa74449171bcb7b198ee4ed7","versionStart":"2026-11-03","quote":"§4. De milieucoördinator schoolt zich permanent bij inzake milieuweten-schappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-aa74449171bcb7b198ee4ed7","versionStart":"2026-11-03","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-aa74449171bcb7b198ee4ed7","versionStart":"2026-11-03","quote":"De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3."},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"The environmental coordinator appointed for a classified installation, and the operator who appointed them.","evidenceIds":["e1","e2"]},"action":{"text":"The coordinator keeps up to date in environmental science, technology and law through relevant further training of at least thirty hours per calendar year; the operator reimburses the training costs.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Training time counts as normal working time when the coordinator is an employee of the operator.","evidenceIds":["e2"]}],"exceptions":[{"text":"Hours spent in the same calendar year on the supplementary coordinator course (aanvullende vorming) reduce the annual training requirement by that number of hours.","evidenceIds":["e3"]}],"timing":[{"text":"Per calendar year; the paragraph applies from 3 November 2026.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"At least 30 hours per calendar year.","evidenceIds":["e2"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","How the 30 hours are evidenced, and whether an earlier training requirement existed in the replaced articles, was not checked.","For Flie, training hours of an employed coordinator are working time under this paragraph; how they are paid or recorded under employment and payroll rules was not researched.","Applies only where the company must appoint an environmental coordinator (see the proposition on art. 4.1.9.2.1).","Research proposition only, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bbe07675-b935-4698-8625-d16b68fe8b43

- inputSha256: `7fcf63ca53c05550695e6dcb6359bc4b4c5546b76b00f984b5520bde5c5b0450`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-dddbcca248128e1c23532fbe (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aecd6a1302ac1db62410f4d5 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context), flemish-vlarem-ii-1995/p-dd3808e7ed91887bf250ed8b (context), flemish-vlarem-ii-1995/p-c2e5a875ecacf82f577f2af0 (cited), flemish-vlarem-ii-1995/p-cce8b40abf008f8f3e1456a2 (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (context), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (cited), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bbe07675-b935-4698-8625-d16b68fe8b43","kind":"amendment","title":"VLAREM II classification list, landfill rubrics, as amended by art. 41, 33°-35°, of the decree of 1 October 2026 from 3 November 2026: inert-waste landfills and inert mono-landfills (category 3, rubric 2.3.6 a) 1° and 2°) get code M2 added, the category 2 and category 1 landfill subrubrics (2.3.6 b) 1°-6° and c) 1°-4°) have their periodic-audit letter P replaced by M2, and mono-landfills for dredging spoil (2.3.7 a)) get M2; the operator must have an environmental management system by 1 July 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2e5a875ecacf82f577f2af0","versionStart":"2026-11-03","quote":"a) | categorie 3: stortplaats voor inerte afvalstoffen\n1° | stortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A\n2° | monostortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld"}],"actor":{"text":"Operator of a landfill classified under rubric 2.3.6 (category 3 inert-waste, category 2 non-hazardous and category 1 hazardous-waste landfills) or of a mono-landfill for dredging or cleaning spoil under rubric 2.3.7 a).","evidenceIds":["e1","e2","e3","e8"]},"action":{"text":"From 3 November 2026 these subrubrics carry code M2; the operator must have an environmental management system by 1 July 2028 at the latest.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For category 1 and 2 landfills the M2 code replaces the letter P (periodic environmental audit); for inert-waste landfills and dredging-spoil mono-landfills the M2 code is new.","evidenceIds":["e1","e2","e3"]},{"text":"The consolidated list shows category 3 inert-waste landfills as class 1 with column 5 letter B (environmental coordinator of the second level) and column 6 M2.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The amendment applies from 3 November 2026; the environmental management system is due by 1 July 2028.","evidenceIds":["e5","e6","e7"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The decree does not amend the landfill acceptance rules of VLAREM II arts. 5.2.4.1.7 and 5.2.4.1.8 (no article of the decree names them); the existing propositions lk-4685d3e2, lk-8063039a and lk-323308df on the acceptance of construction and demolition waste and soil are not changed by it. Larger non-inert landfills also fall under the replaced IED rubric 2.4.4 (art. 41, 40°), which was not restated here.","Only relevant where the company itself operates a landfill; delivering waste to a landfill does not make a contractor its operator.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Research proposition only, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-dfab9e5d-a879-477a-96cd-3585ea3241a5

- inputSha256: `e921512a2ff986d2b00e265bfaa74960a287500f2c50dfcfecc5aa81eca8ff72`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-92aed85c975801910d0c3d5c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6c3cb87c9dc7cd0267fd6008 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4dd1354f5f6240e667e752e2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dfab9e5d-a879-477a-96cd-3585ea3241a5","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 § 6 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): an environmental coordinator who is the operator's employee is covered by civil liability insurance for the coordinator tasks, at the operator's cost; an external coordinator holds civil liability insurance including professional liability","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6c3cb87c9dc7cd0267fd6008","versionStart":"2026-11-03","quote":"§6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6c3cb87c9dc7cd0267fd6008","versionStart":"2026-11-03","quote":"Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Environmental coordinator of a classified installation and, for an employed coordinator, the operator.","evidenceIds":["e1","e2"]},"action":{"text":"The coordinator has civil liability insurance for the coordinator tasks; for an employed coordinator the operator bears the insurance cost; an external coordinator's insurance includes professional liability.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The cost rule applies when the coordinator is an employee of the operator.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 3 November 2026.","evidenceIds":["e3"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","No minimum insured amount is stated in the paragraph. Whether existing company liability policies already cover the coordinator tasks was not researched.","Applies only where the company must appoint an environmental coordinator.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c

- inputSha256: `f726dd2c3e98f7d6e65a0210acb38cdbde20d6b07ea54c248abd3031005d58bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-de873ac9a6863cdfaed9b2b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5236ee39aa5ceed87a2df75f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-1e6806025bfe1e9c1da96a6a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c5248df489af2d1375c21406 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-05130386804cfc4eac28da1d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-80a4412a3e8a5f147a7c178e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-1995/p-865393b7d344774e52d9f749 (context), flemish-vlarem-ii-1995/p-e1fe4bcb45eb84aa382d5bc3 (cited), flemish-vlarem-ii-1995/p-522f84e840016a5a2a340408 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","kind":"deadline","title":"VLAREM II arts. 4.1.9.3.1, 4.1.9.3.4 and 4.1.9.3.5 (inserted by art. 15 of the decree of 1 October 2026, from 3 November 2026) with art. 41, 173°: an installation with an M1 code, which from 3 November 2026 includes combustion installations of rubric 43.4 (total rated thermal input above 20 MW), must have an environmental management system by 1 July 2027, have it audited externally at least every three years and for the first time by 1 July 2027 by an accredited certification body or an EMAS verifier, and report progress on its objectives in the annual environmental report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-32a36c8c864e229a3cbf978c","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"is geaccrediteerd als certificatie-instelling voor managementsystemen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"een vergunning als milieuverificateur heeft verkregen."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-5236ee39aa5ceed87a2df75f","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-05130386804cfc4eac28da1d","versionStart":"2026-11-03","quote":"173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1fe4bcb45eb84aa382d5bc3","versionStart":"2026-11-03","quote":"43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation with an activity coded M1 in column 6 of the classification list; from 3 November 2026 this includes rubric 43.4, installations burning fuel with a total rated thermal input above 20 MW.","evidenceIds":["e1","e7","e8","e9"]},"action":{"text":"Has an environmental management system by 1 July 2027, has it externally audited at least every three years and for the first time by 1 July 2027, and reports annually in the annual environmental report on progress towards the environmental policy objectives.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"The external auditor is a conformity assessment body accredited under Regulation (EC) No 765/2008 as a certification body for management systems, or a person licensed as environmental verifier under the EMAS Regulation (EC) No 1221/2009.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Rubric 43.4 excludes installations burning hazardous waste or municipal waste.","evidenceIds":["e9"]}],"timing":[{"text":"System and first external audit by 1 July 2027; then audits at least every three years. The M1 code for rubric 43.4 applies from 3 November 2026.","evidenceIds":["e1","e2","e10"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The explanatory report (not law) states that the M1 group covers, besides installations under the Industrial Emissions Directive, installations with combustion plants of 20 to 50 MW, at present the large asphalt plants and six other companies. Whether a given asphalt plant of a road-construction company is classified under rubric 43.4 was not verified.","Most M1 activities are large industrial (IED) installations outside a construction company's normal operations; they were not listed here. The rubric 43.4 row was read in the consolidated VLAREM II copy only to identify its subject.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-73413d8898837e054602045c (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 1. Rekening houdend met de geldende voorwaarden voor het gebruik van bouwstoffen moeten de volgende criteria voor de samenstelling minimaal zijn vervuld om de beoogde grondstoffen te beschouwen als grondstoffen die bestemd zijn voor gebruik als bouwstof :
1° de maximale totaalconcentraties aan organische verbindingen, vermeld in bijlage VI van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, worden niet overschreden;
2° de maximale totaalconcentraties aan metalen, vermeld in bijlage VI van het VLAREBO-besluit van 14 december 2007, zijn dwingende waarden voor het onvermengd gebruik als niet-vormgegeven bouwstof en voor het vermengd gebruik in niet-vormgegeven bouwstof met druksterkte van minder dan 6,0 N/mm2;
3° de maximale uitloogbaarheidswaarden van de metalen arseen, cadmium, chroom, koper, kwik, lood, nikkel en zink, vermeld in bijlage 2.3.2.B, worden niet overschreden bij het beoogde gebruik in of als bouwstof. De uitloogbaarheidswaarden van barium, bromide, chloride, fluoride en sulfaat, vermeld in bijlage 2.3.2.B, zijn richtwaarden.
In de as van afvalverbranding en de slakken van metallurgie worden bij het beoogde gebruik in of als bouwstof de maximale uitloogbaarheidswaarden van de metalen antimoon, molybdeen, vanadium, kobalt, seleen en tin, vermeld in bijlage 2.3.2.B, niet overschreden;
4° ...;
5° het berekende totaalgehalte aan asbestvezels bedraagt maximaal 100 mg/kg droge stof;
6° de maximale gehalten aan fysische verontreinigingen zijn voor vlottende verontreinigingen 5,0 cm®/kg droge stof, voor niet-vlottende verontreinigingen 1,0% (massa/massa) en voor glas 2,0% (massa/massa);
7° de gerecycleerde granulaten en fysico-chemisch behandelde gerecycleerde granulaten zijn vrijgesteld van de dwingende waarde voor de totaalconcentratie aan metalen. Als voor elk zwaar metaal de totaalconcentratie lager is dan de waarde voor vrij gebruik van uitgegraven bodem, vermeld in bijlage V van het VLAREBO, zijn gerecycleerde granulaten en fysico-chemisch behandelde granulaten vrijgesteld van de bepaling van de uitloging van zware metalen.
§1/1. De producent van de beoogde grondstof die de dwingende waarde voor totaalconcentratie aan zware metalen of de dwingende waarde voor uitloogbaarheid aan zware metalen overschrijdt, laat onderzoek uitvoeren naar de reinigbaarheid inclusief een tweede mening door een onafhankelijke kennisinstelling. Reinigbaar betekent dat voldaan wordt aan de dwingende waarden voor totaalconcentratie en voor uitloogbaarheid van zware metalen, vermeld in paragraaf 1, en de massa van het gereinigde materiaal minstens 60% bedraagt van de massa van het inputmateriaal. De tweede mening van de onafhankelijke kennisinstelling omvat de beoordeling van het onderzoek en het eigen advies. Het onderzoek naar reinigbaarheid en de tweede mening van de onafhankelijke kennisinstelling worden toegevoegd in de aanvraag voor grondstofverklaring.
Als de beoogde grondstof reinigbaar is, moet ze eerst gereinigd worden om het statuut grondstof te verkrijgen. De niet-gereinigde beoogde grondstof komt niet in aanmerking voor de verwerking tot een vormgegeven bouwstof. Het contract tussen de producent en de reinigingsfirma wordt toegevoegd in de aanvraag voor de grondstofverklaring.
Als de beoogde grondstof niet reinigbaar is, kan ze verwerkt worden volgens een specifieke receptuur tot een niet-vormgegeven bouwstof met druksterkte van minstens 6,0 N/mm2 of tot een vormgegeven bouwstof. De receptuur wordt bij de aanvraag van de grondstofverklaring gevoegd. Bij het beoogde gebruik wordt voldaan aan de uitloogbaarheidswaarden, vermeld in paragraaf 1, 3°.
Het uitvoeren van een onderzoek naar reinigbaarheid is niet nodig voor slakken van de metallurgie, gerecycleerde granulaten en fysico-chemisch behandelde gerecycleerde granulaten.
De minister kan de minimale onderdelen van het onderzoek naar reinigbaarheid bepalen.
```

### flemish-vlarema-2012 p-b3e93b9f9c477fbc54db8730 (cited by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A.
Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen. Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden. Het eenheidsreglement voor gerecycleerde granulaten vermeldt de proefmethode en de conformiteitscontrole van de pak-spraytest..
```

### flemish-vlarema-2012 p-528e52c232ea0807b93a792e (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 3. ...
```

### flemish-vlarema-2012 p-486e795730aa885584962b75 (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§1. De begrippen en definities, vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn van toepassing op dit besluit.
```

### flemish-vlarema-2012 p-1779a164b4b47395d7c3a512 (cited by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§2. In dit besluit wordt verstaan onder :
1° afgedankte EEA : EEA die afvalstoffen vormen in de zin van artikel 3, 1°, van het Materialendecreet, daaronder begrepen alle onderdelen, subeenheden en verbruiksmaterialen die deel uitmaken van het product op het moment dat het wordt afgedankt;
1°/1 afvalolie : alle soorten minerale, synthetische, plantaardige of dierlijke smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor ze oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsook smeerolie, olie voor turbines en hydraulische oliën;
2° ...;
3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;
4° baggerspecie : baggerspecie als vermeld in artikel 2, 35°, van het Bodemdecreet;
5° band : elke volle of luchtrubberband, met inbegrip van bandages, met uitzondering van fietsbanden;
6° batterij: elk toestel dat door rechtstreekse omzetting van chemische energie verkregen elektrische energie levert, met interne of externe opslag, en dat bestaat uit een of meer niet-oplaadbare of oplaadbare batterijcellen, -modules of -pakken. Het omvat ook een batterij die is voorbereid voor hergebruik, voorbereid voor herbestemming, herbestemd of geherfabriceerd als vermeld in artikel 3, lid 1, 1), van verordening (EU) 2023/1542. Een batterij als vermeld in artikel 1, lid 5, a) en b), van de voormelde verordening, valt niet onder deze definitie;
6° /1 bedrijfsrestafval: de fractie van bedrijfsafvalstoffen die niet selectief wordt aangeboden of ingezameld;
7° behandeld zuiveringsslib : zuiveringsslib dat overeenkomstig bijlage 2.3.1.D biologisch, chemisch of thermisch behandeld is door langdurige opslag of volgens een ander geschikt procedé, om de vergistbaarheid ervan en de hygiënische bezwaren tegen het gebruik ervan aanzienlijk te verminderen;
7° /1 beheerder van een onlinemarktplaats: iedere natuurlijke persoon of rechtspersoon die, al dan niet ten bezwarende titel, een onlinemarktplaats organiseert of beheert;
8° beoefenaar van een geneeskundig beroep : iedereen, bijvoorbeeld een arts, tandarts, dierenarts of verpleegkundige, die als werknemer of zelfstandige geneeskundige of diergeneeskundige behandelingen verstrekt;
9° betongranulaat : granulaat dat afkomstig is van het breken van beton;
9° /1 beveiligde zending: een van de hiernavolgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° bodem : de bodem, zoals gedefinieerd in artikel 2, 1°, van het Bodemdecreet;
11° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
11° /1 bouw- en sloopafval: afvalstoffen die geproduceerd worden door bouwwerkzaamheden en afkomstig zijn van de aangewende bouwmaterialen, exclusief hun verpakkingen, of afvalstoffen die geproduceerd worden door sloop-, renovatie- en ontmantelingswerkzaamheden nadat alle losse elementen verwijderd zijn die geen deel uitmaken van de constructie;
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (context by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-260e8a93758cdd9994ba9218 (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling.
```

### flemish-vlarema-2012 p-f441822c886667e5c51e502e (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
De kunstgrasvelden moeten worden aangelegd op een onderlaag die duidelijk herkenbaar gescheiden wordt van de onderliggende bodem die van nature aanwezig is. Het kunstgrasveld en de onderlaag worden zo ontworpen dat de uitloging van schadelijke stoffen in de bodem maximaal wordt voorkomen. De minister kan normen vastleggen voor de uitloging van schadelijke stoffen uit het kunstgrasveld en de onderlaag. De minister kan ook termijnen vastleggen waarbinnen bestaande kunstgrasvelden moeten voldoen aan de uitlogingsnormen.
```

### flemish-vlarema-2012 p-6e4ad417eefd9577e6f55fb0 (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
De kunstgrasvelden, ingestrooid met rubbergranulaat van gerecycleerde afvalbanden, moeten altijd vrij van rottend plantenafval worden gehouden.
Het rubbergranulaat dat verspreid raakt in de omgeving rond het kunstgrasveld, moet regelmatig worden opgeveegd en opgeruimd.
```

### flemish-vlarema-2012 p-7dc66cab50f4c9156a9211ff (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Bij vervanging van de kunstgrasmat moet worden gecontroleerd of de onderlaag nog een compacte structuur heeft. Scheurvormingen of onregelmatigheden moeten hersteld worden.
De onderlaag moet worden vervangen wanneer de belasting met schadelijke stoffen te hoog is. De minister kan hiervoor normen vastleggen
Bij afdanking van de kunstgrasvelden moeten alle componenten waaronder het rubbergranulaat, de kunstgrasmatten en de onderlaag afgevoerd worden naar inrichtingen die vergund zijn voor de verwerking van dergelijke afvalstoffen.
```

### flemish-vlarema-2012 p-e5301cb5f2c2254e6fa2631d (context by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM :
1° de inzamelaar, afvalstoffenhandelaar of -makelaar;
2° de inrichtingen voor het verwerken van afvalstoffen;
3° de afvalstoffenproducenten van bedrijfsafvalstoffen;
4° de gemeenten en de verenigingen van gemeenten, belast met het afvalstoffenbeheer;
5° de grondstoffenproducent;
6° de grondstoffengebruiker.
De verslaggeving kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-5b6f1c0eb054fd2258a9fee5 (context by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
§2. Het comité voor preventie en bescherming op het werk
heeft, naast de andere taken vermeld in deze afdeling, hoofdzakelijk tot taak alle middelen na te sporen en voor te stellen, alsook actief bij te dragen tot alles wat wordt ondernomen in het kader van de bedrijfsinterne milieuzorg. Om die taak te volbrengen, moet het inzonderheid adviezen uitbrengen en voorstellen formuleren over:
1° het beleid inzake bedrijfsinterne milieuzorg dat de onderneming voert;
2° het milieujaarverslag, vermeld in artikel 4.1.8.2, en de andere documenten, alsook de toelichting en inlichtingen die de exploitant respectievelijk de milieucoördinator overeenkomstig dit reglement aan het comité moeten verstrekken.".
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-6e34a2d9e53a566f1b3c41a2 (cited by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
ART 16. (vanaf 2026-11-03)
In artikel 4.1.12.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt het derde lid vervangen door wat volgt:
“Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-da6768b5379595ffade901dc (context by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
ART 17. (vanaf 2026-11-03)
Aan afdeling 4.2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 juni 2024, wordt een artikel 4.2.1.4 toegevoegd, dat luidt als volgt:
“Art. 4.2.1.4. Met behoud van de toepassing van artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, mag bij de bepaling van emissiegrenswaarden van de betrokken ingedeelde inrichting of activiteit voor indirecte lozingen van verontreinigende stoffen in water rekening worden gehouden met het effect van een afvalwaterzuiveringsinstallatie die buiten de ingedeelde inrichting of activiteit ligt, op voorwaarde dat:
1° een gelijkwaardig niveau van bescherming van het milieu in zijn geheel wordt gewaarborgd;
2° dat niet leidt tot een hoger niveau van milieuverontreiniging;
3° de exploitant er in overleg met de exploitant van de afvalwaterzuiveringsinstallatie voor zorgt dat de indirecte lozingen de naleving van de bepalingen van de vergunning van de afvalwaterzuiveringsinstallatie niet in gevaar brengen;
4° de vrijgekomen verontreinigende stoffen de werking van de afvalwaterzuiveringsinstallatie of de capaciteit met betrekking tot de recuperatie van hulpbronnen uit de stroom van de afvalwaterzuivering niet hinderen;
5° de vrijgekomen verontreinigende stoffen niet schadelijk zijn voor de gezondheid van het personeel dat in opvangsystemen en afvalwaterzuiveringsinstallaties werkt;
6° de afvalwaterzuiveringsinstallatie ontworpen en uitgerust is om de vrijgekomen verontreinigende stoffen te verminderen;
7° de totale belasting van de verontreinigende stoffen die uiteindelijk in het water terechtkomen, niet groter wordt dan als de emissies van de ingedeelde inrichting of activiteit zouden blijven voldoen aan de emissiegrenswaarden die overeenkomstig artikel 3.3.0.2, 2°, van dit besluit en artikel 1.9, 5°, van titel III van het VLAREM voor directe lozingen zijn vastgesteld, met behoud van de toepassing van strengere maatregelen die op grond van artikel 3.3.0.3, eerste lid, 3°, van dit besluit vereist zijn.”.
```

### flemish-vlarem-ii-1995 p-74f921c8b9790b0ffe307425 (context by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
§ 2. De exploitant doet in het geval van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies, onmiddellijk, en in het ander geval, zo spoedig mogelijk, en met gebruikmaking van de meest passende middelen, melding van het voorval en van de genomen en geplande maatregelen bij de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-46bc517d024009b6d26da1ee (cited by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
§ 3. In geval van een voorval, waarschuwt de exploitant onverwijld derden die gevolgen kunnen ondervinden van de emissie, met opgave van de maatregelen die ze kunnen treffen om het gevaar af te wenden of te beperken.
Het eerste lid is niet van toepassing als de voorschriften, vastgesteld door de federale overheid in het kader van de civiele bescherming, van toepassing zijn.
Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.
```

### flemish-vlarem-ii-1995 p-040477e7ef66aae526d87f58 (context by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
ART 4.2.1.4. (vanaf 2026-11-03)
Met behoud van de toepassing van artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, mag bij de bepaling van emissiegrenswaarden van de betrokken ingedeelde inrichting of activiteit voor indirecte lozingen van verontreinigende stoffen in water rekening worden gehouden met het effect van een afvalwaterzuiveringsinstallatie die buiten de ingedeelde inrichting of activiteit ligt, op voorwaarde dat:
1° een gelijkwaardig niveau van bescherming van het milieu in zijn geheel wordt gewaarborgd;
2° dat niet leidt tot een hoger niveau van milieuverontreiniging;
3° de exploitant er in overleg met de exploitant van de afvalwaterzuiveringsinstallatie voor zorgt dat de indirecte lozingen de naleving van de bepalingen van de vergunning van de afvalwaterzuiveringsinstallatie niet in gevaar brengen;
4° de vrijgekomen verontreinigende stoffen de werking van de afvalwaterzuiveringsinstallatie of de capaciteit met betrekking tot de recuperatie van hulpbronnen uit de stroom van de afvalwaterzuivering niet hinderen;
5° de vrijgekomen verontreinigende stoffen niet schadelijk zijn voor de gezondheid van het personeel dat in opvangsystemen en afvalwaterzuiveringsinstallaties werkt;
6° de afvalwaterzuiveringsinstallatie ontworpen en uitgerust is om de vrijgekomen verontreinigende stoffen te verminderen;
7° de totale belasting van de verontreinigende stoffen die uiteindelijk in het water terechtkomen, niet groter wordt dan als de emissies van de ingedeelde inrichting of activiteit zouden blijven voldoen aan de emissiegrenswaarden die overeenkomstig artikel 3.3.0.2, 2°, van dit besluit en artikel 1.9, 5°, van titel III van het VLAREM voor directe lozingen zijn vastgesteld, met behoud van de toepassing van strengere maatregelen die op grond van artikel 3.3.0.3, eerste lid, 3°, van dit besluit vereist zijn.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-723bd37b-8c35-461c-adfb-842edda7b253, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231, lk-8af59d96-0650-48cf-8368-a91e046d33e5, lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-723bd37b-8c35-461c-adfb-842edda7b253, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231, lk-8af59d96-0650-48cf-8368-a91e046d33e5, lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-723bd37b-8c35-461c-adfb-842edda7b253, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231, lk-8af59d96-0650-48cf-8368-a91e046d33e5, lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-b097d91e7d07110e22655d8b (cited by lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-8af59d96-0650-48cf-8368-a91e046d33e5)

```text
§3. De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven.
De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan de bedrijfsleiding, de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, aan de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd vóór 1 april van het jaar dat volgt op het eerste volledige jaar van bedrijvigheid.
Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-50471ecf0c8c20ddbb7acf1a (cited by lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-8af59d96-0650-48cf-8368-a91e046d33e5)

```text
Art. 4.1.9.2.4. §1. De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na het voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-a10daebf51c6540853aaf132 (cited by lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf)

```text
§2. De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4a7c69718220251226d76e69 (cited by lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling.
Onderafdeling 4.1.9.3. Milieubeheersystemen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7665d4d56fcf12d0e982ece4 (cited by lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.1. Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem.
Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-fdf796a1b93a529abe4101f0 (cited by lk-7bc1e8a8-5256-4214-ab51-4db923ee6231, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.2. §1. Het milieubeheersysteem bevat ten minste:
1° milieubeleidsdoelstellingen voor de continue verbetering van de milieuprestaties en de veiligheid van de ingedeelde inrichting of activiteit, die maatregelen omvatten voor:
a) de preventie en het beheer van afvalstoffen;
b) het beheer van grondstoffen en circulaire economie;
c) het optimaliseren van het waterbeheer, waaronder het waterhergebruik;
d) het optimaliseren van het energiebeheer, waaronder het gebruik van hulpbronnen;
e) het optimaliseren van het bodembeheer;
f) het optimaliseren van de externe veiligheid;
g) de vermindering van de impact op het klimaat;
2° de mate van opvolging van de voorstellen en adviezen van de milieucoördinator, vermeld in artikel 4.1.9.2.3;
3° de doelstellingen en milieuprestatie-indicatoren met betrekking tot belangrijke milieuaspecten, waarbij, als dat van toepassing is, rekening wordt gehouden met benchmarks van de relevante BBT-conclusies;
4° voor installaties waarvoor de verplichting geldt om een energieaudit uit te voeren of een energiezorgsysteem toe te passen op grond van artikel 6.5.1, 6.5.9 of 6.5.16 van het Energiebesluit van 19 november 2010, de resultaten van die audit of van de toepassing van het energiezorgsysteem en van de maatregelen om de aanbevelingen van die audit of dat energiezorgsysteem uit te voeren;
5° de maatregelen die zijn genomen om de milieudoelstellingen te verwezenlijken en risico’s voor de menselijke gezondheid of het milieu te voorkomen, met inbegrip van corrigerende en preventieve maatregelen waar nodig.
Als blijkt dat bepaalde aspecten uit het eerste lid niet van toepassing zijn, wordt daarvoor in een motivatie voorzien.
Als bepaalde aspecten uit het eerste lid al overeenkomstig andere relevante regelgeving zijn ontwikkeld en aan dit artikel voldoen, volstaat een verwijzing in het milieubeheersysteem naar de desbetreffende documenten.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-8660cb902ce1dedaa8e89eaa (cited by lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
§2. De mate van gedetailleerdheid en formalisering van het milieubeheersysteem is gerelateerd aan de aard, de omvang en de complexiteit van de ingedeelde inrichting of activiteit en alle mogelijke milieueffecten ervan.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-715f6ec62930308a40fbe6e4 (cited by lk-7bc1e8a8-5256-4214-ab51-4db923ee6231, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-32a36c8c864e229a3cbf978c (cited by lk-7bc1e8a8-5256-4214-ab51-4db923ee6231, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-28173713cba7b2d90b8cb6af (context by lk-8af59d96-0650-48cf-8368-a91e046d33e5)

```text
§2. De milieucoördinator geeft advies over elke voorgenomen investering die vanuit milieuoogpunt relevant kan zijn.
Dat advies wordt tijdig ingewonnen en het wordt voorgelegd aan het orgaan dat de beslissing neemt. Op verzoek van de milieucoördinator wordt die gehoord.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ae9c7e6c4331f20c3e1b730c (context by lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechnische een-heid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin-terne milieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aa74449171bcb7b198ee4ed7 (cited by lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake milieuweten-schappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-92aed85c975801910d0c3d5c (context by lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een vereniging van gemeenten met betrekking tot ingedeelde inrichtingen of activiteiten die geëxploiteerd worden door de gemeenten die bij die vereniging aangesloten zijn, of door een instelling die of bestuur dat onder die gemeenten ressorteert.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-dddbcca248128e1c23532fbe (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
19° in rubriek 2.3.1, a) wordt aan kolom 6 de code “M2” toegevoegd;
20° in rubriek 2.3.1, b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
21° in rubriek 2.3.2, a), 2°, en e), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
22° in rubriek 2.3.2, b), c), d) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
23° in rubriek 2.3.3, a), 2° en c), wordt aan kolom 6 de code “M2” toegevoegd;
24° in rubriek 2.3.4.1, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
25° in rubriek 2.3.4.1, c), e), f), g), h), j), k), l) en m), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
26° in rubriek 2.3.4.1, i), wordt in kolom 6 de letter “P” opgeheven;
27° in rubriek 2.3.4.2, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
28° in rubriek 2.3.4.2, c), d), e) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
29° in rubriek 2.3.4.2, f), wordt in kolom 6 de letter “P” opgeheven;
30° in rubriek 2.3.4.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
31° in rubriek 2.3.4.4 wordt aan kolom 6 de code “M1” toegevoegd;
32° in rubriek 2.3.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;
34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;
36° rubriek 2.3.9 wordt opgeheven;
37° in rubriek 2.3.11, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
38° in rubriek 2.3.13 wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aecd6a1302ac1db62410f4d5 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
39° in rubriek 2.3.14 wordt in kolom 2 de zinsnede “, 2.3.9” opgeheven en wordt in kolom 6 de letter “P” vervangen door de code “M2”;
40° rubriek 2.4.1 tot en met 2.4.7 worden vervangen door wat volgt:
“
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten
| a) | biologische behandeling | 1 | G,M,O,T,X | A | M1 | B,S
| b) | fysisch-chemische behandeling | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | 1 | G,M,O,T,X | A | M1 | B,S
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | 1 | E,G,O,M,T, X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | 1 | E,G,O,M,T, X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | biologische behandeling, zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-975b3200927ca5b8a27bb143 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 5.59.1.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging on-dergaat, de voorwaarden voor nieuwe installaties.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-1995 p-dd3808e7ed91887bf250ed8b (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
1° | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | ,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
2° | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | M,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
b) | verontreinigd behandeld houtafval | 1 | M,O,T | B | M2 | A
c) | afgewerkte olie | 1 | M,O,T | B | M2 | A
d) | […]
e) | niet-gevaarlijke huishoudelijke afvalstoffen | 1 | M,O,T | B | M2 | A
f) | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | 1 | M,O,T | B | M2 | A
g) | vast niet-risicohoudend medisch afval | 1 | G,M,O,T | B | M2
h) | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | 1 | G,M,O,T | A | M2 | A
i) | krengen in dierencrematoria | 1 | G,M,O,T
j) | andere niet-gevaarlijke afvalstoffen | 1 | M,O,T | B | M2 | A
k) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | A
l) | dierlijk afval, met uitzondering van krengen in dierencrematoria | 1 | G,M,O,T | B | M2 | A
m) | waterzuiveringsslib | 1 | M,O,T | B | M2 | A
Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)
2.3.4.2. | opslag en meeverbranding van:
```

### flemish-vlarem-ii-1995 p-c2e5a875ecacf82f577f2af0 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
a) | biomassa-afval :
1° | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
2° | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | M,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
b) | verontreinigd behandeld houtafval | 1 | M,O,T | B | M2 | A
c) | afgewerkte olie | 1 | M,O,T | B | M2 | A
d) | andere niet-gevaarlijke afvalstoffen | 1 | M,O,T | B | M2 | A
e) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | A
f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | 1 | G,M,O,T | | | A
g) | Waterzuiveringsslib | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
a) | categorie 3: stortplaats voor inerte afvalstoffen
1° | stortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A
2° | monostortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-1995 p-cce8b40abf008f8f3e1456a2 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
1° | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | 1 | G,O,W | A | M2 | B
2° | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | 1 | G,O,W | A | M2 | B
3° | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | 1 | G,O,W | A | M2 | B
4° | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | 1 | G,O,W | A | M2 | B
5° | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | 1 | G,O,W | A | M2 | B
6° | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | 1 | G,O,W | A | M2 | B
c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
1° | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | 1 | G,O,W | A | M2 | B
2° | monostortplaats voor gevaarlijke afvalstoffen | 1 | G,O,W | A | M2 | B
3° | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | G,O,W | B | M2 | B
4° | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
a) | monostortplaatsen voor bagger- of ruimingsspecie | 1 | N,O,W | B | M2 | A
b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | 2 | O,T
c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | 2 | O,T | | | A
d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
2.3.10. | […]
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-6c3cb87c9dc7cd0267fd6008 (cited by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening.
Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4dd1354f5f6240e667e752e2 (context by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§7. De milieucoördinator past de normen en codes van goede praktijk toe die voor de uitvoering van de taken in het Vlaamse Gewest van toepassing zijn.
De documenten die de milieucoördinator aflevert, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om minstens na te gaan of aan de reglementaire voorschriften is voldaan. De verslagen van de trimestriële controles en de jaarverslagen worden ondertekend door de milieucoördinator.
Het is de milieucoördinator verboden vertrouwelijke gegevens kenbaar te maken aan derden, zelfs na het beëindigen van de functie, waarvan die ten gevolge van de opdrachten kennis heeft gekregen.
De milieucoördinator voert de taken kwalitatief goed uit. De milieucoördinator neemt daarbij een objectieve en onafhankelijke houding aan.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-de873ac9a6863cdfaed9b2b3 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§2. De externe audit, vermeld in paragraaf 1, gaat na of het milieubeheersysteem en de uitvoering ervan conform artikel 4.1.9.3.2 is en, in voorkomend geval, conform artikel 2.4.1 van titel III van het VLAREM van 16 mei 2014.
De externe auditor is een van de volgende instanties of personen:
1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en markttoezicht betreffende het verhandelen van producten en tot intrekking van Verordening (EEG) nr. 339/93, is geaccrediteerd als certificatie-instelling voor managementsystemen;
2° een natuurlijke of rechtspersoon die overeenkomstig artikel 2, lid 20, van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie een vergunning als milieuverificateur heeft verkregen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-5236ee39aa5ceed87a2df75f (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2.
Onderafdeling 4.1.9.4. EMAS-registratie
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-1e6806025bfe1e9c1da96a6a (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.4.1. Voor de toepassing in het Vlaamse Gewest van de EMAS-verordening van 25 november 2009, en rekening houdend met het samenwerkingsakkoord van 12 mei 2017 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijke Gewest betreffende de uitvoering van deze verordening wordt voor het Vlaamse Gewest het Departement Omgeving aangewezen als bevoegde instantie die belast is met de registratie van de organisaties, de weigering en de vernieuwing van de registraties, de inschrijving, schorsing of schrapping van de organisaties uit het register, alsook met de toepassing van de voorschriften voor het registratieproces, vermeld in artikel 12 van de vermelde verordening, en de uitvoering van alle overige opdrachten die ingevolge de vermelde verordening van de bevoegde instantie worden verwacht.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-c5248df489af2d1375c21406 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| c) | vervaardigen van papier op basis van oud papier (meer dan 60%) met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| d) | vervaardigen van speciaal papier en karton, met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | - | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| e) | de fabricage, in industriële installaties, van papier of karton met een productiecapaciteit van meer dan 20 ton per dag (Er kan overlapping zijn met rubriek a) tot en met d).) | 1 | E,M,X,Yk | A | M1 | O,S
”;
154° in rubriek 34.1, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
155° in rubriek 34.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-05130386804cfc4eac28da1d (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
156° in rubriek 36.1 en 36.2 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
157° rubriek 36.3, 2°, wordt opgeheven;
158° in rubriek 38.1 wordt aan kolom 6 de code “M2” toegevoegd;
159° in rubriek 39.5, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
160° in rubriek 41.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
161° in rubriek 41.4, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
162° in rubriek 41.7 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
163° in rubriek 41.9, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
164° in rubriek 41.10 wordt in kolom 2 tussen de woorden “of het verven” en de woorden “van textielvezels” de woorden “of afwerken” ingevoegd en wordt in kolom 6 de letter “P” vervangen door de code “M1”;
165° rubriek 41.11 wordt opgeheven;
166° in rubriek 42.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
167° in rubriek 42.2.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
168° in rubriek 42.2.2 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
169° in rubriek 42.5 wordt aan kolom 6 de code “M2” toegevoegd;
170° in rubriek 43.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
171° in rubriek 43.3, 1°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
172° in rubriek 43.3, 2°, wordt in kolom 6 de letter “P” vervangen door de code “M1”;
173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;
174° in rubriek 44.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
175° in rubriek 44.2, 3° a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-80a4412a3e8a5f147a7c178e (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
176° rubriek 45.1 wordt vervangen door wat volgt:
“
45.1. | De exploitatie van slachthuizen:
| a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
| | 1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
| | 2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
| b) | voor pluimvee en konijnen:
| | 1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
| | 2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
| c) | rituele slachtingen in het kader van godsdienstbeleving | 3
| d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
”;
177° in rubriek 45.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
178° in rubriek 45.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
179° in rubriek 45.4 wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
180° in rubriek 45.5, wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
181° rubriek 45.6, a), 3°, wordt vervangen door wat volgt:
“
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | | B | M2
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | | B | M2
```

### flemish-vlarem-ii-1995 p-865393b7d344774e52d9f749 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
42.1. | automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals personenwagens, autobussen, tractoren, opleggers) | 1 | M | B | M2 | A
42.2. | Scheepswerven
42.2.1. | Scheepswerven | 1 | M | B | M2 | A
42.2.2. | inrichtingen voor het bouwen van, en het verven of de verwijdering van verf van schepen met een capaciteit voor schepen van 100 m lang of langer opmerking: Er kan een overlapping zijn met subrubriek 42.2.1. | 1 | M | A | M1 | A
42.3. | inrichtingen voor de bouw en reparatie van luchtvaartuigen | 1 | | B | | A
42.4. | inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
42.5. | Spoorwegmaterieelfabrieken | 1 | | B | M2 | A
43. | Stookinstallaties opmerking: Stookinstallaties waarin afvalstoffen worden verwerkt of worden verbrand, zijn zowel ingedeeld in rubriek 2.3.4 als in 43.
43.1. | het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerkingen:
1° | a) | 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas | 3
b) | 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas | 3
c) | 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b) | 3
2° | a) | meer dan 2000 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, a) of b) | 2
b) | meer dan 500 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, c) | 2
3° | meer dan 5000 kW | 1 | M | B | M2 | A
43.2. | […]
```

### flemish-vlarem-ii-1995 p-e1fe4bcb45eb84aa382d5bc3 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
43.3. | het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1 en 43.4.
1° | meer dan 20 MW tot 50 MW | 1 | M,E | B | M2 | A
2° | 50 MW of meer | 1 | M,E,X | B | M1 | A,S
43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A
44. | Vetten, wassen, oliën, paraffine, glycerine, stearine, harsen en andere niet voor voeding bestemde soortgelijke producten (zie ook rubriek 2.1.1)
44.1. | vetsmelterijen met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 200 kW | 2
2° | meer dan 200 kW | 1 | M | B | M2 | A
44.2. | andere inrichtingen voor het vervaardigen of behandelen van plantaardige of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen dan de inrichtingen, vermeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
44.3. | opslagplaatsen voor vetten, wassen, oliën of andere niet-eetbare vetstoffen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T
45. | Voedings- en genotmiddelenindustrie (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1. | De exploitatie van slachthuizen:
a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
```

### flemish-vlarem-ii-1995 p-522f84e840016a5a2a340408 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
b) | voor pluimvee en konijnen:
1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
c) | rituele slachtingen in het kader van godsdienstbeleving | 3
d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
45.2. | smelterijen van voedingsvetten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
45.3. | inrichtingen voor het bereiden van voedingsvetten van plantaardige of dierlijke oorsprong: oliën, vetten, margarines, gelatine enzovoort, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
```

