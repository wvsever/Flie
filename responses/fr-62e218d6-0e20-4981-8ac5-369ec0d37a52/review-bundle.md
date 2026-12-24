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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 }
]
```

## lk-00b45890-6c1a-4710-b73a-7f270394b828

- inputSha256: `7e21f3514caed37548dc39c37329d0f92a8b17da4b31e7e8e64296806a1cde09`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-545e0c9c1813f1601d674a9f (context), flemish-vlarema-2012/p-e557cccc2d278e7480b07dc3 (cited), flemish-vlarema-2012/p-f0bb5331d332d52b52b57b9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-00b45890-6c1a-4710-b73a-7f270394b828","kind":"obligation","title":"VLAREMA art. 7.1.1 (version from 1 July 2024): identification numbers of waste producers, carriers, collectors and processors are the KBO enterprise number for Belgian companies, the VAT number abroad (or name and address if there is none), the KBO establishment unit number for Belgian establishments, the enterprise identification number with the establishment address for foreign establishment units, the IMO or MMSI number with the berth address for sea ships and 'particulier' for private persons; the waste producer must give the identification number of the place of production to the collector, dealer, broker or processor on request, and if it gives no establishment unit number they may use the enterprise number with the name and address of the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"Als in dit hoofdstuk verwezen wordt naar identificatienummers van afvalstoffenproducenten, vervoerders van afvalstoffen, inzamelaars, afvalstoffenhandelaars of -makelaars, of afvalstoffenverwerkers worden daarmee de volgende identificatienummers bedoeld:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"1° voor Belgische ondernemingen: het ondernemingsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;\n2° voor ondernemingen die in het buitenland gevestigd zijn: het btw-nummer. Als de onderneming geen btw-nummer heeft, volstaat de vermelding van de naam en het adres;\n3° voor Belgische vestigingseenheden: het vestigingseenheidsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"6° voor particulieren: de aanduiding “particulier”."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"De afvalstoffenproducent is verplicht om het identificatienummer van de productieplaats van de afvalstoffen mee te delen aan de inzamelaar, de afvalstoffenhandelaar of -makelaar of de afvalstoffenverwerker als die daarom vraagt, met het oog op een efficiënte tracering van de afvalstoffen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"Als de afvalstoffenproducent ondanks de verplichting, vermeld in het tweede lid, het vestigingseenheidsnummer van de productieplaats niet meedeelt aan de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalverwerker, kunnen die het identificatienummer van de onderneming gebruiken als identificatienummer, gecombineerd met de naam en het adres van de vestigingseenheid."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"4° voor buitenlandse vestigingseenheden: het identificatienummer van de onderneming, gecombineerd met het adres van de vestigingseenheid;\n5° voor zeeschepen: het IMO-nummer of MMSI-nummer, gecombineerd met het adres van de ligplaats van het schip;"}],"actor":{"text":"The waste producer (for example a contractor whose waste is collected).","evidenceIds":["e4"]},"action":{"text":"Gives the identification number of the place where the waste was produced to the collector, dealer, broker or processor when asked, for efficient tracing.","evidenceIds":["e4"]},"conditions":[{"text":"Identification numbers in the registration chapter are (art. 7.1.1, first paragraph, 1° to 6°, the complete list): the KBO enterprise number for Belgian companies; the VAT number for foreign companies (name and address if they have none); the KBO establishment unit number for Belgian establishment units; the enterprise identification number combined with the establishment address for foreign establishment units; the IMO or MMSI number combined with the berth address for sea ships; and \"particulier\" for private persons.","evidenceIds":["e1","e2","e6","e3"]}],"exceptions":[{"text":"If the producer does not give the establishment unit number, the recipient may use the enterprise number combined with the name and address of the establishment unit.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 7.1.1 is shown in its version 'vanaf 2024-07-01' (Codex version 1512922) with no end date, and the consolidation lists no future version of it; the archived VLAREMA amending decree of 5 June 2026 (flemish-vlarema-amendment-decree-2026-06-05, from 23 July 2026) does not amend it. Amendments after the archive date were not verified.","A temporary construction site normally has no KBO establishment unit; how the place of production of site waste is identified (enterprise number plus site address, or the client) is not settled by this text.","For Flie: the company record could hold the enterprise and establishment numbers the office enters, and a site the address to give a collector; Flie does not look up the KBO.","LR5 improvement 2026-12-24: the condition now lists all six identification categories of art. 7.1.1, first paragraph, adding 4° foreign establishment units (enterprise identification number with the establishment address) and 5° sea ships (IMO or MMSI number with the berth address) (e6), as three reviews asked; 4° can matter for a foreign contractor's Flemish establishment. The currency limitation now records that the archive shows no later or future version.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-13f546c3-b422-4444-90b9-8591a2cf451f

- inputSha256: `fef90b058b6895224c494785be73d8784e5a6bc52fd035a1ef9638ac264373f0`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-167111a71853647bb94719a5 (context), flemish-vlarema-2012/p-8126b1fdbf263d247510ce96 (cited), flemish-vlarema-2012/p-27992fd4b02b5586b8fd12f8 (context), flemish-vlarema-2012/p-3dfc4130cb203197cba5e1a6 (context), flemish-vlarema-2012/p-bde5aea1c8e6ae8b253fd14c (cited), flemish-vlarema-2012/p-829637951309e1486bd5123c (context), flemish-vlarema-2012/p-9d235f647e279acbd9d61269 (context), flemish-vlarema-2012/p-7ba4fac81b153dd72a1dfaca (cited), flemish-vlarema-2012/p-be01e6a2ede72a0d4baa74ad (cited), flemish-vlarema-2012/p-1685ef233b4e3e608b882ca5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-13f546c3-b422-4444-90b9-8591a2cf451f","kind":"obligation","title":"VLAREMA art. 6.1.1.3 (version from 16 December 2016): collectors, waste dealers and brokers, and waste producers that make their own arrangements for their waste, must have the waste transported to a processor permitted for it (where different wastes are offered separately, the collector, dealer or broker chooses a suitable processor for each), ensure a correctly completed identification form under art. 6.1.1.2, keep a waste register under subsection 7.2.1, and, where the producer does not transport the waste itself, use a carrier registered under art. 6.1.2.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-8126b1fdbf263d247510ce96","versionId":"1301968","versionStart":"2016-12-16","quote":"Inzamelaars, afvalstoffenhandelaars of -makelaars en afvalstoffenproducenten die zelf regelingen treffen voor hun afvalstoffen, moeten de volgende algemene voorwaarden naleven :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-8126b1fdbf263d247510ce96","versionId":"1301968","versionStart":"2016-12-16","quote":"1° de afvalstoffen moeten worden vervoerd naar een verwerker die vergund is voor de verwerking van die afvalstoffen. Als verschillende afvalstoffen gescheiden worden aangeboden, moet de inzamelaar, afvalstoffenhandelaar of -makelaar voor elke afvalstof een gepaste verwerker kiezen;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-8126b1fdbf263d247510ce96","versionId":"1301968","versionStart":"2016-12-16","quote":"2° ze moeten zorgen voor een correct ingevuld identificatieformulier als vermeld in artikel 6.1.1.2;\n3° ze moeten een afvalstoffenregister bijhouden als vermeld in onderafdeling 7.2.1;\n4° als het afval niet door de afvalstoffenproducent wordt vervoerd, moet het vervoer van de afvalstoffen uitgevoerd worden door een vervoerder die geregistreerd is overeenkomstig artikel 6.1.2.1."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;\n4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-be01e6a2ede72a0d4baa74ad","versionId":"1499491","versionStart":"2024-04-08","quote":"De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen."}],"actor":{"text":"Collectors, waste dealers and brokers, and waste producers that make their own arrangements for their waste (for example a construction company that itself takes its site waste to a processor).","evidenceIds":["e1"]},"action":{"text":"Have the waste transported to a permitted processor (the collector, dealer or broker choosing a suitable processor for each separately offered waste), ensure a correct identification form, keep a waste register and use a registered carrier when the producer does not transport the waste itself.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to a producer only where it makes its own arrangements for its waste rather than handing it to a collector.","evidenceIds":["e1"]}],"exceptions":[{"text":"Point 2° requires the identification form 'as referred to in art. 6.1.1.2'. That article requires a form during the transport of all waste except the transports it lists in § 1, first paragraph, 1° to 10°, among them the self-employed person or small undertaking with fewer than ten employees, not a waste processor, that brings waste it produced to collection points (3°) and the producer of waste from maintenance services provided at third parties that brings that waste to its own premises or to a processing facility (4°). Art. 6.1.1.3 itself does not repeat these exceptions; read together, the form duty of point 2° follows the scope of art. 6.1.1.2 (a reading of the cross-reference). An exception from the form keeps the obligation to hand over business waste against a delivery receipt under art. 25 of the Materials Decree.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Point 4° requires a carrier 'registered in accordance with art. 6.1.2.1'. That article requires no registration for transit transport through the Flemish Region, excludes the actors of art. 6.1.1.2 § 1, first paragraph, 5° to 7° (take-back and reuse actors) from the carrier registration duty, and requires a carrier deemed registered under art. 6.1.4.1 to show this at the request of the competent authority. These are exceptions to the carrier registration duty, not to the identification form; an exception from the form does not exempt a carrier from registration, or the reverse.","evidenceIds":["e3","e7","e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 6.1.1.3 is shown in a single version (Codex version 1301968, from 16 December 2016) with no end date, and the consolidation lists no future version of it; the archived VLAREMA amending decree of 5 June 2026 (flemish-vlarema-amendment-decree-2026-06-05, from 23 July 2026) does not amend it. Arts. 6.1.1.2 and 6.1.2.1 are cited in their versions from 23 July 2026 (1546449) and 8 April 2024 (1499491). Amendments after the archive date were not verified.","The identification-form duty has its own exceptions in art. 6.1.1.2 § 1 (see lk-aaf59c65-3da7-4d54-8bef-a58dee5325be); the register content is in subsection 7.2.1, which was not in this batch and was not re-read. Point 4° implies that a producer may transport its own waste without a registered carrier; the definition of 'carrier' (art. 1.2.1 § 2, 85°: transport on behalf of third parties) is in lk-98967093-2fbd-482e-8a41-02c99d9e0050 and lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, and the transport conditions that still bind such a producer are in art. 6.1.1.1 (lk-470a2ac8-80f7-47d5-8d50-a412f135d245).","Whether a given construction company 'makes its own arrangements' depends on its contracts with collectors; Flie should let the office record the processor, carrier and form references as the company's own data and not certify compliance.","LR5 improvement 2026-12-24: the exceptions that the cross-references of points 2° and 4° bring in are now stated separately: the identification-form exceptions of art. 6.1.1.2 § 1 (examples 3° and 4°, e4-e5), which keep the delivery-receipt obligation under art. 25 of the Materials Decree (e6), and the carrier-registration exceptions of art. 6.1.2.1 (transit, the 6.1.1.2 § 1, 5° to 7° actors, deemed registration under art. 6.1.4.1; e7-e9); the one is not treated as the other. The currency limitation records that the archive shows no later or future version.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2079112d-23e1-48c7-b360-78926c79860f

- inputSha256: `bd063dc7f208397068aa4df776453ee09c9034c971e9ec6633b03a8f695bc5ef`
- dependencyDigests: `{"lk-30ced50c-ccb3-4194-99aa-1d06d6dd743e": "4c842eb9237bf285ca692f1228b4ca89c67f9de283b25550314e908a6d24025b"}`
- passages: flemish-vlarema-2012/p-73413d8898837e054602045c (context), flemish-vlarema-2012/p-b3e93b9f9c477fbc54db8730 (cited), flemish-vlarema-2012/p-528e52c232ea0807b93a792e (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2079112d-23e1-48c7-b360-78926c79860f","kind":"threshold","title":"VLAREMA art. 2.3.2.1 § 2 (version from 29 June 2024) with art. 1.2.1 § 2, 3° (version from 23 July 2026), supplementing lk-30ced50c-ccb3-4194-99aa-1d06d6dd743e, which states the § 2 derogation for asphalt materials: asphalt granulate is granulate from breaking up or milling asphalt pavements; the PAH totals of annex 2.3.2.A that apply to it may also be tested qualitatively with infrared spectroscopy without a prior pak-spray test (clear peaks mean the limits are deemed not met); and the unit regulation for recycled aggregates sets the test method and the conformity check of the pak-spray test","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Het eenheidsreglement voor gerecycleerde granulaten vermeldt de proefmethode en de conformiteitscontrole van de pak-spraytest"}],"actor":{"text":"The producer of asphalt granulate, recycled bituminous granulate or asphalt screening sand intended as raw material for use as building material.","evidenceIds":["e1","e4"]},"action":{"text":"May test the PAH totals of annex 2.3.2.A qualitatively with infrared spectroscopy without a prior pak-spray test, and applies the test method and conformity check of the pak-spray test set in the unit regulation for recycled aggregates.","evidenceIds":["e3","e5","e6"]},"conditions":[{"text":"Asphalt granulate means granulate from breaking up or milling asphalt pavements (art. 1.2.1 § 2, 3°).","evidenceIds":["e4"]},{"text":"If the infrared spectroscopy shows clear peaks, the limits are deemed not met.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 2.3.2.1 is shown in a single version 'vanaf 2024-06-29' (Codex version 1499125) with no end date and no future version, and art. 1.2.1 in its version from 23 July 2026 (1546414). Annex 2.3.2.A (the PAH totals) and the unit regulation for recycled aggregates (test method and conformity check) were not read here, so neither the limit values nor the test method are restated.","The § 2 derogation (mineral-oil total not required, PAH totals of annex 2.3.2.A, assessment with the pak-spray test, infrared confirmation and GC-MS counter-test) is stated in the ACTIVE record lk-30ced50c-ccb3-4194-99aa-1d06d6dd743e and is not restated here as a rule; quotations e1 to e3 are kept as context for the supplementing statements.","Tar-containing asphalt is managed as hazardous waste under other provisions not read here; non-tar asphalt rubble is a separate stream under art. 4.3.2 § 1, 25°.","For Flie: a road-works site could keep the spray-test or infrared result supplied by the office or the crusher as a document; Flie does not interpret test results. A road-works contractor whose milled asphalt is processed is concerned only indirectly; the article sets criteria for the material and its producer.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found that this record duplicated the § 2 rule of the ACTIVE record lk-30ced50c-ccb3-4194-99aa-1d06d6dd743e and asked for a merge into it. lk-30ced50c is not assigned to this improvement and cannot receive a MERGED_FROM back-edge here, so this record is narrowed instead to what lk-30ced50c does not hold (the asphalt granulate definition, the infrared test without prior spray test, e5, and the unit-regulation reference, e6), with a DEPENDS_ON edge to it. The actor is limited to the producer; the contractor's relevance is moved to the limitations. Carrying these statements into lk-30ced50c and retiring this record as MERGED remains possible in a later improvement of lk-30ced50c.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-30ced50c-ccb3-4194-99aa-1d06d6dd743e","evidenceIds":["e1","e2"],"note":"The derogation of art. 2.3.2.1 § 2 itself (no mineral-oil total, PAH totals of annex 2.3.2.A, pak-spray test with infrared confirmation and GC-MS counter-test) is stated in lk-30ced50c; this record adds only the definition of asphalt granulate, the infrared test without prior spray test and the reference to the unit regulation."}]}
```

