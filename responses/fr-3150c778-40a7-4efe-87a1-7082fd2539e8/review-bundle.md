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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-441c3765-7ee3-4612-8430-c707b0b82b43

- inputSha256: `5a516d263e9387d5a8e0c0387a42f678e0eb28af1e97e7eec109143b1975fb78`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-b5f702dbe38a0f589df5ad3c (context), antwerp-lez-price-regulation-2026-2027/p-8133de885031ad9e15c7c310 (cited), antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (cited), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-441c3765-7ee3-4612-8430-c707b0b82b43","kind":"financial","title":"Antwerp LEZ day pass full refund grounds and deadlines","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"De terugbetaling wordt gevraagd door de initiële aanvrager van de LEZ-dagpas of door de\ntitularis van de nummerplaat, of door hun rechtsopvolger(s)."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"Wanneer er voor dezelfde dag en voor dezelfde nummerplaat meer dan één LEZ-\ndagpas werd aangekocht en de aanvraag tot terugbetaling uiterlijk drie maanden\nna de startdatum van de geldigheidsduur van de LEZ-dagpas wordt ingediend;"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat het voertuig\ngedurende de geldigheidsduur van de LEZ-dagpas een toegelaten voertuig was"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8133de885031ad9e15c7c310","quote":"reglement, en de aanvraag tot terugbetaling uiterlijk drie maanden na de\nstartdatum van de geldigheidsduur van de LEZ-dagpas wordt ingediend;"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6a022cc548459e00d17749a7","quote":"Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor\nde aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de\naanvraag tot terugbetaling uiterlijk één week na de startdatum van de\ngeldigheidsduur van de LEZ-dagpas wordt ingediend."},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6a022cc548459e00d17749a7","quote":"Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot\nterugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden\ntoegevoegd."},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6a022cc548459e00d17749a7","quote":"De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-\nbeheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt."},{"id":"e8","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6a022cc548459e00d17749a7","quote":"betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn\nverleend)."}],"actor":{"text":"Original day-pass applicant, plate holder or legal successor.","evidenceIds":["e1"]},"action":{"text":"Article 8(1) provides full refund for specified duplicate, unnecessary-admission or no-longer-needed pass cases, subject to cumulative requirements and applicable evidence; the refunded pass is withdrawn and deemed never granted.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Eligible requester and one of the specified grounds; duplicate payment evidence and other documents as stated in the provision.","evidenceIds":["e1","e2","e3","e5","e6","e7"]}],"timing":[{"text":"Duplicate pass or unnecessary pass for an admitted vehicle: three months from validity start; no-longer-needed access: one week from validity start.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Verify exact Article 8 cross-references, including admission subject to registration or authorisation, and evidence requirements for the applicable ground. Refund is not harmless if the pass was needed for actual access.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31