## lk-6ec50650-bd77-4920-91e3-2974e3067536

- inputSha256: `26cc7cbd964ccc78bb766f3cf1c89c9cf627258f1e1bc10e0c4687af9e6af69d`
- dependencyDigests: `{"lk-98967093-2fbd-482e-8a41-02c99d9e0050": "a63977a7d002213bf06fb0671ea115e45d22d2a5fa5659fba53982315ddaa768"}`
- passages: flemish-vlarema-2012/p-7ba4fac81b153dd72a1dfaca (context), flemish-vlarema-2012/p-be01e6a2ede72a0d4baa74ad (cited), flemish-vlarema-2012/p-1685ef233b4e3e608b882ca5 (context), flemish-vlarema-2012/p-3dfc4130cb203197cba5e1a6 (context), flemish-vlarema-2012/p-bde5aea1c8e6ae8b253fd14c (cited), flemish-vlarema-2012/p-829637951309e1486bd5123c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ec50650-bd77-4920-91e3-2974e3067536","kind":"exception","title":"VLAREMA art. 6.1.2.1 § 2, second paragraph (version from 8 April 2024), with art. 6.1.1.2 § 1, first paragraph, 5° to 7° (version from 23 July 2026): excluded from the registration duty as carrier of waste are the supplier of goods that, under a take-back duty, acceptance duty or voluntary take-back and on a delivery of goods, brings empty packaging or discarded goods to its premises or to a collection point for discarded goods; the holder of waste that returns the waste to its supplier of similar goods under such a scheme; and the reuse centre or WEEE reuse centre that moves collected discarded electrical and electronic equipment, visually pre-selected for reusability, to a WEEE reuse centre for preparation for reuse","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-be01e6a2ede72a0d4baa74ad","versionId":"1499491","versionStart":"2024-04-08","quote":"De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;\n6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;\n7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;"}],"actor":{"text":"The take-back and reuse actors listed in art. 6.1.1.2 § 1, first paragraph, 5° to 7°.","evidenceIds":["e1","e2"]},"action":{"text":"Need not hold a registration as carrier of waste for the listed transports.","evidenceIds":["e1"]},"conditions":[{"text":"The supplier brings empty packaging or discarded goods on the occasion of a delivery of goods, under a take-back duty (terugnameplicht), acceptance duty (aanvaardingsplicht) or voluntary take-back, to its premises or a collection point for discarded goods (5°); the holder returns the waste to its supplier of similar goods under such a scheme (6°); the reuse centre moves visually pre-selected discarded electrical and electronic equipment to a WEEE reuse centre for preparation for reuse (7°).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…); art. 6.1.2.1 is shown in a single version (Codex version 1499491, from 8 April 2024) with no end date; the consolidation lists no future version of it, and the archived VLAREMA amending decree of 5 June 2026 does not amend subsection 6.1.2. Amendments after the archive date were not verified. Art. 6.1.1.2 is cited in its version from 23 July 2026 (1546449).","The registration duty from which these actors are excluded, the transit exception and the carrier definition are stated in lk-98967093-2fbd-482e-8a41-02c99d9e0050. The excluded actors are take-back and reuse actors, not builders, so this exclusion does not normally concern a construction company.","Second reading by Fable (10 December 2026), kept as a reading and not as a rule: a company whose own activities produce the waste is its waste producer (Materials Decree art. 3, 4°, quoted in lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, e9); on the wording of art. 1.2.1 § 2, 85° (transport 'in opdracht van derden', quoted in lk-98967093-2fbd-482e-8a41-02c99d9e0050, e2) a construction company that carries the waste of its own works with its own vehicles is not a 'vervoerder van afvalstoffen', and arts. 6.1.1.1, 2° and 7°, and 6.1.1.3, 4°, treat the producer that transports its own waste separately from the carrier. That producer still has to follow the transport conditions of art. 6.1.1.1 and the identification-form rules. Not settled by the saved texts: who is the producer when a main contractor, subcontractor or client is involved, and so whether a contractor that carries waste from another party's works acts on behalf of third parties; no OVAM guidance on this is archived. This is a reading of the text, not legal advice.","Flie may store a carrier's registration number and expiry as the company's own data; it cannot confirm a registration with OVAM.","LR5 improvement 2026-12-24: split from the compound record lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined separate rules of arts. 6.1.2.1 to 6.1.2.3 with different actors and triggers; the registration duty itself, the transit exception, the carrier definition and the proof duty of a deemed-registered carrier are already stated in lk-98967093-2fbd-482e-8a41-02c99d9e0050 and are not restated. Quotations re-checked against the archived text. This record states the exclusion of art. 6.1.2.1 § 2, second paragraph.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 6.1.2.1 § 2, second paragraph (exclusion of the art. 6.1.1.2 § 1, 5° to 7° actors from carrier registration)."},{"type":"EXCEPTION_TO","target":"lk-98967093-2fbd-482e-8a41-02c99d9e0050","evidenceIds":["e1"],"note":"Art. 6.1.2.1 § 2, second paragraph, excludes these actors from the carrier registration duty stated in lk-98967093 (art. 6.1.2.1 § 1)."}]}
```

## lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d

- inputSha256: `6fdaa5b5f5d8a7433696b72f426784e1daec85ad0f78758af37349620014318e`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-7799977af4d3478367b9d812 (context), flemish-vlarema-2012/p-681496ae9ae30fe1205de632 (cited), flemish-vlarema-2012/p-890d9fb6575361f3ce9f161e (cited), flemish-vlarema-2012/p-35dd1bd722d190f22f010f56 (cited), flemish-vlarema-2012/p-c9ed25bacebbdfb1a81e6d26 (context), flemish-vlarema-amendment-decree-2026-06-05/p-bc426708a8f0cc5eedb45e65 (context), flemish-vlarema-amendment-decree-2026-06-05/p-8069db6b630a7dc29a48d6a6 (cited), flemish-vlarema-amendment-decree-2026-06-05/p-44e50d26759672f94c72af22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d","kind":"prohibition","title":"VLAREMA art. 5.3.13.1 (version from 23 July 2026): the use of plastic waste bags not produced from recycled plastics is prohibited from 1 January 2021; the minimum recycled content is 80% from 1 January 2021 and 90% from 1 January 2025, each time at least half of it recycled post-consumer plastics (the 90% is the wording from 23 July 2026; the amending decree of 5 June 2026 replaced '100%'); the closing drawstrings are not covered; declared recycled content must be proved by a certified management system (such as QA-CER or equivalent) issued by an accredited body; excepted are biodegradable bags for green or vegetable, fruit and garden waste, bags for risk medical waste, bags for asbestos-containing materials and bags for building rubble, and the minister may add exceptions; stocks bought before the prohibition could be used for at most six months after it started","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-681496ae9ae30fe1205de632","versionId":"1546441","versionStart":"2026-07-23","quote":"§ 1. Het gebruik van kunststoffen afvalzakken die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2021."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-681496ae9ae30fe1205de632","versionId":"1546441","versionStart":"2026-07-23","quote":"Het minimaal gehalte aan gerecycleerde kunststoffen in afvalzakken is vastgelegd op:\n1° 80% vanaf 1 januari 2021, waarvan minstens de helft bestaat uit gerecycleerde postconsumer kunststoffen;\n2° 90% vanaf 1 januari 2025, waarvan minstens de helft bestaat uit gerecycleerde postconsumer kunststoffen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-681496ae9ae30fe1205de632","versionId":"1546441","versionStart":"2026-07-23","quote":"Het verbod is niet van toepassing op de treklinten van de afvalzak die dienen om de afvalzak te sluiten."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-681496ae9ae30fe1205de632","versionId":"1546441","versionStart":"2026-07-23","quote":"Bij het inzetten van gerecycleerde kunststoffen dient het gedeclareerde gehalte gerecycleerde kunststoffen bewezen te worden door een gecertificeerd management systeem (zoals QA-CER of gelijkwaardig) dat uitgereikt wordt door een geaccrediteerde instelling, die oorsprong en gehalte gerecycleerde kunststoffen in de zakken garandeert."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-890d9fb6575361f3ce9f161e","versionId":"1546441","versionStart":"2026-07-23","quote":"§ 2. Op het verbod vermeld in § 1 gelden volgende uitzonderingen:\n1° biodegradeerbare afvalzakken bestemd voor groen- of gft-afval;\n2° afvalzakken bestemd voor risicohoudend medisch afval, zoals bedoeld in artikel 5.2.3.3;\n3° afvalzakken bestemd voor asbesthoudende materialen;\n4° afvalzakken bestemd voor bouwpuin."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-890d9fb6575361f3ce9f161e","versionId":"1546441","versionStart":"2026-07-23","quote":"De minister kan bijkomende uitzonderingen voorzien om rekening te houden met milieuoverwegingen of met vereisten inzake hygiëne of veiligheid. De minister kan de eigenschappen en de voorwaarden nader vaststellen waaraan de afvalzakken, waarvoor een uitzondering wordt voorzien, moeten voldoen."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-35dd1bd722d190f22f010f56","versionId":"1546441","versionStart":"2026-07-23","quote":"§ 3. Het gebruik van kunststoffen afvalzakken zonder gerecycleerde kunststoffen wordt voor bestaande voorraden die aangekocht werden voor de ingangsdatum van het verbod, toegelaten tot maximaal 6 maanden na de ingang van het verbod."},{"id":"e10","sourceId":"flemish-vlarema-amendment-decree-2026-06-05","passageId":"p-8069db6b630a7dc29a48d6a6","versionStart":"2026-07-23","quote":"1° in paragraaf 1, tweede lid, 2°, wordt het percentage “100%” vervangen door het percentage “90%”;\n2° in paragraaf 2, eerste lid, 2°, wordt de zinsnede “, en afvalzakken bestemd voor niet-risicohoudend medisch afval, zoals bedoeld in artikel 5.2.3.5” opgeheven."}],"actor":{"text":"Any user of plastic waste bags; the article prohibits the use of the bags without naming a specific actor.","evidenceIds":["e3"]},"action":{"text":"Uses only plastic waste bags produced from recycled plastics with at least the minimum recycled content.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The declared recycled content must be proved by a certified management system (such as QA-CER or equivalent) issued by an accredited body, which guarantees the origin and content of the recycled plastics in the bags.","evidenceIds":["e6"]}],"exceptions":[{"text":"The prohibition does not apply to the drawstrings of the bag that serve to close it.","evidenceIds":["e5"]},{"text":"Excepted (§ 2): biodegradable waste bags for green or vegetable, fruit and garden (gft) waste; bags for risk medical waste as referred to in art. 5.2.3.3; bags for asbestos-containing materials; bags for building rubble.","evidenceIds":["e7"]},{"text":"The minister may provide further exceptions for environmental reasons or hygiene or safety requirements, and may set the properties and conditions of the excepted bags; no such ministerial decision is archived.","evidenceIds":["e8"]},{"text":"Existing stocks of bags without recycled plastics bought before the prohibition started could be used for at most six months after it started (§ 3).","evidenceIds":["e9"]}],"timing":[{"text":"Prohibition from 1 January 2021; minimum 80% recycled content from 1 January 2021 and 90% from 1 January 2025.","evidenceIds":["e3","e4"]},{"text":"The 90% figure is the wording of § 1, second paragraph, 2°, from 23 July 2026: art. 13, 1°, of the decree of 5 June 2026 replaced '100%' by '90%'. Before 23 July 2026 that point therefore read 100%; the earlier article version itself is not archived. Art. 13, 2°, of the same decree removed bags for non-risk medical waste from the exception of § 2, first paragraph, 2°, from 23 July 2026.","evidenceIds":["e4","e10"]}],"quantities":[{"text":"At least 80% (from 2021) and 90% (from 2025) recycled plastics, of which in each case at least half recycled post-consumer plastics; at most six months for existing stocks.","evidenceIds":["e4","e9"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.3.13.1 is shown in its version 'vanaf 2026-07-23' (Codex version 1546441) with no end date, and the consolidation lists no future version of it. The amending decree of 5 June 2026 (flemish-vlarema-amendment-decree-2026-06-05, art. 13, from 23 July 2026) is archived; earlier versions of the article are not. Amendments after the archive date were not verified.","'At least half' refers to the recycled content (80% or 90%), not to the total mass of the bag, on the wording 'waarvan minstens de helft'.","For Flie: at most an office reminder or a field on the site record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","LR5 improvement 2026-12-24: split from the compound record lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d (see lk-a9b31a1d-95d3-4abc-a929-827ce5f7dee2 for art. 5.3.13.2). This record states art. 5.3.13.1 §§ 1-3 in full: the drawstring exclusion, the four § 2 exceptions and the ministerial power, the certification requirement, the 80% step and the 23 July 2026 change from 100% to 90%, as the blind Opus and GPT-6.2 reviews asked. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d","evidenceIds":["e3","e4","e7","e9"],"note":"Atomic successor: art. 5.3.13.1 §§ 1-3 (recycled content of plastic waste bags)."}]}
```

## lk-a9b31a1d-95d3-4abc-a929-827ce5f7dee2

- inputSha256: `ebf46159e161f7810d81cd9838d7d8294b84e5dd43ea6dba7383b216a14d3a43`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-41f333ba6ef8fde3150dd9d4 (context), flemish-vlarema-2012/p-c76c5fb466405c4563607efc (cited), flemish-vlarema-2012/p-23a68b3057812380804efa82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9b31a1d-95d3-4abc-a929-827ce5f7dee2","kind":"prohibition","title":"VLAREMA art. 5.3.13.2 (version from 3 June 2023): without prejudice to art. 5.3.13.1, waste producers may not use non-transparent waste bags when offering business residual waste in containers, from 1 January 2022 for bags with a content above 60 litres and from 1 January 2023 for all bags; the prohibition does not apply to waste bags used on ships or for risk or non-risk medical waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-c76c5fb466405c4563607efc","versionId":"1472037","versionStart":"2023-06-03","quote":"Onverminderd de bepaling in art. 5.3.13.1, is het vanaf 1 januari 2022 verboden voor afvalstoffenproducenten om niet-transparante afvalzakken te gebruiken bij het aanbieden van bedrijfsrestafval in containers. Tot 1 januari 2023 geldt dit verbod enkel voor afvalzakken met een inhoud groter dan 60 liter, daarna voor alle afvalzakken."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-c76c5fb466405c4563607efc","versionId":"1472037","versionStart":"2023-06-03","quote":"Het eerste lid geldt niet voor afvalzakken die gebruikt worden op schepen en niet voor afvalzakken die gebruikt worden voor risicohoudend of niet-risicohoudend medisch afval."}],"actor":{"text":"The waste producer that offers business residual waste (bedrijfsrestafval) in containers.","evidenceIds":["e1"]},"action":{"text":"Does not use non-transparent waste bags when offering business residual waste in containers.","evidenceIds":["e1"]},"exceptions":[{"text":"Not applicable to waste bags used on ships, nor to waste bags used for risk or non-risk medical waste.","evidenceIds":["e2"]}],"timing":[{"text":"From 1 January 2022 for bags with a content above 60 litres; from 1 January 2023 for all bags.","evidenceIds":["e1"]}],"quantities":[{"text":"60 litres (threshold until 1 January 2023).","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.3.13.2 is shown in a single version 'vanaf 2023-06-03' (Codex version 1472037) with no end date, and the consolidation lists no future version of it; the archived VLAREMA amending decree of 5 June 2026 (flemish-vlarema-amendment-decree-2026-06-05, from 23 July 2026) does not amend it. Amendments after the archive date were not verified.","The article applies without prejudice to art. 5.3.13.1 (recycled content of plastic waste bags, lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d). A non-transparent bag found by the collector counts as a non-conformity (see the proposition on arts. 5.5.3.5/1 and 5.5.4.3/1 in the same research batch).","For Flie: at most an office reminder or a field on the site record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","LR5 improvement 2026-12-24: split from the compound record lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d, which two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined two prohibitions of different articles with different actors, dates and exceptions. This record states art. 5.3.13.2 only; quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.3.13.2 (transparent bags for business residual waste offered in containers)."}]}
```

## lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c

- inputSha256: `6daeffeaf665a09eaaa0b4b32837982c000e2ceda8a76267d8c9bcca01544f6e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-de873ac9a6863cdfaed9b2b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5236ee39aa5ceed87a2df75f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-1e6806025bfe1e9c1da96a6a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c5248df489af2d1375c21406 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-05130386804cfc4eac28da1d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-80a4412a3e8a5f147a7c178e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-1995/p-865393b7d344774e52d9f749 (context), flemish-vlarem-ii-1995/p-e1fe4bcb45eb84aa382d5bc3 (cited), flemish-vlarem-ii-1995/p-522f84e840016a5a2a340408 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","kind":"deadline","title":"VLAREM II arts. 4.1.9.3.1, 4.1.9.3.4 and 4.1.9.3.5 (inserted by art. 15 of the decree of 1 October 2026, from 3 November 2026) with art. 41, 173°: an installation with an M1 code, which from 3 November 2026 includes combustion installations of rubric 43.4 (total rated thermal input above 20 MW), must have an environmental management system by 1 July 2027, have it audited externally at least every three years and for the first time by 1 July 2027 by an accredited certification body or an EMAS verifier, and report progress on its objectives in the annual environmental report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-32a36c8c864e229a3cbf978c","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"is geaccrediteerd als certificatie-instelling voor managementsystemen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"een vergunning als milieuverificateur heeft verkregen."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-5236ee39aa5ceed87a2df75f","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-05130386804cfc4eac28da1d","versionStart":"2026-11-03","quote":"173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1fe4bcb45eb84aa382d5bc3","versionStart":"2026-11-03","quote":"43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation with an activity coded M1 in column 6 of the classification list; from 3 November 2026 this includes rubric 43.4, installations burning fuel with a total rated thermal input above 20 MW.","evidenceIds":["e1","e7","e8","e9"]},"action":{"text":"Has an environmental management system by 1 July 2027, has it externally audited at least every three years and for the first time by 1 July 2027, and reports annually in the annual environmental report on progress towards the environmental policy objectives.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"The external auditor is a conformity assessment body accredited under Regulation (EC) No 765/2008 as a certification body for management systems, or a person licensed as environmental verifier under the EMAS Regulation (EC) No 1221/2009.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Rubric 43.4 excludes installations burning hazardous waste or municipal waste.","evidenceIds":["e9"]}],"timing":[{"text":"System and first external audit by 1 July 2027; then audits at least every three years. The M1 code for rubric 43.4 applies from 3 November 2026.","evidenceIds":["e1","e2","e10"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The explanatory report (not law) states that the M1 group covers, besides installations under the Industrial Emissions Directive, installations with combustion plants of 20 to 50 MW, at present the large asphalt plants and six other companies. Whether a given asphalt plant of a road-construction company is classified under rubric 43.4 was not verified.","Most M1 activities are large industrial (IED) installations outside a construction company's normal operations; they were not listed here. The rubric 43.4 row was read in the consolidated VLAREM II copy only to identify its subject.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","LR5 improvement 2026-12-24: split into lk-7206f018-40e2-4205-8356-77b6f15687d0 (rubric 43.4 coded M1 and the system deadline of 1 July 2027), lk-d8be49c7-34bd-424a-a4eb-6202b0eef979 (external audit at least every three years, first by 1 July 2027, with the auditor qualifications) and lk-ee16fcf7-398c-405d-a717-383ee5324431 (annual reporting in the annual environmental report). This record keeps its text and history.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three separately operative duties for M1 installations from three articles (system deadline, art. 4.1.9.3.1; external audit, art. 4.1.9.3.4; annual reporting, art. 4.1.9.3.5) and the rubric 43.4 classification change (art. 41, 173°); two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) asked for a split. Original meaning and history are kept.","successorIds":["lk-7206f018-40e2-4205-8356-77b6f15687d0","lk-d8be49c7-34bd-424a-a4eb-6202b0eef979","lk-ee16fcf7-398c-405d-a717-383ee5324431"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-545e0c9c1813f1601d674a9f (context by lk-00b45890-6c1a-4710-b73a-7f270394b828)

```text
Als er door de OVAM meerdere systemen voor het afleveren van digitale identificatieformulieren worden goedgekeurd, moet er een interoperabiliteit tussen de verschillende systemen voorzien worden waarbij een gemeenschappelijk formaat voor de uitwisseling van gegevens gebruikt wordt. Dat formaat wordt in een standaardprocedure vastgelegd die de minister heeft goedgekeurd. De goedgekeurde systemen voor het afleveren van digitale identificatieformulieren zullen de identificatieformulieren en wijzigingen ervan uitwisselen met een centraal platform dat door de OVAM wordt aangeboden, met als enige doel het realiseren van de interoperabiliteit tussen deze systemen. De minister kan nadere regels voor de interoperabiliteit tussen de systemen vaststellen.
```

### flemish-vlarema-2012 p-e557cccc2d278e7480b07dc3 (cited by lk-00b45890-6c1a-4710-b73a-7f270394b828)

```text
Als in dit hoofdstuk verwezen wordt naar identificatienummers van afvalstoffenproducenten, vervoerders van afvalstoffen, inzamelaars, afvalstoffenhandelaars of -makelaars, of afvalstoffenverwerkers worden daarmee de volgende identificatienummers bedoeld:
1° voor Belgische ondernemingen: het ondernemingsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;
2° voor ondernemingen die in het buitenland gevestigd zijn: het btw-nummer. Als de onderneming geen btw-nummer heeft, volstaat de vermelding van de naam en het adres;
3° voor Belgische vestigingseenheden: het vestigingseenheidsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;
4° voor buitenlandse vestigingseenheden: het identificatienummer van de onderneming, gecombineerd met het adres van de vestigingseenheid;
5° voor zeeschepen: het IMO-nummer of MMSI-nummer, gecombineerd met het adres van de ligplaats van het schip;
6° voor particulieren: de aanduiding “particulier”.
De afvalstoffenproducent is verplicht om het identificatienummer van de productieplaats van de afvalstoffen mee te delen aan de inzamelaar, de afvalstoffenhandelaar of -makelaar of de afvalstoffenverwerker als die daarom vraagt, met het oog op een efficiënte tracering van de afvalstoffen.
Als de afvalstoffenproducent ondanks de verplichting, vermeld in het tweede lid, het vestigingseenheidsnummer van de productieplaats niet meedeelt aan de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalverwerker, kunnen die het identificatienummer van de onderneming gebruiken als identificatienummer, gecombineerd met de naam en het adres van de vestigingseenheid.
```

### flemish-vlarema-2012 p-f0bb5331d332d52b52b57b9e (context by lk-00b45890-6c1a-4710-b73a-7f270394b828)

```text
De verwerker van afvalstoffen houdt een register bij van de door hem verwerkte afvalstoffen, dat de volgende gegevens bevat :
1° datum en uur van de aanvoer van de te verwerken afvalstoffen;
2° de hoeveelheid aangevoerde afvalstoffen in ton;
3° de aard en de samenstelling van de afvalstoffen, met vermelding van de EURAL-code, vermeld in bijlage 2.1;
3°/1 de omschrijving van de afvalstof of de aanduiding van de kwaliteit van de afvalstof;
4° de naam, het adres, met inbegrip van het land, en het identificatienummer van de vestigingseenheid van de afvalstoffenproducent of van de vergunde inrichting voor de verwerking van afvalstoffen, waarvan de afvalstoffen zijn afgevoerd;
5° indien van toepassing, naam, adres en identificatienummer van de inzamelaar, afvalstoffenhandelaar of -makelaar;
6° de verwerkings- of toepassingswijze van de afvalstoffen, met vermelding van de betreffende R- of D-code, vermeld in afdeling 4.2, en ten minste met de volgende categorieën: storten, verbranden met energierecuperatie, andere afvalverbranding, hergebruik, composteren/vergisten, recyclage, sorteren, drogen-scheiden, andere voorbehandeling, op- en overslag;
7° indien van toepassing, de vermelding dat de aangevoerde afvalstoffen geweigerd zijn, met de reden van de weigering;
8° in geval van storten, het nummer van het stortvak, met in het geval van gevaarlijk afval de nauwkeurige ligging op de stortplaats;
9° in geval van opslag, de lokalisatie van de opslag in de inrichting;
10° opmerkingen over de afvalstof en de aanvoer, de ondervonden moeilijkheden en storingen, waarnemingen, metingen en andere inlichtingen over de uitbating van de inrichting.
Aanvullend op de gegevens, vermeld in het eerste lid, vermeldt de verwerker die afgedankte EEA verwerkt ook de gegevens vermeld in artikel 5.2.5.4, § 2, eerste lid, 4°, in het afvalstoffenregister.
Het register, vermeld in het eerste lid, wordt ten minste elke werkdag of na elke aanvoer aangevuld met de meest recente gegevens.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, verleend overeenkomstig de bepalingen van het decreet betreffende de omgevingsvergunning, kan afgeweken worden van de inhoudsvoorschriften van het register, vermeld in het eerste lid.
```

### flemish-vlarema-2012 p-167111a71853647bb94719a5 (context by lk-13f546c3-b422-4444-90b9-8591a2cf451f)

```text
§ 2. De eindverkopers en de natuurlijke persoon of de rechtspersoon, vermeld in artikel 5.2.12.1, verstrekken op verzoek van OVAM alle aanvullende informatie die de OVAM nuttig acht voor de evaluatie en de controle van de inzameling.
```

### flemish-vlarema-2012 p-8126b1fdbf263d247510ce96 (cited by lk-13f546c3-b422-4444-90b9-8591a2cf451f)

```text
Inzamelaars, afvalstoffenhandelaars of -makelaars en afvalstoffenproducenten die zelf regelingen treffen voor hun afvalstoffen, moeten de volgende algemene voorwaarden naleven :
1° de afvalstoffen moeten worden vervoerd naar een verwerker die vergund is voor de verwerking van die afvalstoffen. Als verschillende afvalstoffen gescheiden worden aangeboden, moet de inzamelaar, afvalstoffenhandelaar of -makelaar voor elke afvalstof een gepaste verwerker kiezen;
2° ze moeten zorgen voor een correct ingevuld identificatieformulier als vermeld in artikel 6.1.1.2;
3° ze moeten een afvalstoffenregister bijhouden als vermeld in onderafdeling 7.2.1;
4° als het afval niet door de afvalstoffenproducent wordt vervoerd, moet het vervoer van de afvalstoffen uitgevoerd worden door een vervoerder die geregistreerd is overeenkomstig artikel 6.1.2.1.
```

### flemish-vlarema-2012 p-27992fd4b02b5586b8fd12f8 (context by lk-13f546c3-b422-4444-90b9-8591a2cf451f)

```text
§ 1. ...
2. De inzamelaars, afvalstoffenhandelaars of -makelaars die over een kwaliteitsborgingssysteem moeten beschikken op grond van artikel 6.1.1.4, moeten een keuring ondergaan door een onafhankelijke keuringsinstelling om het kwaliteitsborgingssysteem op te volgen en te evalueren.
De inzamelaar, afvalstoffenhandelaar of -makelaar die voor de eerste keer geregistreerd wordt overeenkomstig onderafdeling 6.1.3, zal binnen twee jaar nadat hij de registratie heeft gekregen, een keuring laten uitvoeren door een onafhankelijke keuringsinstelling.
De inzamelaar, afvalstoffenhandelaar of -makelaar die een verlenging van een bestaande registratie aanvraagt, moet beschikken over een keuring die jonger is dan vier jaar.
Om de vier jaar wordt een nieuwe keuring van de inzamelaar, afvalstoffenhandelaar of -makelaar uitgevoerd. De keuringsinstelling stelt het verslag van elke keuring binnen twee maanden na de keuring elektronisch ter beschikking van de OVAM. De keuringsinstellingen gebruiken daarvoor het loket keuringsinstellingen in de registratietoepassing van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM.
Tijdens de keuring wordt onderzocht of het kwaliteitsborgingssysteem alle voorwaarden dekt, of het toereikend is om ervoor te zorgen dat alle wettelijke voorwaarden in de praktijk worden nageleefd, en of het in de praktijk wordt toegepast.
De OVAM maakt een code van goede praktijk op over de werkwijze die de onafhankelijke keuringsinstellingen moeten volgen bij de keuringen. De OVAM brengt de onafhankelijke keuringsinstellingen tijdig op de hoogte van elke wijziging in de code van goede praktijk.
De minister legt de specifieke kwalificatievereisten vast voor de keuringsinstellingen en bepaalt de vorm en inhoud van een lijst van keuringsinstellingen. De minister kan de OVAM machtigen het beheer van de lijst van de keuringsinstellingen op zich te nemen, de rapporteringsprocedure voor de keuringsinstellingen vast te leggen en een evaluatie en controle door te voeren. De minister stelt daarvoor de te volgen werkwijze vast. Het niet-naleven van de vereisten of de code van goede praktijk leidt tot een schrapping door de OVAM van de keuringsinstellingen van de lijst. De keuringsinstelling wordt daarvan op de hoogte gebracht met een beveiligde zending. De keuringsinstelling kan vanaf dan gedurende een maand gehoord worden en verweermiddelen aanbrengen.
```

### flemish-vlarema-2012 p-3dfc4130cb203197cba5e1a6 (context by lk-13f546c3-b422-4444-90b9-8591a2cf451f, lk-6ec50650-bd77-4920-91e3-2974e3067536)

```text
§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1.
Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen.
```

### flemish-vlarema-2012 p-bde5aea1c8e6ae8b253fd14c (cited by lk-13f546c3-b422-4444-90b9-8591a2cf451f, lk-6ec50650-bd77-4920-91e3-2974e3067536)

```text
§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :
1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;
2° de particulier die zijn afvalstoffen naar inzamelpunten van afvalstoffen brengt;
3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;
4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;
5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;
6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;
7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;
8° de afvalstoffenproducenten die hun afvalstoffen via pijpleidingen vervoeren.
9° de inzamelaar, afvalstoffenhandelaar of -makelaar die niet-gevaarlijke afvalstoffen van een recyclagepark naar een inzamelpunt van afvalstoffen of naar een verwerkingsinrichting brengt;
10° de afvalstoffenproducent die in het kader van een collectieve regeling met andere bedrijven die gevestigd zijn op hetzelfde bedrijventerrein, de eigen bedrijfsafvalstoffen vervoert naar een inzamelpunt van afvalstoffen op het bedrijventerrein waar hij zelf gevestigd is, en dat alleen voor die bedrijven bedoeld is, waarbij tijdens het transport het terrein niet verlaten wordt of de kortste route genomen wordt. Het bedrijventerrein is officieel ruimtelijk bestemd als bedrijventerrein en bevindt zich niet in een zeehavengebied.
De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet.
De OVAM stelt een model van identificatieformulier ter beschikking via haar website.
Het is mogelijk een digitaal identificatieformulier te gebruiken na voorafgaande goedkeuring door de OVAM. De gegevens op het identificatieformulier moeten altijd voorgelegd kunnen worden aan de toezichthouder. Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd.
```

### flemish-vlarema-2012 p-829637951309e1486bd5123c (context by lk-13f546c3-b422-4444-90b9-8591a2cf451f, lk-6ec50650-bd77-4920-91e3-2974e3067536)

```text
§ 2. Het identificatieformulier voor niet-gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2);
7° omschrijving, hoeveelheid in ton en de EURAL-codes van de afvalstoffen, vermeld in bijlage 2.1;
8° vanaf 1 januari 2023, de geo-locatie van de start van het transport en de geo-locatie van de afgifte van de afvalstoffen door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen
Het identificatieformulier voor gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2) en de gebruikte techniek van de verwerking;
7° omschrijving, hoeveelheid in ton, chemische samenstelling en de EURAL-codes van de afvalstoffen, vermeld bijlage 2.1;
8° fysische eigenschappen van de afvalstoffen;
9° type en aantal verpakkingen;
10° speciale instructies voor het transport, indien van toepassing;
```

### flemish-vlarema-2012 p-9d235f647e279acbd9d61269 (context by lk-13f546c3-b422-4444-90b9-8591a2cf451f)

```text
Het kwaliteitsborgingssysteem bevat naast maatregelen die de naleving van de algemene en specifieke voorwaarden uit deze onderafdeling garanderen, maatregelen die de naleving van andere voorwaarden voor specifieke afvalstoffen als vermeld in dit besluit, waarborgen.
Het kwaliteitsborgingssysteem is gebaseerd op het principe van risicoanalyse, integraal ketenbeheer, traceerbaarheid en zelfcontrole. De inzamelaar, afvalstoffenhandelaar of -makelaar moet zijn kwaliteitsborgingssysteem in al zijn vestigingen beschikbaar houden voor keuring en administratieve controle. Een kopie van het kwaliteitsborgingssysteem kan altijd opgevraagd worden voor administratieve controle. Het kwaliteitsborgingssysteem is van toepassing op alle exploitatiezetels van de inzamelaar, afvalstoffenhandelaar of -makelaar.
Het kwaliteitsborgingssysteem bevat minstens de volgende onderdelen :
1° een werkmethode die aangeeft op welke wijze getoetst wordt of de geaccepteerde afvalstoffen stroken met de eigen registratie als afvalstoffenhandelaar of -makelaar;
2° richtlijnen die aangeven hoe de aard, samenstelling en verpakking van de geaccepteerde afvalstoffen worden beoordeeld en bijgestuurd indien nodig;
3° een werkmethode die aangeeft op welke wijze verzekerd wordt dat de afvalstoffenproducenten de nodige inlichtingen krijgen over de afvalstoffen die zij verplicht gescheiden moeten aanbieden;
4° een werkmethode die weergeeft hoe een geschikte vervoerder gecontacteerd wordt naargelang de aard van de afvalstoffen en de wijze van aanbieding van de afvalstoffen;
5° een werkmethode die aangeeft op welke wijze de traceerbaarheid van de afvalstoffen van bij de afvalstoffenproducent over het vervoer tot bij de vergunde verwerker wordt verzekerd, met daarin onder meer richtlijnen voor het invullen van een identificatieformulier, de vermelding van het systeem dat de digitale identificatieformulieren aflevert en verspreidt een beschrijving van de manier waarop de administratieve medewerkers worden opgeleid en waarop ingeschakelde vervoerders worden geïnstrueerd om de digitale formulieren correct in te vullen;
6° een werkmethode die aangeeft op welke manier het afvalstoffenregister wordt bijgehouden, welke data dat register bevat en waar dat register ter inzage ligt;
7° een werkmethode die aangeeft op welke wijze wordt nagegaan dat de gekozen bestemmeling vergund of erkend is voor de aanvaarding van de aangeboden afvalstoffen;
8° een werkmethode die wettelijke bepalingen over de bestemmingsmogelijkheden en de verwerkingshiërarchie van de afvalstoffen omzet in richtlijnen voor de verantwoordelijke werknemers;
9° voor elk onderdeel van het kwaliteitsborgingssysteem een oplijsting van de verantwoordelijken.
```

### flemish-vlarema-2012 p-7ba4fac81b153dd72a1dfaca (cited by lk-13f546c3-b422-4444-90b9-8591a2cf451f, lk-6ec50650-bd77-4920-91e3-2974e3067536)

```text
§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft.
De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen.
De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-be01e6a2ede72a0d4baa74ad (cited by lk-13f546c3-b422-4444-90b9-8591a2cf451f, lk-6ec50650-bd77-4920-91e3-2974e3067536)

```text
§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen.
De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen.
```

### flemish-vlarema-2012 p-1685ef233b4e3e608b882ca5 (context by lk-13f546c3-b422-4444-90b9-8591a2cf451f, lk-6ec50650-bd77-4920-91e3-2974e3067536)

```text
Toezichthouders en andere bevoegde inspectiediensten dienen op eenvoudig verzoek online toegang te verkrijgen tot de gegevens van de digitale identificatieformulieren van gecontroleerde transporten.
De gegevens van het digitale identificatieformulier van een gecontroleerd transport moeten door alle toezichthouders en andere bevoegde inspectiediensten onmiddellijk en eenvoudig te consulteren zijn. Het digitale identificatieformulier dient, ook tijdens de controle, voldoende leesbaar te zijn voor controledoeleinden.
Het systeem laat toe dat bij een controle van een transport de gegevens van het identificatieformulier op een scherm getoond kunnen worden aan de toezichthouders en andere bevoegde inspectiediensten en eveneens gevisualiseerd kunnen worden in een documentformaat bijvoorbeeld pdf. Als er een model van formulier in de wetgeving is vastgesteld neemt de visualisatie in documentformaat deze structuur aan.
Alle gegevens van het identificatieformulier en de bijhorende logbestanden met de wijzigingen vanaf de start van het vervoer moeten bij een controle van een transport volledig gevisualiseerd kunnen worden in een documentformaat, ongeacht in welk stadium van het transport de controle plaats vindt. De gegevens in de logbestanden moeten gelijktijdig met de gegevens van het bijhorende identificatieformulier in één bestand gepresenteerd en gevisualiseerd kunnen worden.
De gegevens van alle digitale identificatieformulieren en de bijbehorende logbestanden van transporten die al gestart zijn moeten voor de OVAM, de toezichthouders en andere bevoegde inspectiediensten, toegankelijk zijn met het oog op een effectief en efficiënt toezicht op de maatregelen van dit besluit en voor de tracering van afvalstoffen. De OVAM, de toezichthouders en de andere inspectiediensten moeten daarbij wel rekening houden met het vertrouwelijke karakter van de gegevens op de identificatieformulieren.
De gegevens over afgeronde transporten moeten op verzoek van de OVAM uitgewisseld worden met het materialeninformatiesysteem van de OVAM met het oog op tracering van afvaltransporten en de doelgerichte ontsluiting van informatie om de effectiviteit van de handhaving te verbeteren.
```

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

### flemish-vlarema-2012 p-7799977af4d3478367b9d812 (context by lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d)

```text
De afvalstoffenproducent, de inzamelaar, afvalstoffenhandelaar of -makelaar, of de kennisgever, vermeld in verordening (EU) 2024/1157, die afgedankte matrassen inzamelt, verwerkt of met het oog op verwerking aanbiedt aan een derde, behaalt de doelstellingen inzake hergebruik, recyclage en nuttige toepassing, vermeld in artikel 3.4.8.2. Op verzoek van de OVAM verstrekt hij daarover informatie.
```

### flemish-vlarema-2012 p-681496ae9ae30fe1205de632 (cited by lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d)

```text
§ 1. Het gebruik van kunststoffen afvalzakken die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2021.
Het minimaal gehalte aan gerecycleerde kunststoffen in afvalzakken is vastgelegd op:
1° 80% vanaf 1 januari 2021, waarvan minstens de helft bestaat uit gerecycleerde postconsumer kunststoffen;
2° 90% vanaf 1 januari 2025, waarvan minstens de helft bestaat uit gerecycleerde postconsumer kunststoffen.
Het verbod is niet van toepassing op de treklinten van de afvalzak die dienen om de afvalzak te sluiten.
Bij het inzetten van gerecycleerde kunststoffen dient het gedeclareerde gehalte gerecycleerde kunststoffen bewezen te worden door een gecertificeerd management systeem (zoals QA-CER of gelijkwaardig) dat uitgereikt wordt door een geaccrediteerde instelling, die oorsprong en gehalte gerecycleerde kunststoffen in de zakken garandeert.
```

### flemish-vlarema-2012 p-890d9fb6575361f3ce9f161e (cited by lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d)

```text
§ 2. Op het verbod vermeld in § 1 gelden volgende uitzonderingen:
1° biodegradeerbare afvalzakken bestemd voor groen- of gft-afval;
2° afvalzakken bestemd voor risicohoudend medisch afval, zoals bedoeld in artikel 5.2.3.3;
3° afvalzakken bestemd voor asbesthoudende materialen;
4° afvalzakken bestemd voor bouwpuin.
De minister kan bijkomende uitzonderingen voorzien om rekening te houden met milieuoverwegingen of met vereisten inzake hygiëne of veiligheid. De minister kan de eigenschappen en de voorwaarden nader vaststellen waaraan de afvalzakken, waarvoor een uitzondering wordt voorzien, moeten voldoen.
```

### flemish-vlarema-2012 p-35dd1bd722d190f22f010f56 (cited by lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d)

```text
§ 3. Het gebruik van kunststoffen afvalzakken zonder gerecycleerde kunststoffen wordt voor bestaande voorraden die aangekocht werden voor de ingangsdatum van het verbod, toegelaten tot maximaal 6 maanden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-c9ed25bacebbdfb1a81e6d26 (context by lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d)

```text
§1. Het gebruik van kunststoffen compostvaten en compostbakken, aanbesteed door de gemeentelijke, provinciale of Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2024.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 80% vanaf 1 januari 2024, en van dit percentage moet minstens 75% bestaan uit postconsumerkunststoffen;
2° 90% vanaf 1 januari 2026, waarvan minstens 75% bestaand uit postconsumerkunststoffen.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in het compostvak of compostbak garandeert.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-bc426708a8f0cc5eedb45e65 (context by lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d)

```text
ART 12. (vanaf 2026-07-23)
In artikel 5.2.14.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 2 juli 2021, wordt de zinsnede “verordening (EG) 1013/2006 van 14 juni 2006 betreffende de overbrenging van afvalstoffen” vervangen door de zinsnede “verordening (EU) 2024/1157”.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-8069db6b630a7dc29a48d6a6 (cited by lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d)

```text
ART 13. (vanaf 2026-07-23)
In artikel 5.3.13.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 22 maart 2019 en gewijzigd bij het besluit van de Vlaamse Regering van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, tweede lid, 2°, wordt het percentage “100%” vervangen door het percentage “90%”;
2° in paragraaf 2, eerste lid, 2°, wordt de zinsnede “, en afvalzakken bestemd voor niet-risicohoudend medisch afval, zoals bedoeld in artikel 5.2.3.5” opgeheven.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-44e50d26759672f94c72af22 (context by lk-825e1ab0-a5af-4e6f-956c-5b0a9c0c0b4d)

```text
ART 14. (vanaf 2026-07-23)
In artikel 5.3.16.1, §1, tweede lid, 2°, artikel 5.3.18.1, §1, tweede lid, 2°, artikel 5.3.19.1, §1, tweede lid, 2°, en artikel 5.3.22.1, §1, tweede lid, 2°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2023, wordt het percentage “100%” vervangen door het percentage “90%”.
```

### flemish-vlarema-2012 p-41f333ba6ef8fde3150dd9d4 (context by lk-a9b31a1d-95d3-4abc-a929-827ce5f7dee2)

```text
Bij het gebruik van herbruikbare recipiënten en herbruikbaar cateringmateriaal, met uitzondering van recipiënten uit glas en porselein, is het verplicht om in een systeem te voorzien dat garandeert dat minstens 90% van deze recipiënten en dit cateringmateriaal wordt ingezameld voor hergebruik. Bij evenementen is dit de verantwoordelijkheid van de eventorganisator.
```

### flemish-vlarema-2012 p-c76c5fb466405c4563607efc (cited by lk-a9b31a1d-95d3-4abc-a929-827ce5f7dee2)

```text
Onverminderd de bepaling in art. 5.3.13.1, is het vanaf 1 januari 2022 verboden voor afvalstoffenproducenten om niet-transparante afvalzakken te gebruiken bij het aanbieden van bedrijfsrestafval in containers. Tot 1 januari 2023 geldt dit verbod enkel voor afvalzakken met een inhoud groter dan 60 liter, daarna voor alle afvalzakken.
Het eerste lid geldt niet voor afvalzakken die gebruikt worden op schepen en niet voor afvalzakken die gebruikt worden voor risicohoudend of niet-risicohoudend medisch afval.
```

### flemish-vlarema-2012 p-23a68b3057812380804efa82 (context by lk-a9b31a1d-95d3-4abc-a929-827ce5f7dee2)

```text
De minister kan op gemotiveerd verzoek een afwijking verlenen van de bepalingen, vermeld in artikelen 5.2.3.3 tot en met 5.2.3.6, met uitzondering van de bepalingen die betrekking hebben op de ADR-reglementering.
De aanvraag tot afwijking wordt door de producent van de verpakking of in zijn naam met een beveiligde zending verzonden aan de OVAM en de afdeling bevoegd voor het toezicht op de volksgezondheid van het Departement Zorg, vermeld in artikel 2, eerste lid, van het besluit van de Vlaamse Regering van 12 mei 2023 over het Departement Zorg.
Als de aanvraag onvolledig is, wordt de aanvrager daarvan uiterlijk dertig kalenderdagen na de ontvangst van de aanvraag schriftelijk op de hoogte gebracht.
Binnen een termijn van dertig kalenderdagen na ontvangst van de volledig verklaarde aanvraag brengen de OVAM en de afdeling bevoegd voor het toezicht op de volksgezondheid van het Departement Zorg, vermeld in artikel 2, eerste lid, van het besluit van de Vlaamse Regering van 12 mei 2023 over het Departement Zorg een advies uit bij de minister.
De minister doet binnen een termijn van dertig kalenderdagen na de ontvangst van de adviezen van de OVAM en de afdeling bevoegd voor het toezicht op de volksgezondheid van het Departement Zorg, vermeld in artikel 2, eerste lid, van het besluit van de Vlaamse Regering van 12 mei 2023 over het Departement Zorg een uitspraak over de afwijkingsaanvraag.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4a7c69718220251226d76e69 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling.
Onderafdeling 4.1.9.3. Milieubeheersystemen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7665d4d56fcf12d0e982ece4 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.1. Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem.
Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-fdf796a1b93a529abe4101f0 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-715f6ec62930308a40fbe6e4 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-32a36c8c864e229a3cbf978c (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit.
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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-975b3200927ca5b8a27bb143 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 5.59.1.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging on-dergaat, de voorwaarden voor nieuwe installaties.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