- inputSha256: `40c1024e4eb505ceeec50296aa112427f928561643afca08a57fff187c8cf8b4`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (context), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (cited), antwerp-lez-price-regulation-2026-2027/p-08548d3c7884c36666f3d063 (cited), antwerp-lez-price-regulation-2026-2027/p-d1f313d8137a2155ef34b6eb (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31","kind":"financial","title":"Antwerp LEZ day pass and late registration fees","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8cc0195d918f2709bf13580e","quote":"voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-08548d3c7884c36666f3d063","quote":"reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie."},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"}],"actor":{"text":"Applicant for a day pass or late registration in the scope of Articles 5 and 6.","evidenceIds":["e1"]},"action":{"text":"The day pass costs EUR 45 per issued pass; qualifying late registration costs EUR 75 per registration, with the Article 1 VAT caveat.","evidenceIds":["e1","e2","e3"]},"quantities":[{"text":"EUR 45 per issued LEZ day pass.","evidenceIds":["e1","e3"]},{"text":"EUR 75 per late registration.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Not an administrative fine or an unlimited admission entitlement. Check the cross-referenced LEZ regulation for eligibility, limits and deadlines.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6

- inputSha256: `a11b1efb300e3670570e300911c0b237f389be527f30076287dae7045e4abc10`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (cited), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-decree-2013/p-9041a7f8773f3425b1fdf8e0 (context), flemish-heritage-decree-2013/p-c5c0161bffb97475ff4daa88 (cited), flemish-heritage-decree-2013/p-96448493b6489d8db891761d (context), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context), flemish-heritage-government-decree-2014/p-d9a2cba640566331b10c008a (cited), flemish-heritage-government-decree-2014/p-4cc720d16bdf288ec3e83d65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6","kind":"deadline","title":"Human inhumation remains research premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3ff5b0d8b5b23158c49edce9","versionId":"1456031","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna."},{"id":"e2","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-c5c0161bffb97475ff4daa88","versionId":"1349484","versionStart":"2019-04-01","quote":"De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van de archeologische opgraving via het digitale platform dat het agentschap daarvoor beschikbaar stelt, een eindverslag aan het agentschap"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"bedraagt minstens 25.000 euro."}],"actor":{"text":"Premium applicant","evidenceIds":["e1"]},"action":{"text":"Apply for the premium from the submission of the final report by the recognised archaeologist to the agency until 120 days thereafter.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The fieldwork of the research into the human inhumation remains starts after 1 January 2023 (Article 88 of the Flemish Government decree of 2 September 2022).","evidenceIds":["e2"]},{"text":"The eligibility conditions of Article 11.11.2 are met: an archaeological excavation for a project within the scope of Article 5.4.1 of the Heritage Decree, carried out in accordance with the Heritage Decree, the Government decree, the code of good practice and the archaeology note or note of which record was taken; no final finding in the last ten years that the applicant took part in a listed heritage infringement or offence; and a calculated premium of at least EUR 25,000.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Opens when the final report is submitted and closes 120 days after that. The report itself is due within two years after the end of the excavation.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Application window: 120 days. Minimum calculated premium: EUR 25,000.","evidenceIds":["e1","e7"]}],"limitations":["Draft reading of archived Article 11.11.7. (Codex version 1456031; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text of Article 88 says \"after 1 January 2023\"; fieldwork that started on 1 January 2023 itself is not covered by its wording. Article 11.11.7 does not say whether the day of submission counts as the first of the 120 days, and states no consequence for a late application.","Article 11.11.2, point 3, refers to Article 11.11.4 for the calculation, but in the archived text the calculation is in Article 11.11.3 and Article 11.11.4 deals with other public contributions; the reference is noted as it stands. The full list of heritage legislation in point 2 is not repeated here.","Ministerial rules on the application file (Article 11.11.6) are not archived, so further file requirements are UNKNOWN.","Negative scenario: for an excavation whose fieldwork started in December 2022, a final report submitted later does not open an application window for this premium.","LR5 improvement 2026-12-23: fieldwork condition of Article 88, eligibility conditions of Article 11.11.2 and the recognised archaeologist as the one who submits the final report added (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."]}
```

## lk-e1d6f5cf-f686-45ae-8ee4-8749db063519

- inputSha256: `fe2a4816265e29f323968af7c3ea859e049e60e41eec1712e2adf16f1a643663`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context), flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1d6f5cf-f686-45ae-8ee4-8749db063519","kind":"deadline","title":"Heritage premium under the standard procedure: decision on the award within 120 days, by the agency for premiums up to and including EUR 50,000","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."}],"actor":{"text":"The minister responsible for immovable heritage, or the heritage agency under its delegation","evidenceIds":["e1","e2"]},"action":{"text":"Decides on the award of the premium. The minister decides after the agency has agreed with the content of the premium file. The agency may itself decide on the award of premiums up to and including EUR 50,000, within the same term.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An application for a heritage premium under the standard procedure was filed.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"If the agency asks for missing data or documents, the 120-day term is suspended during the period that it sets for adding them (lk-78100c62-a61a-45d2-970a-4e9af96c4b2b).","evidenceIds":["e3"]}],"timing":[{"text":"120 days, starting on the day after the application is filed.","evidenceIds":["e1"]}],"quantities":[{"text":"Delegation to the agency: premiums up to and including EUR 50,000.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 11.2.20, first paragraph (version 1413726, publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period.","The article states no consequence if no decision is taken within 120 days. The first paragraph also requires the agency to inform the applicant of the decision. The third paragraph separately requires the agency to refuse, within 120 days from the day after filing, a file that does not qualify for the standard procedure or that offers insufficient guarantees of competent execution. This refusal is not stated as a rule in this record.","The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN.","Negative scenario: an application for a heritage premium via call does not follow this decision term.","LR5 improvement 2026-12-23: split from the compound record lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312, which the Opus review claude-20261223-rv2c found to join separately amendable rules. This record states only the award decision, its term and the delegation to the agency (article 11.2.20, first paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-559fbc7d-6a80-42b9-9f31-c0d7914ed312","evidenceIds":["e1"],"note":"One-rule successor: the award decision, its term and the delegation to the agency (article 11.2.20, first paragraph)."}]}
```

## lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda

- inputSha256: `b835df3f589867034ba70fb88bf586bb68caa4371e0333dff52b47d59e90ccfe`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-33d54494d48671aa1c47f521 (context), flemish-heritage-government-decree-2014/p-9c6c9eebe11d3b8765e47091 (cited), flemish-heritage-government-decree-2014/p-7f4cfcc383b2342bb9264844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda","kind":"obligation","title":"Recognised archaeologist: notify changes to recognition conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"wijzigingen die betrekking hebben op de erkenningsvoorwaarden, onmiddellijk schriftelijk melden aan het agentschap;"}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Notify agency immediately in writing of changes to recognition conditions.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017

- inputSha256: `cd0a234e0c2344a79def6f31bf1fa7436b755b7d9a78471b0381d3d33992abc9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b50ff6003a30abaf7882105d (context), flemish-heritage-government-decree-2014/p-2b9ceeeb3992dee814ec7b00 (cited), flemish-heritage-government-decree-2014/p-d57c3ca7742d064c053ee521 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017","kind":"deadline","title":"Multi-year heritage premium agreement application timing","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2b9ceeeb3992dee814ec7b00","versionId":"1413762","versionStart":"2020-12-15","quote":"De premienemer dient uiterlijk op 1 juni van respectievelijk het tweede of vierde jaar van de legislatuur een aanvraagdossier voor een meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform bij het agentschap in."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Submit a multi-year premium agreement dossier to the agency in writing or through designated digital platform.","evidenceIds":["e1"]},"timing":[{"text":"No later than 1 June of the second or fourth year of the legislature, as applicable.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.4.3; version 1413762 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5

- inputSha256: `aab0fe2069acb42a5ffec8165de88c18e3ae35f7ff0953496dc8171748314e78`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-50ec3d7bdd948fc56bdb34e4 (context), flemish-heritage-government-decree-2014/p-021d499dd05e11edb897b204 (cited), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5","kind":"financial","title":"Intrusive archaeological preliminary research premium conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"Een premie voor archeologisch vooronderzoek met ingreep in de bodem kan worden toegekend voor archeologisch vooronderzoek met ingreep in de bodem bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"Om in aanmerking te komen voor een premie voor archeologisch vooronderzoek met ingreep in de bodem :"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"1° moet het archeologisch vooronderzoek met ingreep in de bodem uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de omschrijving in de toelating of de archeologienota waarvan akte is genomen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie."}],"actor":{"text":"Premium applicant for intrusive preliminary research within article 5.4.1 projects","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Potential premium depends on compliant research and absence of specified final heritage infringement or offence findings in the last ten years.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 11.10.3. (Codex version 1456024; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec

- inputSha256: `10d7cbe392e58d64ee0908bc900a7a3f2290242d715254d3d7e3acfe9ed30415`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec","kind":"deadline","title":"Human remains premium incomplete application and decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld."}],"actor":{"text":"Agency and premium applicant","evidenceIds":["e1","e2"]},"action":{"text":"Agency may request missing items within thirty days after submission, with completion deadline; missed deadline deemed refusal. Decide within ninety days starting day after receipt of complete application.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 11.11.8. (Codex version 1456032; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-f8560214-6252-4b42-903e-00f6af2ff878

- inputSha256: `0d5e2ff7a8387227d417790d19fbefe4165b25f0e804fe834723e37b7d1533de`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-efb5f03a4245bd41c8ed551e (context), flemish-heritage-government-decree-2014/p-31175e6dd360ca70838c5888 (cited), flemish-heritage-government-decree-2014/p-c908f6d3e7f38c1ddeda3a96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8560214-6252-4b42-903e-00f6af2ff878","kind":"financial","title":"Final phase heritage premium advance limit","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-31175e6dd360ca70838c5888","versionId":"1413769","versionStart":"2020-12-15","quote":"Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden. Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Only a 50% advance may be requested for the final phase; remaining payment requires full review of the final dossier.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 11.4.12. (Codex version 1413769; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-fa70c132-f965-450c-bece-cb8492f22bad

- inputSha256: `999a7545e1c3c1a2fd1f4d13fe4adc8192c3b43d14b831707d69a4807af4e7ee`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (context), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (cited), flemish-heritage-government-decree-2014/p-b7723abab06467df0af05d09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa70c132-f965-450c-bece-cb8492f22bad","kind":"obligation","title":"Protected sites: authorisation for significant relief or landscape alterations","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"de aanmerkelijke reliëfwijziging van de bodem;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting."}],"actor":{"text":"Persons proposing specified works on protected monuments, landscapes or archaeological sites","evidenceIds":["e1","e2","e3"]},"action":{"text":"Obtain the applicable heritage authorisation before significant relief changes or substantial landscape-character changes.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The second listed category excludes cultivated crops and garden planting. Check the parent decree and management plan.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 6.2.3; version 1255261 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### antwerp-lez-price-regulation-2026-2027 p-b5f702dbe38a0f589df5ad3c (context by lk-441c3765-7ee3-4612-8430-c707b0b82b43)

```text
Artikel 8 – Terugbetaling LEZ-dagpas
```

### antwerp-lez-price-regulation-2026-2027 p-8133de885031ad9e15c7c310 (cited by lk-441c3765-7ee3-4612-8430-c707b0b82b43)

```text
§1. Een LEZ-dagpas komt in aanmerking voor een volledige terugbetaling wanneer aan volgende
voorwaarden cumulatief is voldaan:
o De terugbetaling wordt gevraagd door de initiële aanvrager van de LEZ-dagpas of door de
titularis van de nummerplaat, of door hun rechtsopvolger(s). De persoon die de
terugbetaling aanvraagt wordt geacht hiervoor de toestemming te hebben bekomen van
de titularis van de nummerplaat dan wel de initiële aanvrager;
o De terugbetaling wordt gevraagd omwille van één van volgende redenen en binnen de
bepaalde uiterlijke termijn:
o Wanneer er voor dezelfde dag en voor dezelfde nummerplaat meer dan één LEZ-
dagpas werd aangekocht en de aanvraag tot terugbetaling uiterlijk drie maanden
na de startdatum van de geldigheidsduur van de LEZ-dagpas wordt ingediend;
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat het voertuig
gedurende de geldigheidsduur van de LEZ-dagpas een toegelaten voertuig was
zoals bepaald in artikel 2.1 van het LEZ-reglement, of een toegelaten voertuig
was mits registratie of toelating zoals bepaald in artikel 2.2, 1° en 2° van het LEZ-
reglement, en de aanvraag tot terugbetaling uiterlijk drie maanden na de
startdatum van de geldigheidsduur van de LEZ-dagpas wordt ingediend;
4
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-6a022cc548459e00d17749a7 (cited by lk-441c3765-7ee3-4612-8430-c707b0b82b43)

```text
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor
de aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de
aanvraag tot terugbetaling uiterlijk één week na de startdatum van de
geldigheidsduur van de LEZ-dagpas wordt ingediend.
Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot
terugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden
toegevoegd. De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-
beheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-dagpas terugbetaald op het opgegeven rekeningnummer. In dat geval wordt de
betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn
verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-352af652db8dc45425ac221d (context by lk-441c3765-7ee3-4612-8430-c707b0b82b43)

```text
Artikel 9 – Retributieplichtige
De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,
de bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang
tot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### antwerp-lez-price-regulation-2026-2027 p-86854c5b78ba029076c088af (context by lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31)

```text
• De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel
vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die
al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend
vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende
het individueel bezoldigd personenvervoer).
Het tarief bedraagt per periode en per tariefklasse:
Gewoon tarief 1 week 1 maand 4 maanden 1 jaar
(in euro)
Tariefklasse A € 35 € 60 € 170 € 455
(M1)
Tariefklasse B € 50 € 135 € 455 € 1.275
(M2/N1)
Tariefklasse C € 60 € 175 € 630 € 1.815
(M3/N2/N3)
2
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (cited by lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-08548d3c7884c36666f3d063 (cited by lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31)

```text
Artikel 6 – Tarief laattijdige registratie
De retributie voor de laattijdige registratie, zoals bedoeld in artikel 3.4, §2 en 6.3, §2 van het LEZ-
reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie.
```

### antwerp-lez-price-regulation-2026-2027 p-d1f313d8137a2155ef34b6eb (context by lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31)

```text
Artikel 7 – Terugbetaling LEZ-toelating
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (context by lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6, lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6, lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-decree-2013 p-9041a7f8773f3425b1fdf8e0 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van de opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Het agentschap stelt het archeologierapport in voorkomend geval ter beschikking van de erkende onroerenderfgoedgemeente. Dat archeologierapport omvat minstens de volgende gegevens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak;
3° een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble als dat de voorstellen die erover geformuleerd zijn in de archeologienota, wijzigt of aanvult.
```

### flemish-heritage-decree-2013 p-c5c0161bffb97475ff4daa88 (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van de archeologische opgraving via het digitale platform dat het agentschap daarvoor beschikbaar stelt, een eindverslag aan het agentschap overeenkomstig de code van goede praktijk, vermeld in artikel 5.3.1.
De erkende archeoloog publiceert het eindverslag. De Vlaamse Regering bepaalt de nadere regels daarvoor.
De eindverslagen van de archeologische opgravingen worden digitaal ontsloten. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-96448493b6489d8db891761d (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Het agentschap stelt een databank van toelatingen en meldingen van vooronderzoek met ingreep in de bodem, archeologienota's en nota's digitaal beschikbaar. Die databank bevat:
1° de aanvragen tot toelating van een archeologisch vooronderzoek met ingreep in de bodem als vermeld in artikel 5.4.6, § 1, en de beslissing die daarover is genomen in eerste administratieve aanleg, vermeld in artikel 5.4.6, § 2;
2° de archeologienota's, vermeld in artikel 5.4.8, eerste lid, en artikel 5.4.12, eerste lid, en de beslissingen die daarover zijn genomen in eerste administratieve aanleg, vermeld in artikel 5.4.9, eerste lid, en artikel 5.4.13, eerste lid;
3° de nota's, vermeld in artikel 5.4.16, eerste lid, en de beslissingen die daarover zijn genomen in eerste administratieve aanleg, vermeld in artikel 5.4.17, eerste lid;
4° de in beroep genomen beslissingen over de aanvragen tot toelating van archeologisch vooronderzoek met ingreep in de bodem, vermeld in artikel 5.4.6, § 3;
5° de in beroep genomen beslissingen over de archeologienota's, vermeld in artikel 5.4.9, derde lid, en artikel 5.4.13, derde lid;
6° de in beroep genomen beslissingen over de nota's, vermeld in artikel 5.4.17, derde lid;
7° de adviezen van de Vlaamse Commissie Onroerend Erfgoed over de in beroep genomen beslissingen over de aanvragen tot toelating van archeologisch vooronderzoek met ingreep in de bodem, de archeologienota's en de nota's, vermeld in artikel 5.4.6, § 3, artikel 5.4.9, derde lid, artikel 5.4.13, derde lid, en artikel 5.4.17, derde lid.
De Vlaamse Regering kan de nadere regels over de vorm van de databank en de toegang ertoe bepalen.
```

### flemish-heritage-government-decree-2014 p-7eceecaddcf1ae61c5292ef5 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6, lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-government-decree-2014 p-d9a2cba640566331b10c008a (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:
1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;
3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro.
```

### flemish-heritage-government-decree-2014 p-4cc720d16bdf288ec3e83d65 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%.
De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving.
De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (context by lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (context by lk-e1d6f5cf-f686-45ae-8ee4-8749db063519)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (context by lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda)

```text
Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1.
```

### flemish-heritage-government-decree-2014 p-9c6c9eebe11d3b8765e47091 (cited by lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda)

```text
In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:
1° wijzigingen die betrekking hebben op de erkenningsvoorwaarden, onmiddellijk schriftelijk melden aan het agentschap;
2° bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;
3° archeologisch onderzoek uitvoeren overeenkomstig de bepalingen van het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk;
4° minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;
5° bij zijn archeologisch onderzoek voldoende toezicht houden op de aspecten van het onderzoek die hij niet zelf uitvoert;
6° als het een natuurlijk persoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over een archeologische opgravingservaring van minimaal een jaar gedurende de afgelopen tien jaar;
7° als het een rechtspersoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over minstens één erkende archeoloog type 1 die beschikt over een opgravingservaring van minstens drie jaar gedurende de afgelopen tien jaar.
```

### flemish-heritage-government-decree-2014 p-7f4cfcc383b2342bb9264844 (context by lk-ea9a2ea4-df26-40a1-aeae-c165fdbc9dda)

```text
Een erkende archeoloog type 1 kan het agentschap schriftelijk verzoeken om zijn erkenning aan te passen naar een aanduiding als erkende archeoloog type 2. Het agentschap bevestigt deze wijziging schriftelijk aan de erkende archeoloog binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. De erkende archeoloog kan vanaf de dag van de kennisgeving van de schriftelijke bevestiging alleen nog de activiteiten uitvoeren van een erkende archeoloog type 2.
```

### flemish-heritage-government-decree-2014 p-b50ff6003a30abaf7882105d (context by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
De aanvraagdossiers die voldoen aan de deelnemingsvoorwaarden worden voor advies voorgelegd aan een jury.
In de oproep bepaalt de Vlaamse Regering de nadere regels over de samenstelling, de werking en de organisatie van de jury. Het advies bevat minstens een evaluatie per aanvraagdossier op basis van de beoordelingscriteria en een rangschikking van de projecten.
De jury beoordeelt de aanvraagdossiers op basis van de volgende beoordelingscriteria:
1° de kwaliteit van het concept en de visie die aan de basis liggen van het project, in het algemeen en binnen het thema van de oproep;
2° de maatschappelijke meerwaarde die de uitvoering van het project genereert;
3° de kwaliteit van de uitvoering;
4° het duurzame karakter en de voorbeeldfunctie van het project, in het algemeen en binnen het thema van de oproep;
5° de mate waarin het project bijdraagt aan innovatie binnen de onroerenderfgoedzorg;
6° de financiële en organisatorische haalbaarheid van het project;
7° de proportionaliteit tussen de gevraagde middelen en het beoogde doel;
8° de samenwerkingsgraad met relevante partners;
9° de erkenning van het beschermde goed of het erfgoedlandschap als UNESCO-werelderfgoed of de opname op de indicatieve lijst met het oog op deze erkenning;
10° de toekenning van een Europees erfgoedlabel of de voordracht om daarvoor in aanmerking te komen;
11° de cofinanciering met dwingende voorwaarden;
12° de ontsluiting van het beschermde goed, het erfgoedlandschap, of minstens een representatief deel ervan.
In de oproep bepaalt de Vlaamse Regering het gewicht van de criteria en kan criteria verduidelijken of bijkomende criteria opnemen. Ze kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling in de oproep vermeld in artikel 11.4.1.
```

### flemish-heritage-government-decree-2014 p-2b9ceeeb3992dee814ec7b00 (cited by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
De premienemer dient uiterlijk op 1 juni van respectievelijk het tweede of vierde jaar van de legislatuur een aanvraagdossier voor een meerjarenpremieovereenkomst schriftelijk of via het daarvoor voorziene digitale platform bij het agentschap in.
Het aanvraagdossier bevat minstens al de volgende documenten:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° een financieel plan dat aangeeft hoe de werken of diensten gefinancierd zullen worden;
5° een gedetailleerd toestandsrapport;
6° een faseringsplan dat afgestemd is op het beheersplan, waarbij in voorkomend geval de geplande werken of diensten op elkaar worden afgestemd;
7° een rapport over de publieke toegankelijkheid voor, tijdens en na de werken of diensten en over de eventuele bestemming of herbestemming;
8° in voorkomend geval, de bijkomende stukken vermeld in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het aanvraagdossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden, brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De aanvraagdossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.4.2/1 voor advies voorgelegd aan een jury.
```

### flemish-heritage-government-decree-2014 p-d57c3ca7742d064c053ee521 (context by lk-ec3b841c-efc1-412a-b2ca-064f4e7a9017)

```text
De Vlaamse Regering beslist op basis van het juryadvies vermeld in artikel 11.4.3, vierde lid uiterlijk op 1 oktober van respectievelijk het tweede of vierde jaar van de legislatuur welke projecten in aanmerking komen voor een meerjarenpremieovereenkomst. Het agentschap brengt de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-50ec3d7bdd948fc56bdb34e4 (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-021d499dd05e11edb897b204 (cited by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Een premie voor archeologisch vooronderzoek met ingreep in de bodem kan worden toegekend voor archeologisch vooronderzoek met ingreep in de bodem bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
Om in aanmerking te komen voor een premie voor archeologisch vooronderzoek met ingreep in de bodem :
1° moet het archeologisch vooronderzoek met ingreep in de bodem uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de omschrijving in de toelating of de archeologienota waarvan akte is genomen;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (context by lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-government-decree-2014 p-efb5f03a4245bd41c8ed551e (context by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden.
```

### flemish-heritage-government-decree-2014 p-31175e6dd360ca70838c5888 (cited by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden. Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst.
Als de premienemer nalaat een einddossier in te dienen binnen de daarvoor vastgelegde termijn in de meerjarenpremieovereenkomst, kan het agentschap de reeds uitbetaalde voorschotten terugvorderen.
```

### flemish-heritage-government-decree-2014 p-c908f6d3e7f38c1ddeda3a96 (context by lk-f8560214-6252-4b42-903e-00f6af2ff878)

```text
Gedurende de looptijd van een meerjarenpremieovereenkomst voor grote of langdurige werkzaamheden aan of in beschermde goederen of in erfgoedlandschappen kunnen geen andere erfgoedpremies toegekend worden voor de desbetreffende beschermde goederen of erfgoedlandschappen, of de delen ervan die het voorwerp vormen van de overeenkomst.
```

### flemish-heritage-government-decree-2014 p-35603d55157c07652413cd83 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-bbfab584d3e0c34ec645c751 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° de aanmerkelijke reliëfwijziging van de bodem;
2° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b7723abab06467df0af05d09 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De volgende handelingen aan of in beschermde archeologische sites kunnen niet worden aangevat zonder de toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° graafwerken in functie van het bouwen, verbouwen of heropbouwen van constructies;
2° het plaatsen van ondergrondse leidingen;
3° het aanleggen of wijzigen van wegen en paden;
4° het aanplanten, vellen, rooien en ontstronken van bomen;
5° het plaggen en het afvoeren van de plaggen;
6° het scheuren van grasland;
7° het eerste diepploegen van akkerland.
```

