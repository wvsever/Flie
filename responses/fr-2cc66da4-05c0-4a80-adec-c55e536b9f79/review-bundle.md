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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 }
]
```

## lk-ffb708ce-fe48-483e-b9d1-c824323f996f

- inputSha256: `d2a38faa457faf325e9c402cac61d01e6f6067d9e4ea9ea37717d9b3173053a5`
- dependencyDigests: `{"lk-430d450d-63c6-4e58-9715-1b398f8f9153": "e6ccee314aa0e90963e320303eb3819a17ebc958665e72a166548208418d0617"}`
- passages: flemish-energy-decree-2010/p-540e0d6393a737e5f0f406c3 (cited), flemish-energy-decree-2010/p-a06a986db7a9d962551d406e (cited), flemish-energy-decree-2010/p-2ccf0f2c11504991d30384d6 (context), flemish-energy-decree-2010/p-2264b0a8f9bcc7887243e3cb (context), flemish-energy-decree-2010/p-61d314a00b05ae6397e26031 (context), flemish-energy-decree-2010/p-fd036a002dc25f85d10f86db (cited), flemish-energy-decree-2010/p-be567ca35acf21291ef98744 (context), flemish-energy-decree-2010/p-5b0ecf220fce6f2e52390380 (cited), flemish-energy-decree-2010/p-6f9939da64e95115f261b736 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffb708ce-fe48-483e-b9d1-c824323f996f","kind":"deadline","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 6.2/3.1, § 4 (version from 7 June 2021): if the application file for guarantees of origin is incomplete, the production registrar tells the applicant in writing within two months, with the reasons and the period for completing it; an applicant who does not complete it in that period loses the application","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-a06a986db7a9d962551d406e","versionId":"1424853","versionStart":"2021-06-07","quote":"§ 4. Als het aanvraagdossier niet volledig is, brengt de productieregistrator binnen twee maanden na de dag waarop hij de aanvraag heeft ontvangen, of na de dag waarop hij de bijkomende informatie heeft ontvangen, de aanvrager daarvan schriftelijk op de hoogte. In dat bericht worden de redenen vermeld waarom geoordeeld is dat de aanvraag niet volledig is en de termijn waarin de aanvrager, op straffe van verval van de aanvraag, het aanvraagdossier kan vervolledigen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-540e0d6393a737e5f0f406c3","versionId":"1424853","versionStart":"2021-06-07","quote":"§ 3. Het aanvraagdossier bestaat uit de volgende documenten:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fd036a002dc25f85d10f86db","versionId":"1424853","versionStart":"2021-06-07","quote":"§ 1. Een aanvraag tot toekenning van garanties van oorsprong wordt ingediend door de eigenaar van de productie-installatie of door een partij die hij daarvoor heeft aangesteld, hierna de aanvrager genoemd, bij de productieregistrator."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-5b0ecf220fce6f2e52390380","versionId":"1381627","versionStart":"2019-08-17","quote":"In afwijking van artikel 6.2/3.1, § 1, hoeft er geen aparte aanvraag te worden ingediend als al een aanvraag tot toekenning van groenestroomcertificaten als vermeld in artikel 6.1.2, of een aanvraag tot toekenning van warmte-krachtcertificaten als vermeld in artikel 6.2.2, is ingediend. Die aanvraag wordt dan geacht deel uit te maken van de aanvraag tot toekenning van groenestroomcertificaten, vermeld in artikel 6.1.2, of de aanvraag tot toekenning van warmte-krachtcertificaten, vermeld in artikel 6.2.2."}],"actor":{"text":"The applicant (owner of the installation or appointed party), after a notice from the production registrar.","evidenceIds":["e1","e3"]},"action":{"text":"Completes the application file within the period stated in the registrar's notice, on pain of lapse of the application.","evidenceIds":["e1"]},"conditions":[{"text":"The file is not complete.","evidenceIds":["e1","e2"]},{"text":"The registrar gives notice in writing, with the reasons why the file is incomplete and the period for completing it.","evidenceIds":["e1"]}],"exceptions":[{"text":"No separate application where an application for green electricity certificates (art. 6.1.2) or CHP certificates (art. 6.2.2) has already been filed (art. 6.2/3.9, first paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"The registrar's notice: within two months after the day it received the application or the additional information. The period for the applicant is the one set in the notice; the article gives no fixed length.","evidenceIds":["e1"]}],"quantities":[{"text":"Two months (registrar).","evidenceIds":["e1"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. Version start dates are the publisher's dates for the article version, not verified commencement dates of each sentence. Earlier wordings are not archived.","Art. 6.2/3.1 is archived in one version (Codex 1424853, from 7 June 2021, no end date). The Government decree of 29 May 2026 does not amend it.","What follows when the registrar gives no notice within two months is not stated in this paragraph. For combined certificate applications art. 6.1.2, § 1 has its own completion rule.","Concerns the owner of a production installation (for a construction company: its own installation on a yard, depot or building), not a contractor as installer.","Research record only: no executable rule, eligibility decision or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-06-07","evidenceIds":["e1","e2","e3"],"note":"Start of the Codex Vlaanderen version of Art. 6.2/3.1 of the Energy Order of 19 November 2010. The exception in Art. 6.2/3.9 has its present version since 17 August 2019. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-430d450d-63c6-4e58-9715-1b398f8f9153","evidenceIds":["e1","e2"],"note":"Completeness is judged against the contents of the file in § 3."}]}
```

## lk-ffd6353d-e799-4525-a826-e03746455450

- inputSha256: `44e5e80787c6c798eddb020ffb6dbda8d5dcca843324bd2e4751d75b7e2da032`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e750025e269678049f07e8e4 (context), flemish-energy-decree-2010/p-db54228601a030646c1d5822 (cited), flemish-energy-decree-2010/p-10eb82579f033fdb77ad00d2 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffd6353d-e799-4525-a826-e03746455450","kind":"prohibition","title":"Flemish Energiebesluit: Pre-July 2025 invoice reuse restriction (version from 1 January 2027)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-db54228601a030646c1d5822","versionId":"1545978","versionStart":"2027-01-01","quote":"Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."}],"actor":{"text":"Applicant for a similar energy premium","evidenceIds":["e1"]},"action":{"text":"Cannot reuse invoices or invoice portions already taken into account for the identified premium or housing allowance where the prior application was submitted before 1 July 2025","evidenceIds":["e1"]},"exceptions":[{"text":"For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 keep applying (art. 66 of the decree of 29 May 2026).","evidenceIds":["e3"]}],"timing":[{"text":"This version applies from 1 January 2027 (art. 69 of the decree of 29 May 2026, which brings its arts. 17, 18 and 26 into force on that date).","evidenceIds":["e2"]}],"limitations":["Successor of lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1 for publisher version 1545978 (from 2027-01-01), the version that replaces the one the earlier proposition quotes. Comparison with the current version: the quoted wording is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 29 May 2026 on various energy and climate provisions (Gazette 10 July 2026, numac 2026005059), read on 9 December 2026.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2","e3"],"note":"Future rule: start of the version of Art. 6.4.1/6 of the Energy Order of 19 November 2010 from 1 January 2027, the date Art. 69 of the Decree of 29 May 2026 sets for its Arts. 17 and 18. According to the record the quoted words are the same in the version before, so the restriction already applies until then (lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1). Art. 66 keeps the older text for certain applications made before 1 January 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2

- inputSha256: `241891feb3340efe6f19c90bf2d7006d5a2e65fd7dbcfa5e7358deb3af549138`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-e7f990a093b441861d91dbee (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-810553eaa6dabd9854b3228b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4a80d1894c3c925f456b2e0c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (context), eu-f-gas-regulation-2024-573/p-fdbc8c86f44b9a57ad97e46a (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (cited), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-17ce83cbc9f52e6225dd42b1 (context), eu-f-gas-regulation-2024-573/p-aedb66dee82941a2b87665ca (cited), eu-f-gas-regulation-2024-573/p-b74e06c07974f48e5ea039e4 (cited), eu-f-gas-regulation-2024-573/p-9ea92e8059eb6b7e58fc3d32 (context), eu-f-gas-regulation-2024-573/p-29ae1c5b82b96c7e1cf2179f (cited), eu-f-gas-regulation-2024-573/p-4d83223ba6252e552a8849f0 (cited), eu-f-gas-regulation-2024-573/p-50cb8767eab3d0241a5da6aa (context), eu-f-gas-regulation-2024-573/p-650d8dfae9dcaf59c01ba7ad (context), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (cited), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-dabm-decree-1995/p-e1c660e22ce3d3c3527227e3 (context), flemish-dabm-decree-1995/p-f9072a336390926a0049ebc3 (cited), flemish-dabm-decree-1995/p-902f0ae6dbff0e427b1b9c47 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 28 (version from 1 April 2026): under Regulation (EU) No 517/2014 the failure of an operator of equipment subject to leak checks to keep records (quantity and type of F-gas, gas added, recovered, identity of the installing or servicing undertaking with certificate number, dates and results of checks, decommissioning measures), and the failure of operators and servicing undertakings to keep these records for at least five years, are administrative infringements; the list names the repealed Regulation 517/2014, and whether it also covers the successor duties of art. 7 of Regulation (EU) 2024/573 is not settled","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"6, lid 1 | Exploitanten van apparatuur die ingevolge artikel 4, lid 1, op lekken moet worden gecontroleerd, belasten zich voor elk hieronder vallend apparaat met het verrichten en bijhouden van registraties waarin de volgende informatie wordt gespecificeerd:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"e) de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, gerepareerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat; f) de datums en resultaten van de volgens artikel 4, leden 1 tot en met 3, uitgevoerde controles;"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"a) de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde registraties; b) ondernemingen die de in lid 1, onder e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde registraties."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4e7edad199579e18abe6860c","versionStart":"2026-07-23","quote":"ART 3. (vanaf 2026-07-23)"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-34fc72a794ef32b0eb20e226","versionStart":"2026-07-23","quote":"30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;"},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"ART 28. (vanaf 2026-04-01)"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"Tenzij de in lid 1 bedoelde registraties in een door de bevoegde autoriteiten van de lidstaten opgezette databank worden opgenomen, gelden de volgende regels"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bb6ddc02ae00df48cda1a69b","quote":"Verordening (EU) nr. 517/2014 wordt ingetrokken."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-29ae1c5b82b96c7e1cf2179f","quote":"Artikel 6"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4d83223ba6252e552a8849f0","quote":"Artikel 7"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"alsook de datums en resultaten van eventuele reparaties van lekken;"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens."},{"id":"e21","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting."},{"id":"e22","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e23","sourceId":"flemish-dabm-decree-1995","passageId":"p-f9072a336390926a0049ebc3","versionStart":"2026-04-01","quote":"1° de gedragingen die als een inbreuk als vermeld in afdeling II, zijn ge-definieerd;"},{"id":"e27","sourceId":"flemish-dabm-decree-1995","passageId":"p-f9072a336390926a0049ebc3","versionStart":"2026-04-01","quote":"Elke opzettelijke of door gebrek aan voorzorg of voorzichtigheid gepleegde schending van de door deze titel gehandhaafde milieuvoorschriften is strafbaar"},{"id":"e24","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"wordt beschouwd als een inbreuk:"},{"id":"e25","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-810553eaa6dabd9854b3228b","versionStart":"2026-04-01","quote":"De in lid 1 bedoelde registraties worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of de Commissie."},{"id":"e26","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4e7edad199579e18abe6860c","versionStart":"2026-07-23","quote":"behoren tot de milieuregelgeving van de Europese Unie, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995:"}],"actor":{"text":"The operator of equipment that must be checked for leaks, and the undertaking that installs, services, maintains, repairs or decommissions it for the operator (for example an HVAC or refrigeration installer).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Two rows of the list, each naming a duty of Regulation 517/2014 whose breach 'wordt beschouwd als een inbreuk'. Row art. 6(1): the operator does not draw up and keep the records for each piece of equipment. Row art. 6(2): the operator does not keep those records for at least five years, the undertaking that did the work for the operator does not keep a copy for at least five years, or the records are not made available on request to the competent authority or the Commission.","evidenceIds":["e1","e2","e3","e4","e24","e25"]},"conditions":[{"text":"The five-year retention rules of art. 6, lid 2 apply unless the records are entered in a database set up by the competent authorities of the Member States.","evidenceIds":["e8"]},{"text":"Regulation (EU) 2024/573 repeals Regulation 517/2014 and says that references to the repealed regulation are read as references to itself, according to the correlation table in its annex X. That table places art. 6 of Regulation 517/2014 next to art. 7 of Regulation 2024/573. This settles which EU article succeeds art. 6; it does not settle whether the Flemish infringement classification follows (UNKNOWN, see limitations).","evidenceIds":["e9","e10","e12","e13"]},{"text":"Separate from the infringement list, art. 7 of Regulation 2024/573 itself requires the operator of equipment that must be checked for leaks under art. 5(1) to keep a register per piece of equipment, and requires the operator to keep the data, and the undertaking that did the work to keep a copy, for at least five years, unless the data are entered in a database set up by the competent authorities. These EU duties have their own records: lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f (operator) and lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d (copy).","evidenceIds":["e11","e18","e19","e20"]},{"text":"Art. 7(1) of Regulation 2024/573 asks for data that the listed text of art. 6(1) of Regulation 517/2014 does not name, among them the quantity added during installation stated separately, the date on which gas is added, the undertaking that recovered gas or checked for leaks, the natural person who did the work where the undertaking is a legal person, and the dates and results of leak repairs.","evidenceIds":["e2","e3","e14","e15","e16","e17"]},{"text":"Function of the list under title XVI DABM: the Flemish Government sets the list of infringements, with the legal basis and the concrete legal duty of each (art. 16.6.6, §1); infringements on the list are sanctioned with an administrative fine of EUR 50 to 400,000 (art. 16.6.6, §2); the criminal provision for intentional or negligent breaches of the environmental rules enforced by that title does not apply to conduct defined as an infringement (art. 16.6.1, §1).","evidenceIds":["e21","e22","e23","e27"]}],"timing":[{"text":"Annex 1, art. 28 in the version from 1 April 2026. Art. 3, in the version from 23 July 2026, names Regulation (EU) 2024/573 among the EU environmental rules meant in art. 16.1.1, §1, second paragraph, DABM.","evidenceIds":["e5","e6","e7","e26"]}],"quantities":[{"text":"At least five years' retention.","evidenceIds":["e4"]}],"limitations":["The annex sets no fine amount, category or tariff per breach, and this record does not say which fine or penalty a given breach attracts. A provision that is not on the list is not shown to be lawful or unpunished.","UNKNOWN, for a qualified legal reviewer (question Q-50844db9-23c6-4c5f-9a89-e76e902fac75 in the open-question register): is a breach of art. 7 of Regulation (EU) 2024/573 an administrative infringement under annex 1, art. 28? Annex 1, art. 28 appears in the archived copy only in the version from 1 April 2026 and names only Regulation (EU) No 517/2014. Reading A: art. 37(5) of Regulation 2024/573 and its annex X (art. 6 to art. 7) make the listed reference a reference to art. 7, so its breach is listed. Reading B: the list must describe the legal basis and the concrete duty (art. 16.6.6, §1, DABM) and is read strictly, so it covers only the duties it describes. Even on reading A it is open whether the data that only art. 7 asks for are covered. The archived texts do not settle this, nor which sanction regime of title XVI DABM would apply if the breach is not listed. Do not derive a penalty, a compliance status or a default from this record; show both readings and never block a worker on either.","Annex 3, points 19° and 20°, make local restoration authorities competent for both F-gas regulations for class 2/3 and non-classified installations.","The same annex article also lists the reporting duties of art. 19(1) and annex VII of Regulation 517/2014 (producers, importers and exporters). They are not worked out here. The rows for art. 6(1) and 6(2) are kept in one record because they come from one infringement list with one legal effect and share the same open question; the list has no separate legal effect per actor.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1 in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as the current version of that annex article. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e5","e6","e26"],"note":"Latest start among the parts this record states: Art. 3 of the Omgevingshandhavingsbesluit of 23 May 2025, which names Regulation (EU) 2024/573. The infringement list itself, Annex 1, Art. 28, applies from 1 April 2026, and the duty to keep records in the EU regulations is older. Whether the list also covers the new regulation stays open, as the record says."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902

- inputSha256: `e5a39dcd200870a266b3e1c3fc480e0a8eef3d98c4a62ef800d3ef5729ca9011`
- dependencyDigests: `{"lk-3b414e0a-2d51-428d-9ab5-77291bc8765f": "6317d4e0c0fc100155be3a6146bb0bbce42427044f2b182bb56c693fbd55cf4a", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-ffbbea7a86eed6579fcb7ceb (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-8f669aa46c59c63588c9369e (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3ccc12d753f14c7c432aef10 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 12 (version from 3 November 2026): an operator of a rubric 60 filling installation who does not immediately report, by fax, e-mail or telephone to the mayor and the supervisors of the environmental enforcement and natural resources divisions, a threatening instability that may endanger the surroundings or an actual instability of more than 250 m³ affecting a final slope or the plot boundary (VLAREM II art. 5.60.6), commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-8f669aa46c59c63588c9369e","versionStart":"2026-11-03","quote":"5.60.6 | De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"ART 12. (vanaf 2026-11-03)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-8f669aa46c59c63588c9369e","versionStart":"2026-11-03","quote":"De exploitant meldt elke effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen."}],"actor":{"text":"The operator (exploitant) of an installation classified under rubric 60 (VLAREM II chapter 5.60, art. 5.60.1).","evidenceIds":["e1","e6"]},"action":{"text":"Not immediately reporting a reportable instability by fax, e-mail or telephone to the mayor and to the supervisors of the division competent for environmental enforcement and of the division competent for natural resources is listed as an infringement.","evidenceIds":["e1","e7","e3","e4"]},"conditions":[{"text":"A threatening instability that may endanger the surroundings.","evidenceIds":["e1"]},{"text":"Or an actual instability with a volume of more than 250 m³ that affected a final slope or the plot boundary.","evidenceIds":["e7"]},{"text":"The installation is classified under rubric 60 (scope of chapter 5.60, art. 5.60.1).","evidenceIds":["e6"]}],"timing":[{"text":"Immediately (onmiddellijk) after the instability.","evidenceIds":["e1","e7"]},{"text":"Annex 1, art. 12 in the version from 3 November 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Actual instability reportable above 250 m³.","evidenceIds":["e7"]},{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","The substantive reporting duty of VLAREM II art. 5.60.6 and the rubric 60 thresholds are in lk-3b414e0a-2d51-428d-9ab5-77291bc8765f; the survey after an instability of more than 500 m³ (art. 5.60.7) and slope repair (art. 5.60.8) are other records. VLAREM II art. 5.60.1 carries no start date in the archive ('(vanaf )').","The row has no 'unless the permit provides otherwise' clause. A construction company is concerned only if it operates a rubric 60 filling installation.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified. The rows quoted are identical in the earlier version headed '(vanaf 2026-04-01)' of the same annex article.","LR5 improvement 2026-12-16: split from the compound record lk-68532ae2-f87b-4772-83f3-af4d88051f39, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREM II art. 5.60.6 immediate instability report by the operator of a filling installation (rubric 60). Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e2","e1","e7"],"note":"Start that the archived Codex text shows for Annex 1, Art. 12 of the Omgevingshandhavingsbesluit of 23 May 2025. The enforcement decree itself applies from 1 April 2026, and an earlier version of the list may have applied. The archive shows no start date for Art. 5.60.1 of VLAREM II."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-68532ae2-f87b-4772-83f3-af4d88051f39","evidenceIds":["e1"],"note":"Atomic successor: VLAREM II art. 5.60.6 immediate instability report by the operator of a filling installation (rubric 60)."},{"type":"DEPENDS_ON","target":"lk-3b414e0a-2d51-428d-9ab5-77291bc8765f","evidenceIds":["e1","e7"],"note":"Substantive reporting duty of VLAREM II art. 5.60.6 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-742de5f8-6081-48c4-9784-4eb157a7404d

- inputSha256: `9e2b5a4c93a094bc4e14b6e402c7eb4d546da7fadb29681f99a95de031efcad8`
- dependencyDigests: `{"lk-69294932-5eaf-4ad2-b546-d8161edcc3d7": "3ba27c2cec110ecda08064cb2b8084ea5d65e1b8fcf4c2a6765e4cf565caa0a3", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-17ee056513ada598990056a9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-46b5c172e1d82971fde71f49 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-742de5f8-6081-48c4-9784-4eb157a7404d","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 20 (version from 1 April 2026): the operator of a risk installation who does not report its closure to OVAM within ninety days of the closure (Soil Decree art. 122 § 3, first sentence, with the term of § 1) commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1afd1036620cb13d9ec93f34","versionStart":"2026-04-01","quote":"122, §3, eerste volzin | De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in §1."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"ART 20. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1afd1036620cb13d9ec93f34","versionStart":"2026-04-01","quote":"122, §1 | Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"}],"actor":{"text":"The operator (exploitant) of a risk installation (risico-inrichting) that is closed.","evidenceIds":["e1"]},"action":{"text":"Not reporting the closure of the risk installation to OVAM within the term of art. 122 § 1 is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"A risk installation is closed.","evidenceIds":["e1","e6"]}],"exceptions":[{"text":"Not risk installations for the Soil Decree and VLAREBO (VLAREBO art. 21, second paragraph, version from 12 February 2024), so the closure report and this infringement do not concern them: 1° installations closed before 11 February 1946; 2° temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government that are used on a temporary basis, for at most one year if linked to a construction site or at most three months otherwise, and whose operation has no lasting consequences for people and the environment); 3° mobile or movable installations or activities of DABM art. 5.1.1, 10° (installations or activities designated by the Flemish Government that by their nature can be used at different locations, whether or not within a permitted installation); 4° the use of waste for a functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; 5° installations for soil remediation works for which the conformity certificate of the (limited) soil remediation project counts as notification or environmental permit. Which installations the Government has designated under 10° and 11°, and whether a given site installation falls under any of these exclusions, was not determined.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Within ninety days after the closure (term of art. 122 § 1).","evidenceIds":["e6"]},{"text":"Annex 1, art. 20 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Ninety days.","evidenceIds":["e6"]},{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","The row for art. 122 § 1 (exploratory soil investigation within ninety days) is a separate listed row, quoted here only for the term. The substantive closure-notification duty, its form and the report to be supplied on pain of inadmissibility are in lk-69294932-5eaf-4ad2-b546-d8161edcc3d7. Risk installations are those on the Government's list (Soil Decree art. 2, 14° and art. 6); whether a company's installation is on it was not determined. Soil Decree art. 122 (Codex version 1319827, from 17 July 2017) has a future version 1429130 with a placeholder start date (3000-01-01) whose § 3 first sentence is the same; its commencement is unknown.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 20, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; Soil Decree art. 122 § 3, first sentence, report of the closure of a risk installation to OVAM. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","LR5 improvement 2026-12-24: a blind Opus initial review (claude-w25-rev-a, package lp-3714d965815cd1709b647059) found that the exclusions from risk installations of VLAREBO art. 21, second paragraph, were not stated; added them as an exception with the definitions of DABM art. 5.1.1, 10° and 11° (version from 3 November 2026) that it refers to. Quotations checked against the archived VLAREBO (version 1494946) and DABM texts.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e13","e14"],"note":"Latest start among the parts this record states: Art. 5.1.1, 10° and 11° of the Decree of 5 April 1995 (DABM), which the exceptions rely on. The infringement itself, Annex 1, Art. 20 of the Omgevingshandhavingsbesluit of 23 May 2025, applies from 1 April 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: Soil Decree art. 122 § 3, first sentence, report of the closure of a risk installation to OVAM."},{"type":"DEPENDS_ON","target":"lk-69294932-5eaf-4ad2-b546-d8161edcc3d7","evidenceIds":["e1"],"note":"Substantive closure-notification duty of Soil Decree art. 122 § 3 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9

- inputSha256: `1417181f5418c0870621231ef8a257d5ec370aaf7bac807b91c3b97c28183cb9`
- dependencyDigests: `{"lk-783027f4-8a6a-4c86-9020-33f16ea58c08": "14acf16d3e582dbe03e4e0e30118dfe4d00d37ddd9075d26375b5061172f6330", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-ffbbea7a86eed6579fcb7ceb (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-8f669aa46c59c63588c9369e (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3ccc12d753f14c7c432aef10 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 12 (version from 3 November 2026): an operator of a rubric 60 installation filling quarries, excavations or other pits (VLAREM II chapter 5.60) who does not keep the register of VLAREM II art. 5.60.3 § 4 on the supply of non-contaminated soil materials, unless the permit provides otherwise, commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-8f669aa46c59c63588c9369e","versionStart":"2026-11-03","quote":"5.60.3, § 4 | Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin tenminste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen: 1° | | het volgnummer, de datum en het uur van de aanvoer; 2° | | de herkomst en de oorsprong; 3° | | de vervoerder; 4° | | de aangevoerde hoeveelheid; 5° | | opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"ART 12. (vanaf 2026-11-03)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"(ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)"}],"actor":{"text":"The operator (exploitant) of an installation classified under rubric 60 of the classification list (VLAREM II chapter 5.60, art. 5.60.1).","evidenceIds":["e1","e6"]},"action":{"text":"Not keeping a register of each supply of non-contaminated soil materials with sequence number, date and hour, provenance and origin, carrier, quantity supplied and remarks on the batch including refused loads where applicable, is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The installation is classified under rubric 60 (scope of chapter 5.60, art. 5.60.1).","evidenceIds":["e6"]}],"exceptions":[{"text":"The register duty applies unless the environmental permit for the classified installation states otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Annex 1, art. 12 in the version from 3 November 2026.","evidenceIds":["e2"]},{"text":"Scope article VLAREM II art. 5.60.1: inserted by the Flemish Government decree of 31 May 2002, art. 4, I, from 29 June 2002, according to the bracketed note in the archived text (the Codex header carries no start date).","evidenceIds":["e7"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","The substantive register duty of VLAREM II art. 5.60.3, § 4, the rubric 60 thresholds and the rubric 60 exclusions are in lk-783027f4-8a6a-4c86-9020-33f16ea58c08; the separate acceptance conditions of § 2 are in lk-8c77a728-0fdd-4533-92af-0dba058a63ab. Both succeed the retired records lk-501532f6-85d9-4289-85fd-06bbff45140b (merged) and lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 (split). The archived VLAREM II art. 5.60.1 header has no start date ('(vanaf )'), but the article text carries the bracketed note that it was inserted by the Flemish Government decree of 31 May 2002, art. 4, I, with effect from 29 June 2002; that date was not verified in the Belgian Official Gazette.","A construction company is concerned only if it operates a rubric 60 filling installation; one that only delivers soil is not the register keeper.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified. The rows quoted are identical in the earlier version headed '(vanaf 2026-04-01)' of the same annex article.","LR5 improvement 2026-12-16: split from the compound record lk-68532ae2-f87b-4772-83f3-af4d88051f39, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREM II art. 5.60.3 § 4 register of a filling installation (rubric 60). Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON link and the text pointed at lk-501532f6-85d9-4289-85fd-06bbff45140b (MERGED) and lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 (SPLIT), retired records (orchestrator graph finding DEPENDENCY_ON_INACTIVE); retargeted to lk-783027f4-8a6a-4c86-9020-33f16ea58c08, the active record of art. 5.60.3, § 4. The annex 1, art. 12 row and the DABM art. 16.6.6 fine were re-checked against the archived texts; no other change.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","LR5 improvement 2026-12-24: an Opus final review (run-lr5-opus-w22-fine-fa, package lp-344f446943fa70d8d30373ca, MINOR) found the statement that the start of the art. 5.60.1 scope wording is unknown overly cautious; it now gives the insertion note of the archived text (31 May 2002 decree, from 29 June 2002), not verified in the Gazette.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e2","e1"],"note":"Start that the archived Codex text shows for Annex 1, Art. 12 of the Omgevingshandhavingsbesluit of 23 May 2025. The enforcement decree itself applies from 1 April 2026, and an earlier version of the list may have applied. The register duty in VLAREM II is older; the archive shows no start date for its version."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-68532ae2-f87b-4772-83f3-af4d88051f39","evidenceIds":["e1"],"note":"Atomic successor: VLAREM II art. 5.60.3 § 4 register of a filling installation (rubric 60)."},{"type":"DEPENDS_ON","target":"lk-783027f4-8a6a-4c86-9020-33f16ea58c08","evidenceIds":["e1"],"note":"Substantive register duty of VLAREM II art. 5.60.3, § 4 (with its permit reservation, the chapter 5.60 scope and the rubric 60 thresholds and exclusions) that the annex row lists, stated in that record."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-c38afa0f-03cd-494e-a4ce-f407756e9d99

- inputSha256: `b66dc8e2e257c64dd591d11eba1bf193870037f502671d643619c0e536daa746`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-50c9c7d58fa6e6e7a3c08380 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-6f8087d30fe7dc6f055357d0 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-6e5f7857b0b1c5a93b8674a6 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2bd3b5b3b7105d93699c8208 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-37c8f90a224038a9194cf02e (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1a6c1878665a1d1c69491ba2 (context), flemish-enforcement-framework-decree-2023-codex/p-a408ffa0ab2c7b1f8309b3e0 (context), flemish-enforcement-framework-decree-2023-codex/p-ebb9373f791752ee191b1ecd (cited), flemish-enforcement-framework-decree-2023-codex/p-9ce741cc68e0330fbc0e610b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c38afa0f-03cd-494e-a4ce-f407756e9d99","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 12: a restoration settlement (herstelschikking) may also be concluded with local restoration authorities; it is ratified by the Flemish restoration council for spatial-planning damage, by the head of the Flemish entity (or delegate) for environmental damage handled by a Flemish authority, by the college of mayor and aldermen of the municipality where the damage occurred for environmental damage handled by a local authority, and by the minister when the unrepaired public damage is valued above EUR 500,000","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6f8087d30fe7dc6f055357d0","versionStart":"2026-04-01","quote":"Binnen de grenzen van hun bevoegdheid kunnen ook herstelinstanties als vermeld in artikel 16.1.3 van het decreet van 5 april 1995, en artikel 1.4.9 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, die niet tot de Vlaamse overheid behoren, herstelschikkingen sluiten."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6f8087d30fe7dc6f055357d0","versionStart":"2026-04-01","quote":"1° als ze betrekking hebben op publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd: de Vlaamse herstelraad, vermeld in artikel 16 van dit besluit;\n2° als ze uitgaan van een herstelinstantie van de Vlaamse overheid, en betrekking hebben op publieke schade aan belangen die door milieuvoorschriften worden beschermd: de leidend ambtenaar van de entiteit waartoe de herstelinstantie behoort, of de gemachtigde van die leidend ambtenaar;\n3° als ze uitgaan van een herstelinstantie als vermeld in het eerste lid, en betrekking hebben op publieke schade aan belangen die door milieuvoorschriften worden beschermd: het college van burgemeester en schepen van de gemeente waarin de publieke schade zich heeft voorgedaan."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6f8087d30fe7dc6f055357d0","versionStart":"2026-04-01","quote":"In afwijking van het tweede lid worden herstelschikkingen bekrachtigd door de Vlaamse minister, bevoegd voor omgeving, of de gemachtigde van de minister, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 euro overstijgt."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-37c8f90a224038a9194cf02e","versionStart":"2026-04-01","quote":"Zolang de Vlaamse herstelraad, vermeld in artikel 16 van dit besluit, niet is samengesteld conform artikel 16, §4, van dit besluit, worden zijn bevoegdheden waargenomen door de Hoge Raad voor de Handhavingsuitvoering, vermeld in artikel 6.3.7 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zoals van kracht op 31 maart 2026."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-37c8f90a224038a9194cf02e","versionStart":"2026-04-01","quote":"Het mandaat van de leden van de Hoge Raad voor de Handhavingsuitvoering wordt van rechtswege verlengd tot aan de samenstelling van de Vlaamse herstelraad op grond van artikel 16, §4, van dit besluit tot maximaal 1 april 2027, behalve als die leden daar uitdrukkelijk van afzien."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6f8087d30fe7dc6f055357d0","versionStart":"2026-04-01","quote":"Artikel 62, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is van overeenkomstige toepassing."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-ebb9373f791752ee191b1ecd","versionId":"1483351","versionStart":"2023-09-08","quote":"§1. De herstelschikkingen die gesloten zijn met herstelinstanties die tot de Vlaamse overheid behoren, hebben pas rechtsgevolgen:"},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-ebb9373f791752ee191b1ecd","versionId":"1483351","versionStart":"2023-09-08","quote":"2° nadat ze zijn opgenomen in een akte die voldoet aan de vereisten van de wet van 25 Ventôse jaar XI op het notarisambt, en op dezelfde wijze uitvoerbaar is."}],"actor":{"text":"Restoration authorities that do not belong to the Flemish government (the authorities of art. 16.1.3 DABM and art. 1.4.9 of the Flemish Spatial Planning Code), within their competence, together with the offender with whom they settle (first paragraph). The ratifying bodies of the second and third paragraphs apply to restoration settlements generally, including those of restoration authorities of the Flemish government (second paragraph, 2°).","evidenceIds":["e1","e2"]},"action":{"text":"Power and competence rule, not a duty of the offender: local restoration authorities may conclude restoration settlements (herstelschikkingen), with art. 62, § 1 of the Kaderdecreet Vlaamse Handhaving applying correspondingly; settlements are ratified by the body art. 12 designates for the case.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Ratifying body: Flemish restoration council (spatial planning); head of the Flemish entity or delegate (environment, Flemish authority); college of mayor and aldermen of the municipality of the damage (environment, local authority).","evidenceIds":["e2"]},{"text":"Applied correspondingly from Kaderdecreet art. 62, § 1 (version from 8 September 2023): a restoration settlement has legal effect only after ratification and after its inclusion in a notarial deed, or an act enforceable in the same way.","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"The minister or delegate ratifies when the financial value of the public damage that actually remains unrepaired exceeds EUR 500,000.","evidenceIds":["e3"]},{"text":"Transitional rule (art. 21, from 1 April 2026): as long as the Flemish restoration council has not been composed under art. 16, § 4, its powers, which include ratification under art. 12, second paragraph, 1°, are exercised by the High Council for Enforcement (Hoge Raad voor de Handhavingsuitvoering) of art. 6.3.7 VCRO as in force on 31 March 2026, whose members' mandate is extended until the council is composed, at most until 1 April 2027. Whether the council has been composed is UNKNOWN from the archive.","evidenceIds":["e6","e7","e2"]}],"timing":[{"text":"The decree applies from 1 April 2026.","evidenceIds":["e5","e4"]},{"text":"Interim exercise of the restoration council's powers by the High Council for Enforcement until the council is composed; the extended mandates run at most until 1 April 2027.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"EUR 500,000 threshold of unrepaired public damage.","evidenceIds":["e3"]}],"limitations":["The settlement's content, the up-to-50% discount and the notarial deed are set by the Kaderdecreet (lk-689dbf5e). Art. 12 applies art. 62, § 1 of the Kaderdecreet correspondingly to local restoration authorities; in the archived Codex text of the Kaderdecreet (art. 62, version 1483351 from 8 September 2023) that paragraph gives a settlement with a Flemish restoration authority legal effect only after ratification by the person or body the Flemish Government designates and after its inclusion in a notarial deed (or an act enforceable in the same way). Read correspondingly, a local settlement likewise has legal effect only after ratification under art. 12 and such a deed; that reading of 'overeenkomstige toepassing' is not stated in so many words.","This is the main negotiated route to regularise a breach without a court or administrative order; whether permit regularisation (a new permit) is possible is a matter of permit law, not of this decree.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Kind: the record keeps the kind 'obligation' because the schema has no kind for a power or competence rule; the action states that art. 12 grants a power and designates ratifying bodies, and creates no duty for a construction company.","LR5 improvement 2026-12-17: after two blind Opus initial reviews (run-lr5-opus-w24-36f6-a and -b, package lp-36f6a23b7b0194829ef02e47): added the transitional rule of art. 21 (High Council for Enforcement exercises the restoration council's powers until it is composed, mandates at most until 1 April 2027), stated that the ratification rules also cover settlements of Flemish restoration authorities, read Kaderdecreet art. 62, § 1 (ratification and notarial deed) that art. 12 applies correspondingly, and described art. 12 as a power and competence rule.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e5","e4","e1"],"note":"Start of the Omgevingshandhavingsbesluit of 23 May 2025, set by its Art. 25, 3°. Only Art. 18, which this record does not use, started earlier. The interim powers of the High Council under Art. 21 last until the restoration council is composed; the extended mandates run until 1 April 2027 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked. The interim rule of Art. 21 ends when the restoration council is composed."},"verifiedOn":"2026-12-24"}}
```

## lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f

- inputSha256: `58ea419c0c431ff32f35f846ce97bb8ab17724c5d4f7181f992f96f4d31832ea`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-869b79abc305ef90f49c8317 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarebo-2007/p-398fe70d0ab612ccdf17f22b (context), flemish-vlarebo-2007/p-c67d27b2fb9eb0cabccc5b20 (cited), flemish-vlarebo-2007/p-ad2be6bda46edb4cf14b8688 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 21 (version from 1 April 2026): not having a site description (plaatsbeschrijving) drawn up at least eight days before the start of soil remediation works, at the request of the client of the works, of the land where works necessary for the remediation take place and of the land on which an adverse effect may be expected (VLAREBO art. 104, first sentence; the binding art. 104 from 23 January 2025 names a landmeter-expert, the annex row still a sworn surveyor) is a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"104, eerste zin | Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een beëdigd landmeter, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"ART 21. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c67d27b2fb9eb0cabccc5b20","versionId":"1520653","versionStart":"2025-01-23","quote":"Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een landmeter-expert, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken."}],"actor":{"text":"The text has the surveyor draw up the site description at the request of the client (opdrachtgever) of the soil remediation works; it does not say whose omission the infringement is.","evidenceIds":["e1","e6"]},"action":{"text":"Not having a site description drawn up, at least eight days before the start of the remediation works, of the land where works necessary for the remediation will take place and of the land on which an adverse effect may be expected as a result of the remediation works is listed as an infringement; the annex row and the binding VLAREBO art. 104 cover the same two categories of land.","evidenceIds":["e1","e6","e3","e4"]},"conditions":[{"text":"Soil remediation works (bodemsaneringswerken) are to be carried out.","evidenceIds":["e1"]}],"timing":[{"text":"At least eight days before the start of the remediation works.","evidenceIds":["e1","e6"]},{"text":"Annex 1, art. 21 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Eight days.","evidenceIds":["e1","e6"]},{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","Textual mismatch, recorded as documentation: the annex row reproduces earlier wording ('een beëdigd landmeter'), while VLAREBO art. 104 in force (Codex version 1520653, from 23 January 2025) requires a 'landmeter-expert'; otherwise the row and the first sentence of art. 104 have the same wording, including the land on which an adverse effect may be expected. The binding substantive rule is art. 104; which act amended it on 23 January 2025 was not read. The second sentence of art. 104 (owners and users may have remarks added to the record) is not on the list.","Whether the infringement is attributed to the client or to the surveyor is not stated in the text and was not decided. A construction company is usually the remediation contractor, not the client.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 21, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREBO art. 104, first sentence, site description at least eight days before soil remediation works. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: blind Opus final reviews (run-lr5-opus-w16-g1-fa and -fb, package lp-ad8b637467da49e475a30a81) found quotation e1 cut short; the archived annex 1, art. 21 row '104, eerste zin' also covers the land on which an adverse effect may be expected. e1 now quotes the full row; title, action and the textual-mismatch limitation corrected so that the only difference stated is the surveyor wording.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2","e1","e4","e5"],"note":"Start that the archived Codex text shows for Annex 1, Art. 21 and Art. 5 of the Omgevingshandhavingsbesluit of 23 May 2025 and for Art. 16.6.6 of the DABM. The duty in Art. 104 of VLAREBO has its present wording since 23 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: VLAREBO art. 104, first sentence, site description at least eight days before soil remediation works."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-012551bf-c5ec-4065-ac2d-aa1fde844012

- inputSha256: `95d1dd02c7034216af5818d293c79bf58d9f9fbe222ae8c12c47aa5057a7f69b`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (context), flemish-gipod-decree-2014/p-1dcd9118e5e22edf62c2ff7a (cited), flemish-gipod-decree-2014/p-6121509de0c8de09fc835661 (context), klip-gigabit-decree-2026/p-6887b81ba448c86c06c06cad (context), klip-gigabit-decree-2026/p-bbd975ccceb24f468bf032a6 (cited), klip-gigabit-decree-2026/p-e9df836cd4a7c3259afcf7fc (context), eu-gigabit-infrastructure-act-2024-1309/p-a824325da5198f96f21479cc (context), eu-gigabit-infrastructure-act-2024-1309/p-0990be28d82e3f58ccb8e727 (cited), eu-gigabit-infrastructure-act-2024-1309/p-5739f4c26df956b758c16d95 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (context), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-012551bf-c5ec-4065-ac2d-aa1fde844012","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 9, § 1/1 (inserted by art. 13 of the decree of 3 July 2026, in force 23 July 2026): the initiator, or the person it designates, enters in GIPOD every work (a planned occupation of the public road other than for earthworks or events) on physical infrastructure within the meaning of art. 2, 4) of Regulation (EU) 2024/1309 that is larger than 50 m²; the Flemish Government may set a limitative list of exceptions (works with limited surface and impact, or works on national or Flemish critical infrastructure); no such list and no entry period for § 1/1 were found in the archived implementing decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"De initiatiefnemer, of een natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk aan een fysieke infrastructuur als vermeld in artikel 2, 4), van de Gigabitinfrastructuur-verordening, dat groter is dan 50 m², in."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat werken die een beperkte oppervlakte en impact hebben of werken aan kritieke nationale of Vlaamse kritieke infrastructuur."},{"id":"e3","sourceId":"klip-gigabit-decree-2026","passageId":"p-bbd975ccceb24f468bf032a6","versionId":"1546567","versionStart":"2026-07-23","quote":"1° er wordt een paragraaf 1/1 ingevoegd, die luidt als volgt:"},{"id":"e4","sourceId":"eu-gigabit-infrastructure-act-2024-1309","passageId":"p-0990be28d82e3f58ccb8e727","quote":"elk element van een netwerk dat bedoeld is om er andere elementen van een netwerk in onder te brengen zonder dat het zelf een actief element van het netwerk wordt"},{"id":"e5","sourceId":"eu-gigabit-infrastructure-act-2024-1309","passageId":"p-0990be28d82e3f58ccb8e727","quote":"Kabels, met inbegrip van onbelicht glasvezel, alsook elementen van netwerken die worden gebruikt voor de voorziening van voor menselijke consumptie bestemd water"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;"}],"actor":{"text":"The initiator of the work (art. 3, 7°), or the natural or legal person the initiator designates.","evidenceIds":["e1"]},"action":{"text":"Enter the work in GIPOD.","evidenceIds":["e1"]},"conditions":[{"text":"The occupation is a 'work' in the sense of art. 3, 13° (a planned occupation other than for earthworks or events).","evidenceIds":["e6"]},{"text":"The work is on physical infrastructure as defined in art. 2, 4) of Regulation (EU) 2024/1309 (for example network elements meant to host other network elements without becoming active elements themselves; cables, including dark fibre, and drinking-water network elements are not physical infrastructure) and is larger than 50 m². No hindrance, duration or signalisation-permit condition applies; this trigger is separate from § 1.","evidenceIds":["e1","e4","e5"]}],"exceptions":[{"text":"The Flemish Government may set a limitative list of exceptions, containing works with limited surface and impact or works on national or Flemish critical infrastructure. No such list was found in the archived implementing decree of 9 December 2016 (version up to the amendment of 30 January 2026); whether one has been adopted after that is unknown.","evidenceIds":["e2"]}],"timing":[{"text":"Applies from 23 July 2026 (§ 1/1 inserted by art. 13 of the decree of 3 July 2026, Gazette 13 July 2026; Codex version of art. 9 from 23 July 2026).","evidenceIds":["e1","e3"]},{"text":"No entry period for § 1/1 was found: implementing art. 3/4 sets four weeks only for works under art. 9, § 1, first subparagraph. When the entry must be made is therefore unknown from the archived texts.","evidenceIds":["e1"]}],"quantities":[{"text":"Larger than 50 m².","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (flemish-gipod-decree-2014, SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Amending decree of 3 July 2026 read in its archived Codex version (klip-gigabit-decree-2026, SHA-256 2421ed03…; art. 13, version 1546567 from 23 July 2026); the Justel copy (klip-gigabit-decree-2026-justel) gives publication on 13 July 2026 and entry into force on 23 July 2026. Regulation (EU) 2024/1309 read in the archived Official Journal text (Dutch); only the definition in art. 2, 4) is relied on.","Separate obligation: works with listed hindrance lasting more than one day and needing a signalisation permit are in lk-98be2054-bad8-4872-bf02-761bb1aa7c0f (art. 9, § 1, with the four-week period of implementing art. 3/4). A work may meet both triggers. The minimum information to enter (art. 9, § 2: the information listed in art. 6(1) of the Regulation) is not covered here. Breaches of arts. 8 to 13 can lead to the art. 16 administrative fine after repeated breaches (lk-37ec7331-aac5-499d-ab99-462f926bdc99).","Whether a given site occupation is a work 'on' physical infrastructure, and how the 50 m² is measured, is not defined further in the archived texts; this stays an open question for the company's own assessment.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD deadlines as the company's own planning aid, never as confirmation that the entry exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-17: new record from the split of lk-546f4fe4-b448-45c3-ada6-41668862b60f (initial reviews run-lr5-opus-w24-5645-a and -b, package lp-5645b55d932b55c21ea47d2f, f1 in both): art. 9, § 1/1 stated alone, with the Regulation named as Regulation (EU) 2024/1309, the government exception list limited to § 1/1, its entry into force, and the entry period left unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e3","e6"],"note":"Start of Art. 9 § 1/1 of the GIPOD Decree of 4 April 2014, inserted by Art. 13 of the Decree of 3 July 2026. When exactly the entry must be made is not stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-546f4fe4-b448-45c3-ada6-41668862b60f","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 9, § 1/1 (works on physical infrastructure larger than 50 m², from 23 July 2026)."}]}
```

## lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb

- inputSha256: `818119b71679eaa0fef34ce3dd4bc25eaa42c49c93ef4762a390c553fb0ec801`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-fa0ae0fafc468d2499bd6c48 (context), flemish-gipod-decree-2014/p-06f83c8ee913496b1538646d (cited), flemish-gipod-decree-2014/p-a2b0b16fbbbc1179e8356b10 (cited), flemish-gipod-decree-2014/p-29a04919abea69b89f1778e9 (context), flemish-gipod-government-decree-2016/p-ffbc8ce116323716dfd7c969 (context), flemish-gipod-government-decree-2016/p-9124e3d03ffe1aaa5b927841 (cited), flemish-gipod-government-decree-2016/p-f45ac8d16b95d36e5603d47f (context), flemish-gipod-government-decree-2016/p-911b23bc18cecff24535c2fb (context), flemish-gipod-government-decree-2016/p-cb7df2ba234f5c50c9c3969c (cited), flemish-gipod-government-decree-2016/p-7508b6b71c7fb2c750d6f1c8 (context), flemish-gipod-government-decree-2016/p-0b319cc7cf0416d53eb20f55 (context), flemish-gipod-government-decree-2016/p-f4485e513dc3cafe28391e6d (cited), flemish-gipod-government-decree-2016/p-45121a5109f35855d9d13502 (context), flemish-gipod-government-decree-2016/p-ce8f9b9236a6225b330dcae6 (context), flemish-gipod-government-decree-2016/p-f7ea911ef6c876803c389bd2 (cited), flemish-gipod-government-decree-2016/p-5ba41ae5ca58bcb867915458 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (context), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb","kind":"financial","title":"GIPOD decree of 4 April 2014, art. 16, §§ 1-2 (version from 10 May 2021), with implementing decree of 9 December 2016, art. 5, third paragraph (in force 1 January 2017): an administrative fine of EUR 100 to 10,000 may be imposed on a natural or legal person who breaches the obligations of GIPOD decree arts. 8 to 13 six times, if cumulatively it committed five breaches and then received a written reminder, committed the sixth breach within one year of the first and was given the opportunity to be heard, with or without counsel; the fine can only be imposed within one year of the day of the sixth breach and the decision is notified by registered letter or letter against receipt stating the amount, how and within what period to pay and how and within what period to appeal; the amount takes account of the seriousness of the breach, mitigating circumstances, the hindrance for road users, the size of the occupied zone and its duration; missed GIPOD entry periods cannot lead to this fine where the required permits allow an earlier start (implementing arts. 3/1, 3/4 and 3/6)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Een administratieve geldboete van 100 tot 10.000 euro kan worden opgelegd aan iedere natuurlijke persoon of rechtspersoon die zes keer een inbreuk pleegt op de verplichtingen, vermeld in artikel 8 tot en met 13, als aan de volgende cumulatieve voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"1° de betrokken persoon heeft vijf inbreuken gepleegd op de verplichtingen, vermeld in artikel 8 tot en met 13, en heeft vervolgens een schriftelijke aanmaning ontvangen om die verplichtingen na te leven;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"2° de betrokken persoon pleegt een zesde inbreuk binnen een termijn van één jaar na de eerste inbreuk;"},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"3° de betrokken persoon heeft, al dan niet bijgestaan door een raadsman, de kans gekregen om gehoord te worden."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Bij het bepalen van het bedrag van de administratieve geldboete wordt rekening gehouden met de ernst van de inbreuk en, in voorkomend geval, met verzachtende omstandigheden."},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De administratieve geldboete kan alleen worden opgelegd binnen een termijn van één jaar na de dag van de zesde inbreuk."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De betrokken natuurlijke persoon of rechtspersoon wordt van de beslissing tot het opleggen van de administratieve geldboete op de hoogte gebracht met een ter post aangetekende brief of met een brief tegen ontvangstbewijs."},{"id":"e8","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De kennisgeving van de beslissing vermeldt het bedrag, de wijze waarop en de termijn waarbinnen de boete moet worden betaald alsook de wijze waarop en de termijn waarbinnen beroep tegen de beslissing ingesteld kan worden."},{"id":"e9","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e10","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-cb7df2ba234f5c50c9c3969c","versionId":"1457855","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e11","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f4485e513dc3cafe28391e6d","versionId":"1457857","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e12","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"1° de ernst van de hinder voor de weggebruikers;\n2° de grootte van de zone die is ingenomen;\n3° de periode van de inname van de openbare weg."},{"id":"e13","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."},{"id":"e14","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"De leidend ambtenaar van het agentschap wijst personeelsleden aan die bevoegd zijn om overeenkomstig artikel 16 van het GIPOD-decreet van 4 april 2014 een administratieve geldboete op te leggen. Om het bedrag van de administratieve geldboete te bepalen wordt rekening gehouden met:"}],"actor":{"text":"Any natural or legal person bound by GIPOD decree arts. 8 to 13, such as an initiator of earthworks or works, may be fined; the fine is imposed by staff members of the agency designated by its leading official (implementing art. 5, third paragraph).","evidenceIds":["e1","e14"]},"action":{"text":"May receive an administrative fine of EUR 100 to 10,000 after six breaches of the obligations of arts. 8 to 13 that meet the cumulative conditions.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Cumulative: five breaches of the obligations of arts. 8 to 13 followed by a written reminder to comply; a sixth breach within one year of the first; and the person was given the opportunity to be heard ('de kans gekregen om gehoord te worden'), with or without counsel.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Implementing arts. 3/1, last paragraph (earthworks), 3/4, second paragraph (works) and 3/6, second paragraph (events): where the required permits allow a faster start, not respecting the GIPOD entry periods cannot give rise to the administrative fine of art. 16, § 1, first paragraph.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The fine can only be imposed within one year after the day of the sixth breach.","evidenceIds":["e6"]},{"text":"The decision is notified by registered letter or letter against receipt; the notice states the amount, how and within what period the fine must be paid, and how and within what period an appeal can be lodged.","evidenceIds":["e7","e8"]},{"text":"Implementing art. 5 in force since 1 January 2017 (implementing art. 9).","evidenceIds":["e13"]}],"quantities":[{"text":"EUR 100 to 10,000; under the decree the amount takes account of the seriousness of the breach and any mitigating circumstances, and under implementing art. 5, third paragraph, of the severity of the hindrance for road users, the size of the occupied zone and the period of occupation of the public road.","evidenceIds":["e1","e5","e14","e12"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 16 version 1423526 (from 10 May 2021) is the latest version of that article in the archived text, which already contains versions from 23 July 2026 of other articles; no later or future version of art. 16 is listed. Amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 5 version 1305666 (from 1 January 2017) is the only version of that article in the archive; arts. 3/1, 3/4 and 3/6 are in their versions from 13 November 2022. Amendments after the archive date were not checked.","Not covered: art. 16, § 2, first paragraph (the government designates who establishes breaches, imposes the fine and sends reminders; the findings hold until proof to the contrary) and § 3 (collection, writ of execution, five-year limitation of the claim). Art. 16/8 applies art. 16, § 2, except its second paragraph, to another fine of the decree, which this record does not cover. The Flemish enforcement framework of 2023-2026 was not checked for changes to GIPOD sanctions.","Separate rules of implementing art. 5: the agency's registered notice of default on each established breach (first and second paragraphs) is in lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d; the thirty-day payment term after the decision becomes final (fourth paragraph) is in lk-cacec1a9-7155-4eca-8c4c-ccf579947d90. Neither text says whether the notice of default is the written reminder of art. 16, § 1, 1°; that is not established here.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: split from the compound record lk-37ec7331-aac5-499d-ab99-462f926bdc99, which blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8b87a5b6375810d5dfcfca4e) found joined three rules with different actors and triggers; this record states the fine rule of decree art. 16, §§ 1-2, with the amount criteria of implementing art. 5, third paragraph, and the no-fine rules of implementing arts. 3/1, 3/4 and 3/6. Quotations re-checked against the archived Codex texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-13","evidenceIds":["e9","e10","e11"],"note":"Latest start among the parts this record states: the exceptions in Arts. 3/1, 3/4 and 3/6 of the GIPOD implementing decree of 9 December 2016. The fine itself, Art. 16 of the GIPOD Decree of 4 April 2014, has its present version since 10 May 2021, and Art. 5 of the implementing decree applies from 1 January 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-37ec7331-aac5-499d-ab99-462f926bdc99","evidenceIds":["e1"],"note":"Atomic successor of the compound GIPOD fine record: the fine rule of decree art. 16, §§ 1-2."}]}
```

## lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2

- inputSha256: `d1e94b3f29f9548dcc6b95ee8cad9d3a7a10356d1aee6ebc5bd61f986d97cd9b`
- dependencyDigests: `{"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7": "be9cf4c45bf699542234adf64d5f88ad7fd3057e23ec5dd7e025cccb2b753fab"}`
- passages: flemish-gipod-decree-2014/p-0c1b6cdf958fe2ecf13fcf13 (context), flemish-gipod-decree-2014/p-1f5ea6647be7806e4b7bd2a9 (cited), flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (context), flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-76e0ae58501d3e2733aef2a9 (context), flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (cited), flemish-gipod-decree-2014/p-1dcd9118e5e22edf62c2ff7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 9/3, fourth paragraph (version from 1 January 2022): the initiator (the natural or legal person who carries out an occupation of the public road or has it carried out) or a person it has designated applies for the signalisation permit with the data required under arts. 8, § 5 and 9, § 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-1f5ea6647be7806e4b7bd2a9","versionId":"1440060","versionStart":"2022-01-01","quote":"De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-1c8c431b2d38c28b946ed7bd","versionId":"1546591","versionStart":"2026-07-23","quote":"§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt."}],"actor":{"text":"The initiator (the natural or legal person who carries out an occupation or has it carried out), or a natural or legal person the initiator has designated.","evidenceIds":["e1","e2"]},"action":{"text":"Apply for the signalisation permit (the competent authority's permit to place signalisation for earthworks, works or events under art. 78.1.1 of the Road Code) with the data required under arts. 8, § 5 and 9, § 3.","evidenceIds":["e1","e3"]},"timing":[{"text":"Art. 9/3, fourth paragraph sets no period of its own; article version from 1 January 2022.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 9/3 version 1440060 (from 1 January 2022) is the latest version of that article in the archived consolidated text, which already contains the versions from 23 July 2026 of other articles (among them arts. 2, 3, 8 and 9); no later or future version of art. 9/3 is listed there. Amendments after the archive date were not checked.","The fourth paragraph has no condition in its wording: the five hindrance situations of the first paragraph are written as the condition of the municipality's hindrance entry (lk-c71b1526-db98-4da5-8584-916ec62a9a33), not of this application.","The filing route (municipal e-desk, or the GIPOD e-desk if the municipality has none) and the exclusion of signalisation on motorways are set by arts. 8, § 5 and 9, § 3 (versions from 23 July 2026), stated in lk-72c24059-7615-4b25-bf23-d6aafedfb9d7; this record does not repeat them as its own rule.","A contractor that carries out the occupation fits the definition of initiator, and so does a client that has it carried out; the text does not say which of them must apply when both fit, and a designated person may apply for the initiator.","Flie does not connect to GIPOD or to municipal e-desks; a site record could remind the office to apply for the signalisation permit as the company's own planning aid, never as confirmation that a permit was applied for or granted.","Split in LR5 from lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac; passages: p-1f5ea6647be7806e4b7bd2a9, p-99f3481021252dffe47169d6, p-6db8908ee5b05f887ebb5b51, p-1c8c431b2d38c28b946ed7bd.","LR5 improvement 2026-12-17: split from the compound record lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac, which two blind Opus initial reviews (run-lr5-opus-w24-36f6-a and -b, package lp-36f6a23b7b0194829ef02e47) found joined separate duties with different actors or triggers; this record states the initiator's signalisation-permit application of art. 9/3, fourth paragraph, linked to the art. 8, § 5 and art. 9, § 3 record lk-72c24059 it refers to. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e2","e3","e4"],"note":"Latest start among the parts this record states: Arts. 3 and 8 § 5 of the GIPOD Decree of 4 April 2014 in their versions of 23 July 2026. The duty itself, Art. 9/3, fourth paragraph, has its present version since 1 January 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac","evidenceIds":["e1"],"note":"Atomic successor: art. 9/3, fourth paragraph (initiator applies for the signalisation permit)."},{"type":"DEPENDS_ON","target":"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7","evidenceIds":["e1","e4"],"note":"Art. 9/3, fourth paragraph requires the data 'conform artikel 8, § 5, en artikel 9, § 3', the provisions stated in lk-72c24059."}]}
```

## lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d

- inputSha256: `fd49f07d0c9b828b8cd1bb7ff9f01a0eb8bcdea72f8d33c26ae54a533e6aae55`
- dependencyDigests: `{}`
- passages: flemish-gipod-government-decree-2016/p-ce8f9b9236a6225b330dcae6 (context), flemish-gipod-government-decree-2016/p-f7ea911ef6c876803c389bd2 (cited), flemish-gipod-government-decree-2016/p-5ba41ae5ca58bcb867915458 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (context), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d","kind":"obligation","title":"GIPOD implementing decree of 9 December 2016, art. 5, first and second paragraphs (in force 1 January 2017): when a staff member of the agency, designated by its leading official to establish breaches of the obligations of GIPOD decree arts. 8 to 13 and to send reminders, establishes such a breach, the staff member puts the person concerned on notice by registered letter stating the facts and the breaches and orders it to comply with its obligations, insofar as that is still possible, within a period set by the agency that runs from the date the registered letter is posted","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Ter uitvoering van artikel 16 van het GIPOD-decreet van 4 april 2014, wijst de leidend ambtenaar van het agentschap de personeelsleden aan die bevoegd zijn om inbreuken op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, vast te stellen en aanmaningen te verzenden."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Als het bevoegde personeelslid van het agentschap, vermeld in het eerste lid, een inbreuk vaststelt op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, stelt het de betrokkene met een aangetekende brief in gebreke"},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"stelt het de betrokkene met een aangetekende brief in gebreke door vermelding van de feiten en de inbreuken, en maant het hem aan om, voor zover dat nog mogelijk is, binnen een door het agentschap te bepalen termijn die loopt vanaf de datum van de afgifte op de post van de aangetekende brief, zijn verplichtingen alsnog na te komen."},{"id":"e4","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."}],"actor":{"text":"A staff member of the agency designated by the agency's leading official to establish breaches of GIPOD decree arts. 8 to 13 and send reminders. The person concerned (for example an initiator of earthworks or works) receives the notice.","evidenceIds":["e1","e2"]},"action":{"text":"Puts the person concerned on notice by registered letter stating the facts and the breaches, and orders it to comply with its obligations, insofar as still possible, within a period set by the agency.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The designated staff member establishes a breach of the obligations of GIPOD decree arts. 8 to 13. The text attaches the notice to each breach so established, not only to the sixth breach that can lead to a fine.","evidenceIds":["e2"]}],"timing":[{"text":"The compliance period is set by the agency and runs from the date the registered letter is posted; the article sets no length for it.","evidenceIds":["e3"]},{"text":"Implementing art. 5 in force since 1 January 2017 (implementing art. 9).","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 5 version 1305666 (from 1 January 2017) is the only version of that article in the archive. Amendments after the archive date were not checked.","Decree art. 16, § 2, first paragraph (version from 10 May 2021), on which the designation rests, provides that the government designates who establishes breaches, imposes the fine and sends reminders, and that the findings hold until proof to the contrary; not restated as a claim here.","The administrative fine after six breaches is in lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb. Neither text says whether this notice of default is the written reminder (schriftelijke aanmaning) that art. 16, § 1, 1°, requires after five breaches; that is not established here.","Flie does not connect to GIPOD; a company could record a received notice of default and its compliance period as its own office data, never as proof of a breach or of compliance.","LR5 improvement 2026-12-23: split from the compound record lk-37ec7331-aac5-499d-ab99-462f926bdc99, which blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8b87a5b6375810d5dfcfca4e) found joined three rules with different actors and triggers; this record states the agency's notice of default of implementing art. 5, first and second paragraphs. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e4","e1","e2"],"note":"Start of Art. 5 of the GIPOD implementing decree of 9 December 2016, set by its Art. 9. The archive holds only this version of Art. 5. Some duties whose breach it covers started later: Arts. 9 and 12 of the GIPOD Decree entered into force on 1 June 2021 (Art. 8 of the implementing decree)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-37ec7331-aac5-499d-ab99-462f926bdc99","evidenceIds":["e2"],"note":"Atomic successor of the compound GIPOD fine record: the agency's notice of default on each established breach (implementing art. 5, first and second paragraphs)."}]}
```

## lk-cacec1a9-7155-4eca-8c4c-ccf579947d90

- inputSha256: `eddf5cb1085eb576a538edeba95e32a7d541520bad897a6000e7cc63f272a98b`
- dependencyDigests: `{"lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb": "818119b71679eaa0fef34ce3dd4bc25eaa42c49c93ef4762a390c553fb0ec801"}`
- passages: flemish-gipod-government-decree-2016/p-ce8f9b9236a6225b330dcae6 (context), flemish-gipod-government-decree-2016/p-f7ea911ef6c876803c389bd2 (cited), flemish-gipod-government-decree-2016/p-5ba41ae5ca58bcb867915458 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (context), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cacec1a9-7155-4eca-8c4c-ccf579947d90","kind":"deadline","title":"GIPOD implementing decree of 9 December 2016, art. 5, fourth paragraph (in force 1 January 2017): an administrative fine imposed under GIPOD decree art. 16 must be paid within thirty days after the decision has become final; where the person does not appeal, the text refers to the period of thirty days from the posting of the registered letter or from the date of the letter against receipt notifying the decision, and after a confirming decision of the appeal body the person pays within thirty days after receiving that decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"De administratieve geldboete moet worden betaald binnen dertig dagen nadat de beslissing definitief is geworden."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Als de betrokkene niet in beroep gaat, is dat binnen de termijn van dertig dagen vanaf de datum van de afgifte op de post van de aangetekende brief of vanaf de datum van de brief tegen ontvangstbewijs, vermeld in artikel 16, § 2, derde lid. In geval van een bevestigende beslissing door de beroepsinstantie moet de betrokkene de administratieve geldboete betalen binnen dertig dagen na ontvangst van de beslissing van de beroepsinstantie."},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."}],"actor":{"text":"The natural or legal person on whom the administrative fine was imposed.","evidenceIds":["e2"]},"action":{"text":"Pays the administrative fine within thirty days after the decision has become final.","evidenceIds":["e1"]},"conditions":[{"text":"An administrative fine was imposed under GIPOD decree art. 16 and the decision has become final.","evidenceIds":["e1"]}],"timing":[{"text":"Without appeal: thirty days from the date the registered letter was posted or from the date of the letter against receipt by which the decision was notified (art. 16, § 2, third paragraph). The record reads this elliptic sentence as the payment period where no appeal is lodged; see the limitations.","evidenceIds":["e2"]},{"text":"After a confirming decision of the appeal body: within thirty days after receipt of that decision.","evidenceIds":["e2"]},{"text":"Implementing art. 5 in force since 1 January 2017 (implementing art. 9).","evidenceIds":["e3"]}],"quantities":[{"text":"Thirty days.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 5 version 1305666 (from 1 January 2017) is the only version of that article in the archive. Amendments after the archive date were not checked.","The second sentence of the paragraph reads 'Als de betrokkene niet in beroep gaat, is dat binnen de termijn van dertig dagen vanaf de datum van de afgifte op de post van de aangetekende brief of vanaf de datum van de brief tegen ontvangstbewijs, vermeld in artikel 16, § 2, derde lid.' It is elliptic: this record reads it as fixing the payment period when no appeal is lodged; it could also be read as saying when the decision becomes final. Which reading is correct is not established here.","The fine rule itself, with the notice of the decision that states how and within what period to pay and to appeal, is in lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb. The appeal route and its period are not set in art. 5 and were not researched. Art. 5, fifth paragraph charges officials of the Vlaamse Belastingdienst with issuing the writ of execution under decree art. 16, § 3, second paragraph, and collecting the fine; not restated as a claim.","Flie does not connect to GIPOD; a company could record the date of a fine decision and its payment date as its own office data, never as a computed legal deadline.","LR5 improvement 2026-12-23: split from the compound record lk-37ec7331-aac5-499d-ab99-462f926bdc99, which blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8b87a5b6375810d5dfcfca4e) found joined three rules with different actors and triggers; this record states the payment term of implementing art. 5, fourth paragraph, and marks the reading of its second sentence as an interpretation (claude-w25-rev-b). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e3","e1","e2"],"note":"Start of Art. 5 of the GIPOD implementing decree of 9 December 2016, set by its Art. 9. The archive holds only this version of Art. 5. Art. 16 of the GIPOD Decree, on the fine itself, is archived only in its version of 10 May 2021."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-37ec7331-aac5-499d-ab99-462f926bdc99","evidenceIds":["e1"],"note":"Atomic successor of the compound GIPOD fine record: the payment term (implementing art. 5, fourth paragraph)."},{"type":"DEPENDS_ON","target":"lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb","evidenceIds":["e1"],"note":"The payment term applies to an administrative fine imposed under GIPOD decree art. 16."}]}
```

## lk-5dc39719-ed92-4826-8c79-07ef5a2af5be

- inputSha256: `97003d0864afb91b30df9727e9d2c2cd9a14c797378c0520ae8b8c1e8c89ff8f`
- dependencyDigests: `{"lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad": "3dfe04aa6ea294c1499f1a909f42054baf4df22b94077ca8f4f4df12d7a159cb"}`
- passages: flemish-gipod-klip-amendment-decree-2026-01-30/p-8d5658dbca37d468bb57da7a (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-b81d32dcfc1e1ced4e7cf3f8 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-b14677bf6c033592689fcdd9 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-5e1295051e5331fdf89b09b5 (context), flemish-klip-decree-2008/p-360d849d67e2c853a928d4f2 (context), flemish-klip-decree-2008/p-a6bff9ea39f2525e70793d32 (cited), flemish-klip-decree-2008/p-b28d94bda027d27dcda66b7c (context), klip-fee-decree-2017/p-ebd31c70529b645641435535 (context), klip-fee-decree-2017/p-ce4a3105d9fc7ac8b04ed4a3 (cited), klip-fee-decree-2017/p-bc299b641db6edae23fe7011 (context), klip-fee-decree-2017/p-cdd2f38406cc4d384dc499ba (context), klip-fee-decree-2017/p-7ba42d4895f00703105b50d7 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-971a6d55b1076d174c45ac60 (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-fc37b7b2fbb6a624608a8adb (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-ecfe14413a6262a88d89394c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dc39719-ed92-4826-8c79-07ef5a2af5be","kind":"amendment","title":"Flemish government decree of 30 January 2026 amending two decrees implementing GIPOD and KLIP, arts. 2 and 3: art. 2 inserts art. 3/1 (annual indexation of the KLIP plan-request fees) into the KLIP fee decree of 8 September 2017, and art. 3 puts that art. 2 into force on 1 February 2026, while the Justel header gives 15 February 2026 as the decree's general entry into force; the content of art. 3/1 (formula, base and new index, rounding, no indexed amounts before 1 February 2026) is stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule:"},{"id":"e4","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks ge"},{"id":"e6","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden ge"},{"id":"e7","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b14677bf6c033592689fcdd9","quote":"Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026."},{"id":"e8","sourceId":"flemish-klip-decree-2008","passageId":"p-a6bff9ea39f2525e70793d32","versionId":"1461192","versionStart":"2024-01-01","quote":"Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap."},{"id":"e10","sourceId":"klip-fee-decree-2017","passageId":"p-ce4a3105d9fc7ac8b04ed4a3","versionId":"1323829","versionStart":"2018-01-01","quote":"Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is."},{"id":"e11","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer"},{"id":"e12","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd."},{"id":"e13","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-fc37b7b2fbb6a624608a8adb","quote":"Inwerkingtreding : 15 februari 2026"}],"actor":{"text":"The plan requester who files a KLIP plan request (such as a contractor) and owes the fee to the agency; the indexation inserted by this decree applies to the fees it pays.","evidenceIds":["e1","e8","e10"]},"action":{"text":"Art. 2 of the decree inserts art. 3/1 into the fee decree of 8 September 2017, linking the fees of KLIP decree art. 5, § 1 and fee decree arts. 1 to 3 to the consumer price index; art. 3 sets the entry into force of art. 2 on 1 February 2026.","evidenceIds":["e1","e7"]},"conditions":[{"text":"The archived Codex consolidation of the fee decree shows art. 3/1 as version 1538510 dated from 1 February 2026, which matches art. 3 of the amending decree.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Art. 2 in force on 1 February 2026 (art. 3); general entry into force of the decree 15 February 2026 according to the Justel header; the inserted art. 3/1 itself indexes from 1 February 2026 and collects no indexed amounts for earlier periods.","evidenceIds":["e4","e6","e7","e13"]}],"limitations":["Archived Justel text of the Flemish government decree of 30 January 2026 (SHA-256 5552fed5…), published 5 February 2026; several quotes from it are cut before garbled characters ('geïndexeerd'). The archived Codex consolidation of the 2017 fee decree (klip-fee-decree-2017) holds the same art. 3/1 from 1 February 2026 without the garbling. The quotations on the base index, the new index, the rounding and the EUR 5 amount of fee decree art. 1 (former evidence e2, e3, e5 and e9) were removed with the claims they supported; that rule is stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad, including the minister's power under fee decree art. 3 to adjust the art. 1 and art. 2 amounts within EUR 5 to 8 and EUR 5 to 30.","The decree was published on 5 February 2026 and the Justel header gives 15 February 2026 as its general entry into force, while its art. 3 puts art. 2 into force on 1 February 2026; the text of art. 3 is followed here. Whether a fee for a request made between 1 and 14 February 2026 could be indexed is not settled by the saved texts.","Flie could show a KLIP request cost estimate only as the company's own value, not as the official fee.","LR5 improvement 2026-12-17: narrowed to the amending act and its entry into force after two blind Opus initial reviews (run-lr5-opus-w24-3c30-a and -b, package lp-3c30c6b96a821c9dae9529c5) found that the art. 3/1 indexation rule duplicated the ACTIVE record lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad; kind changed from financial to amendment, the formula, rounding and base amounts were removed from the claims, and a DEPENDS_ON edge to lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad was added. That record does not cite the amending decree or the 1 versus 15 February 2026 entry-into-force point, which this record keeps.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e7","e12"],"note":"Art. 3 of the Decree of 30 January 2026 puts its Art. 2 into force on 1 February 2026, and the Codex shows Art. 3/1 of the fee decree from that date. The decree was published only on 5 February 2026 and the Justel header gives 15 February 2026 for the decree in general, so the effect on requests made from 1 to 14 February 2026 is uncertain."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad","evidenceIds":["e1","e11","e12"],"note":"This record states only that art. 2 of the decree of 30 January 2026 inserted art. 3/1 and when it took effect; the indexation rule of art. 3/1 and the base amounts it indexes are stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad."}]}
```

## lk-0658a512-647b-4368-87f5-accc26d837b7

- inputSha256: `57fc47b73a6f9d4709d70a48801233c083f1ff3854f096683c3e174371a02791`
- dependencyDigests: `{"lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494": "f68c26f6bc6c3f33d79dbe0332ca370d87d0b6789f0e1f8f8fda4b94800b1455"}`
- passages: flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (cited), flemish-heritage-government-decree-2014/p-00f9810c74fc1742a3ef2d40 (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context), flemish-heritage-government-decree-2014/p-1ab3c055b908df02664e0955 (cited), flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0658a512-647b-4368-87f5-accc26d837b7","kind":"financial","title":"Special heritage project subsidy (article 10.3.19, exceptional, unforeseen or urgent projects): rate of at least 60% and at most 100% of the total acceptable project costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ab3c055b908df02664e0955","versionId":"1542462","versionStart":"2026-04-15","quote":"2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;"},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The minister responsible for immovable heritage, who grants a project subsidy under article 10.3.19","evidenceIds":["e1","e2"]},"action":{"text":"Sets the project subsidy at no less than 60% and no more than 100% of the total acceptable project costs.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the project subsidy of article 10.3.19, which the minister may grant on their own initiative and within the budget credits to projects of an exceptional, unforeseen or urgent nature that fit the policy goals of the heritage policy note.","evidenceIds":["e2"]},{"text":"The ministerial decision that grants the subsidy states the percentage.","evidenceIds":["e3"]}],"quantities":[{"text":"At least 60% and at most 100% of the total acceptable project costs, both limits included.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.19, § 2, second paragraph, and § 4, 2° (version 1542462, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","Article 10.3.19 was added by article 16 of the decree of 3 April 2026, in force since 15 April 2026. The ordinary project subsidy after a call has its own rules in articles 10.3.1 to 10.3.13. The range for the ordinary call subsidy is 60% to 90% (article 10.3.4, § 1).","Funding by other public bodies limits the part of the costs that can be subsidised and can lower the subsidy: see lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a. Which costs qualify is in lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494. Negative scenario: a rate of 100% does not entitle a project to 100% if another public body already finances part of the costs.","LR5 improvement 2026-12-23: split from lk-1d084f8d-0c1c-401b-9422-ae404da07d51 after the Opus review claude-20261223-fr4. This record states only the rate (article 10.3.19, § 2, second paragraph).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e2","e3","e4"],"note":"Start of Art. 10.3.19 of the heritage decree of 16 May 2014, in force on 15 April 2026 (Art. 32 of the Decree of 3 April 2026). Art. 16 of that decree added the article, so there was no earlier version."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-1d084f8d-0c1c-401b-9422-ae404da07d51","evidenceIds":["e1"],"note":"One-rule successor: the rate; e1 repeats its e1."},{"type":"DEPENDS_ON","target":"lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494","evidenceIds":["e1"],"note":"Only costs that qualify under that record can count as acceptable project costs."}]}
```

## lk-0676a592-0c03-4591-ad6d-10b59a66547b

- inputSha256: `74b9d99b1883ad0aca2134cc228b880aef04e75ead19701c1cf5a0b005c61a1d`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-100a217b849bf0c86c184a95 (context), flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (cited), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0676a592-0c03-4591-ad6d-10b59a66547b","kind":"financial","title":"Flemish heritage municipality subsidy: yearly health-index adjustment from 1 January 2025 on the December 2024 base (Government decree Article 10.1.43, second paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024."}],"actor":{"text":"The authority that calculates the subsidy. The article uses the passive and names no body.","evidenceIds":["e1"]},"action":{"text":"Index the subsidy for recognised heritage municipalities (Article 10.1.38, first paragraph) every year with the health index of December of the year before the subsidy is committed (vastlegging).","evidenceIds":["e1"]},"timing":[{"text":"From 1 January 2025. The index used is that of December of the year before the commitment of the subsidy.","evidenceIds":["e1"]}],"quantities":[{"text":"Base index: the health index of December 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.43, version 1456011 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The amounts of Article 10.1.38, first paragraph (EUR 90,000, EUR 50,000 or EUR 10,000 depending on the municipality) were read but have no record of their own yet; this link is unresolved.","Negative scenario: a subsidy committed before 1 January 2025 is not indexed under this paragraph.","LR5 improvement 2026-12-23: split from lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3).","The article gives no rounding rule and no index figures; none are stated here.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"First application stated in Art. 10.1.43, second paragraph, of the heritage decree of 16 May 2014: indexation from 1 January 2025. The Codex version of the article dates from 1 January 2023, but this paragraph had no effect before 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad","evidenceIds":["e1"],"note":"Municipality part of the compound record; e1 repeats its e2."}]}
```

## lk-0b160003-a110-4e16-8016-00000000d5ad

- inputSha256: `7185d678539055caf1bca8eb20799d47062abceb1607ebb320906a469457a9ba`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-7e02fb5b4a1c6816165d255c (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (cited), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (context), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (cited), flemish-heritage-government-decree-2014/p-5e6a61260ee2c3beed4d76ce (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context), flemish-heritage-subsidy-amendment-2026-04-03/p-259e6fad83d32a0dd0b69d22 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-996f5890128302222f49aea6 (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-418cf816393d93ea2e779dd6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d5ad","kind":"exception","title":"Heritage project subsidy after a call (Government decree Article 10.3.1): the Belgian State, federal institutions, federated entities and Flemish public authorities are excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f711f36dd8a991feffb13f01","versionId":"1542441","versionStart":"2026-04-15","quote":"De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f711f36dd8a991feffb13f01","versionId":"1542441","versionStart":"2026-04-15","quote":"De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9eab03632a41c60c0d8d7f41","versionId":"1497978","versionStart":"2025-01-01","quote":"27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;"},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e5","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."},{"id":"e6","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-996f5890128302222f49aea6","quote":"2° in het tweede lid worden de woorden \"en deelstaten\" vervangen door de zinsnede \", deelstaten en de Vlaamse Overheid\"."}],"actor":{"text":"The Belgian State, federal institutions, federated entities and the Flemish public authorities (Vlaamse overheid, as defined in Article 2, 27°/1)","evidenceIds":["e2","e3"]},"action":{"text":"Are not eligible for a project subsidy.","evidenceIds":["e2"]},"conditions":[{"text":"The subsidy is the project subsidy after a call, which the minister may grant within the budget credits.","evidenceIds":["e1"]},{"text":"The project call was launched on or after 15 April 2026.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Educational institutions (onderwijsinstellingen) are not excluded.","evidenceIds":["e2"]},{"text":"Calls launched before 15 April 2026 stay under the rules that applied before that date. The express exclusion of the Flemish public authorities was added on that date and does not come from the earlier text.","evidenceIds":["e4","e5","e6"]}],"limitations":["Draft reading of archived Article 10.3.1. (Codex version 1542441; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The version of Article 10.3.1 before 15 April 2026 is not archived. Article 2, 2°, of the decree of 3 April 2026 shows only that its second paragraph then read \"en deelstaten\" without naming the Flemish public authorities; whether they were excluded in another way for older calls is UNKNOWN.","Article I.3 of the Bestuursdecreet of 7 December 2018 is not read, so which bodies belong to the Flemish public authorities is UNKNOWN here.","That the minister may grant the subsidy is a discretion, not an entitlement; it is recorded here only as context for the exclusion.","LR5 improvement 2026-12-23: \"Flemish Government\" corrected to the Flemish public authorities, the transitional rule of Article 30 added, and the excluded bodies made the only actor, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e2","e5","e4","e6"],"note":"Start of Art. 10.3.1 of the heritage decree of 16 May 2014 in the wording of the Decree of 3 April 2026, in force on 15 April 2026 (its Art. 32). Calls launched before that date keep the earlier rules (its Art. 30). An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-a110-4e16-8016-00000000dacb

- inputSha256: `f0ccec8c9ba9bc067c706c1ce2bcf717b8664c7b2a0427a41ad049ba08193d63`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b372020f58867e622e9a5aab (context), flemish-heritage-government-decree-2014/p-f16daf121e88784c9277c1ae (cited), flemish-heritage-government-decree-2014/p-4316a6e3300c809ae3e128b7 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dacb","kind":"financial","title":"Heritage project subsidy after a call (article 10.3.2): reduction for costs not justified within the period set by the agency","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f16daf121e88784c9277c1ae","versionId":"1542459","versionStart":"2026-04-15","quote":"§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f16daf121e88784c9277c1ae","versionId":"1542459","versionStart":"2026-04-15","quote":"In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden."},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The heritage agency, which asks; the beneficiary of a project subsidy granted after a call, who must provide","evidenceIds":["e1","e2"]},"action":{"text":"The agency may at any time ask the beneficiary, in writing or through the designated digital platform, for clarification or proof of costs concerning the final reports, and sets the period for the answer in the request. If the beneficiary does not provide them within that period, the subsidy may be reduced for the costs not justified.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy comes from a project call launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e3","e4"]}],"limitations":["Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The text of these articles in force before 15 April 2026 is not archived, so the rule for calls launched before that date is UNKNOWN. The article does not name who decides on the reduction, and it says that the subsidy 'can' be reduced. The second sentence says 'aanvrager' (applicant) for the person who must answer; this is read as the beneficiary to whom the request is sent.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the transitional rule of the decree of 3 April 2026 (articles 30 and 32) was added, and the title, actor and action now name the call subsidy and the period set in the request.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e4","e3"],"note":"Start of Art. 10.3.13 § 3 of the heritage decree of 16 May 2014 in the wording of the Decree of 3 April 2026, in force on 15 April 2026 (its Art. 32). Calls launched before that date keep the earlier rules (its Art. 30). An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f770868-0043-49c3-82a0-b54c16805caa

- inputSha256: `2c9197f27bef3430643481a1450a1b4c165a0db412005462b7bf07a4b377cca5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-13496f4057487c85ddaaaa27 (context), flemish-heritage-government-decree-2014/p-07165031a254463291158cde (cited), flemish-heritage-government-decree-2014/p-8ea9f458f1f09c736dcf97b5 (context), flemish-heritage-government-decree-2014/p-fdc6de8f31d40275c970a804 (context), flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (cited), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f770868-0043-49c3-82a0-b54c16805caa","kind":"deadline","title":"Heritage call project subsidy: the minister selects projects by the date in the call","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-07165031a254463291158cde","versionId":"1542455","versionStart":"2026-04-15","quote":"De minister beslist uiterlijk op de datum vermeld in de projectoproep welke projecten geselecteerd zijn."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;"},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The minister responsible for immovable heritage","evidenceIds":["e1"]},"action":{"text":"Decides which projects are selected, no later than the date stated in the project call.","evidenceIds":["e1"]},"conditions":[{"text":"The project call was launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The latest date is the one that the call must state for the selection decision. The decree sets no fixed date.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.10, first paragraph, first sentence (version 1542455, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","The article does not say what happens if the minister decides after the date in the call. The text of these articles in force before 15 April 2026 is not archived, so the rule for calls launched before that date is UNKNOWN.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000d931, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the selection decision and its latest date (article 10.3.10, first paragraph, first sentence). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e2","e4","e3"],"note":"Start of Arts. 10.3.6 and 10.3.10 of the heritage decree of 16 May 2014 in the wording of the Decree of 3 April 2026, in force on 15 April 2026 (its Art. 32). Calls launched before that date keep the earlier rules (its Art. 30). An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000d931","evidenceIds":["e1"],"note":"One-rule successor: the selection decision and its latest date (article 10.3.10, first paragraph, first sentence)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-540e0d6393a737e5f0f406c3 (cited by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
§ 3. Het aanvraagdossier bestaat uit de volgende documenten:
1° een correct en volledig ingevuld aanvraagformulier, waarvan de productieregistrator het model bepaalt na overleg met de productiecoördinator;
2° de documenten die de aanvraag staven en die in het aanvraagformulier worden vermeld.
Volgende stukken maken deel uit van het aanvraagdossier:
1° een meetschema met aanduiding van de relevante energiestromen en de locatie van de meetinrichtingen;
2° een keuringsverslag dat voldoet aan de vereisten, vermeld in artikel 6.2/3.3;
3° een correct en volledig ingevuld inlichtingenformulier over de verwerking van de afvalstoffen, waarvan de OVAM het model bepaalt, in geval van een aanvraag voor een productie-installatie waarin afvalstoffen worden aangewend;
4° de gegevens van de natuurlijke of rechtspersoon aan wie de garanties van oorsprong voor de installatie moeten worden toegekend.
```

### flemish-energy-decree-2010 p-a06a986db7a9d962551d406e (cited by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
§ 4. Als het aanvraagdossier niet volledig is, brengt de productieregistrator binnen twee maanden na de dag waarop hij de aanvraag heeft ontvangen, of na de dag waarop hij de bijkomende informatie heeft ontvangen, de aanvrager daarvan schriftelijk op de hoogte. In dat bericht worden de redenen vermeld waarom geoordeeld is dat de aanvraag niet volledig is en de termijn waarin de aanvrager, op straffe van verval van de aanvraag, het aanvraagdossier kan vervolledigen.
```

### flemish-energy-decree-2010 p-2ccf0f2c11504991d30384d6 (context by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
§ 5. De productieregistrator beslist binnen twee maanden na de dag waarop hij het aanvraagdossier heeft ontvangen, of na de dag waarop hij de bijkomende informatie ter vervollediging van het aanvraagdossier heeft ontvangen, of de energie die opgewekt is door de productie-installatie in kwestie, voldoet aan de voorwaarden voor de toekenning van garanties van oorsprong, vermeld in artikel 6.2/3.3, en op welke wijze de geproduceerde hoeveelheid energie die recht geeft op garanties van oorsprong, wordt berekend, met inbegrip van de metingen die daarvoor nodig zijn conform artikel 6.2./3.4. De aanvrager wordt daarvan schriftelijk op de hoogte gebracht binnen tien werkdagen na de dag waarop de productieregistrator de beslissing heeft genomen.
```

### flemish-energy-decree-2010 p-2264b0a8f9bcc7887243e3cb (context by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
§ 2. De productieregistrator is, afhankelijk van de productie, een van de volgende partijen:
1° het VEKA voor:
a) de productie van elektriciteit uit hernieuwbare energiebronnen en kwalitatieve warmte-krachtkoppeling, met uitzondering van de productie van elektriciteit uit zonne-energie;
b) de productie van warmte en koude uit hernieuwbare energiebronnen;
2° de beheerder van het net, vermeld in artikel 6.1.2, § 4 voor de productie van elektriciteit uit zonne-energie;
3° de aardgasvervoerder, vermeld in de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, voor de productie van gas uit hernieuwbare energiebronnen.
```

### flemish-energy-decree-2010 p-61d314a00b05ae6397e26031 (context by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
...
```

### flemish-energy-decree-2010 p-fd036a002dc25f85d10f86db (cited by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
§ 1. Een aanvraag tot toekenning van garanties van oorsprong wordt ingediend door de eigenaar van de productie-installatie of door een partij die hij daarvoor heeft aangesteld, hierna de aanvrager genoemd, bij de productieregistrator.
```

### flemish-energy-decree-2010 p-be567ca35acf21291ef98744 (context by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
§ 4. Als de productieregistrator vaststelt dat er meer of minder garanties van oorsprong zijn toegekend dan het aantal waarop de eigenaar van de productie-installatie recht had, kan hij, nadat hij de eigenaar van de productie-installatie gehoord heeft, zijn oorspronkelijke beslissing met terugwerkende kracht wijzigen en een rechtzetting van de toegekende garanties van oorsprong doorvoeren.
```

### flemish-energy-decree-2010 p-5b0ecf220fce6f2e52390380 (cited by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
In afwijking van artikel 6.2/3.1, § 1, hoeft er geen aparte aanvraag te worden ingediend als al een aanvraag tot toekenning van groenestroomcertificaten als vermeld in artikel 6.1.2, of een aanvraag tot toekenning van warmte-krachtcertificaten als vermeld in artikel 6.2.2, is ingediend. Die aanvraag wordt dan geacht deel uit te maken van de aanvraag tot toekenning van groenestroomcertificaten, vermeld in artikel 6.1.2, of de aanvraag tot toekenning van warmte-krachtcertificaten, vermeld in artikel 6.2.2.
In het geval, vermeld in het eerste lid, start de toekenning van garanties van oorsprong voor elektriciteit die opgewekt is uit hernieuwbare energiebronnen, op hetzelfde moment als de toekenning van groenestroomcertificaten, vermeld in artikel 6.1.7, derde lid, en start de toekenning van garanties van oorsprong voor elektriciteit die opgewekt is uit kwalitatieve warmte-krachtkoppeling op hetzelfde moment als de toekenning van warmte-krachtcertificaten, vermeld in artikel 6.2.7, derde lid.
```

### flemish-energy-decree-2010 p-6f9939da64e95115f261b736 (context by lk-ffb708ce-fe48-483e-b9d1-c824323f996f)

```text
In afwijking van artikel 6.2/3.5 wordt de eerste maandelijkse berekening, vermeld in artikel 6.2./3.4, op de volgende wijze uitgevoerd:
1° voor installaties die elektriciteit produceren uit zonne-energie: op basis van de elektriciteit die is geproduceerd vanaf de plaatsing van de productiemeter door de netbeheerder;
2° voor installaties met een elektrisch nominaal vermogen uit andere hernieuwbare energiebronnen dan zonne-energie of kwalitatieve warmte-krachtkoppeling dat kleiner is dan of gelijk aan 200 kW: op basis van de energie die is geproduceerd vanaf de datum van het verslag van het gelijkvormigheidsonderzoek of de controle van de technische installaties, vermeld in het Algemeen Reglement op de Elektrische Installaties, op voorwaarde dat de aanvraag wordt ontvangen binnen een jaar na de datum van dat verslag.
```

### flemish-energy-decree-2010 p-e750025e269678049f07e8e4 (context by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-db54228601a030646c1d5822 (cited by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-decree-2010 p-10eb82579f033fdb77ad00d2 (context by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
§ 1. Met het oog op het verstrekken van leningen ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik en de woningkwaliteit, kan de minister met een energiehuis, dat optreedt als kredietgever, als erkenning een samenwerkingsovereenkomst sluiten.
Een energiehuis wordt door de gemeente voorgesteld, na overleg met het openbaar centrum voor maatschappelijk welzijn, wat wordt aangetoond met een kopie van het verslag van de gemeenteraad. Als de territoriale werking van een energiehuis zich situeert op het grondgebied van verschillende gemeenten, wordt het energiehuis voorgesteld door alle betrokken gemeenten, na overleg met de betrokken openbare centra voor maatschappelijk welzijn. Samenwerkingsovereenkomsten met nieuwe energiehuizen of wijzigingen in de territoriale werking van een energiehuis kunnen enkel in werking treden op 1 januari. Het bewijs van de beslissing van de gemeente tot wijziging van de territoriale werking wordt uiterlijk op 1 oktober van het kalenderjaar voorafgaand aan de inwerkingtreding van de wijziging aan het VEKA voorgelegd.
Het beoogde werkingsgebied van het energiehuis bestaat op het moment van de erkenning, vermeld in het eerste lid, uit een of meer gemeenten waar samen minimaal 35.000 private huishoudens wonen.
Een energiehuis beschikt over de nodige kennis en expertise, alsook over de erkenning van de bevoegde diensten om als kredietgever op te treden. Het bewijs van de expertise en van de erkenning van de bevoegde diensten wordt uiterlijk 1 juli van het kalenderjaar voorafgaand aan de inwerkingtreding van de samenwerkingsovereenkomst voorgelegd aan het VEKA.
Het energiehuis verliest van rechtswege zijn erkenning zodra de samenwerkingsovereenkomst, vermeld in het eerste lid, met inachtneming van de in de overeenkomst bepaalde voorwaarden is beëindigd.
Uiterlijk op 1 januari 2026 is de territoriale werking van een energiehuis in overeenstemming met de principes, vermeld in artikel 6 van het Regiodecreet van 3 februari 2023. Artikel 7 van het Regiodecreet van het voormelde decreet is van overeenkomstige toepassing, met dien verstande dat het bevoegde orgaan van een energiehuis de aanvraag tot afwijking indient.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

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

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2, lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9, lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2, lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9, lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2, lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9, lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ffbbea7a86eed6579fcb7ceb (context by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
5.43.2.36, 1° | de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van periodieke metingen. Als de meting niet uitgevoerd kan worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder daarvan uiterlijk 24 uren op voorhand op de hoogte;
5.43.2.36, 2° | voor continue metingen bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder. De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.30, §2 | De exploitant brengt de afdeling, bevoegd voor milieuhandhaving, op de hoogte van de resultaten van de controle van de geautomatiseerde meetsystemen.
5.43.3.31, eerste lid | De meet- of berekeningsresultaten worden ter inzage van de toezichthouder gehouden.
5.43.3.31, tweede lid | De exploitant registreert, verwerkt en presenteert die resultaten op zodanige wijze dat de toezichthouder kan controleren of de exploitatievoorwaarden en de emissiegrenswaarden die zijn opgenomen in de vergunning worden nageleefd.
5.43.3.31, derde lid | Voor continue metingen, uitgevoerd op stookinstallaties waarin biomassa wordt verbrand, bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder.
5.43.3.31, laatste lid | De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.32 | Voor stookinstallaties waarin biomassa wordt verbrand, wordt de toezichthouder vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen.
5.43.4.2, eerste lid | Iedere verandering van brandstof, van het zwavelgehalte van de vloeibare brandstof en van de uren van buitengebruikstelling, alsook iedere andere verandering die de toepasselijke emissiegrenswaarden beïnvloedt, wordt ingeschreven in een register, dat de exploitant ter beschikking houdt van de toezichthoudende overheid.
5.51.4.1 | De gebruiker houdt het verslag van de risicoanalyse en een register met GGO's en pathogene organismen, aangewend in het kader van ingeperkt gebruik, ter beschikking van de toezichthouders en de bevoegde instantie.
5.51.4.2, § 2, tweede lid, laatste zin | Dat controleprogramma moet ter beschikking gehouden worden van de toezichthoudende overheid.
5.53.3.2, § 1 | De meetinrichting is ofwel: 1° een vleugelradmeter of meter met schroef van het Woltman type; 2° een dynamische turbinemeter; 3° een elektromagnetische meter; 4° een ultrasone meter; 5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
5.53.3.2, § 2 | Een andere meter of meetmethode dan deze vermeld in § 1 is toegelaten mits gemotiveerde aanvraag door de exploitant en uitdrukkelijke toestemming van de vergunningverlenende overheid.
5.53.3.3, § 4 | Op elke meter staan volgende aanduidingen: 1° de naam van de fabricant of het merk van de meter; 2° het bouwjaar en het fabricagenummer; 3° de vermelding van de stroomrichting; 4° de maximale bedrijfsdruk indien deze hoger kan zijn dan 10 bar. Op koudwatermeters, zoals gedefinieerd in het koninklijk besluit van 18 februari 1977 betreffende de koudwatermeters, moeten bovendien ook volgende gegevens vermeld staan: 1° de metrologische klasse en het nominaal meetvermogen; 2° het modelgoedkeuringsteken; 3° het ijkmerkteken.
5.53.3.3, §5, derde zin | (...) een attest (...) dat op eenvoudig verzoek aan de met toezicht belaste ambtenaren wordt voorgelegd. (...)
5.53.3.3, §6, derde zin | (...) De stand van de meter wordt bij het wegnemen en het terugplaatsen genoteerd in een register. (...)
5.53.3.3, § 9 | De stand van iedere debietmeter wordt genoteerd in een register op de laatste kalenderdag van elk jaar waarin grondwater werd opgepompt en telkens wanneer, om welke reden ook, de debietmeter verwijderd of herplaatst wordt.
5.53.4.6, § 2. | De gegevens, bedoeld in artikel 5.53.4.5 en § 1, worden door de exploitant bijgehouden in een register, dat ter plaatse of in een gecentraliseerde databank van het bedrijf ter inzage wordt gehouden van de toezichthouders.
5.53.4.7 | De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30 000 m3 per jaar bedraagt, deelt elk jaar de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. Hij doet dit overeenkomstig de artikelen 2 en 3 van het besluit van de Vlaamse Regering tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van de deel IA en IV van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 7 januari 2005 tot wijziging van de besluiten van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, 18 maart 1997 houdende vaststelling van de modaliteiten voor aangifte van de opgepompte of gewonnen hoeveelheden grondwater door de maatschappijen die instaan voor de openbare drinkwatervoorziening ten behoeve van de bepaling van de heffing, 28 juni 2002 tot uitvoering van het Hoofdstuk IIIbis van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging en Hoofdstuk IVbis van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, 5 december 2003 tot vaststelling van het Vlaams reglement inzake afvalvoorkoming en -beheer, en 2 april 2004 tot invoering van het integrale milieujaarverslag.
5.53.4.8 | Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wijziging of verbouwing van een grondwaterwinning of grondwaterwinningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, bezorgt de exploitant de volgende gegevens aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater : 7° de kwaliteit van het opgepompte grondwater
[... 180 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-8f669aa46c59c63588c9369e (cited by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
[... 4900 characters before]
 op basis van de vluchten voor een volledig jaar; ze worden per vliegtuigtype berekend voor de verschillende vliegroutes (landen en opstijgen) en voor de dagperiode, de avondperiode en de nachtperiode afzonderlijk.
5.57.1.2, § 5 | Binnen de verschillende Lden-geluidszones wordt het aantal potentieel sterk gehinderden bepaald, opgesplitst per betrokken gemeente. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit gebeurt de bepaling van het aantal potentieel sterk gehinderden op basis van de formule
5.57.2.2, § 2, tweede lid | De exploitant bezorgt een exemplaar van dit plan: 1° aan de afdeling Milieu, bevoegd voor de omgevingsvergunning; 2° aan de afdeling, bevoegd voor milieuhandhaving; 3° aan de afdeling, bevoegd voor de geluidshinder; 4° aan de Bestendige Deputatie van de provincie(s) waarover de geluidscontouren zich uitstrekken; 5° aan het college van burgemeester en schepenen van de gemeente(n) waarover de geluidscontouren zich uitstrekken.
5.57.2.2, § 3 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, worden het plan, bedoeld in § 2, en de gegevens, bedoeld in artikel 5.57.1.2, § 5, uiterlijk tegen 30 april van het jaar dat volgt op het jaar waarover de berekening gaat, bezorgd aan de in § 2 vermelde instanties.
5.60.3, § 1, laatste zin | De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
5.60.3, § 4 | Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin tenminste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen: 1° | | het volgnummer, de datum en het uur van de aanvoer; 2° | | de herkomst en de oorsprong; 3° | | de vervoerder; 4° | | de aangevoerde hoeveelheid; 5° | | opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is.
5.60.6 | De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen. De exploitant meldt elke effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;
6.3.0.3 | Klemtoonverlichting mag uitsluitend gericht zijn op de inrichting of onderdelen ervan.
6.3.0.4 | Lichtreclame mag de normale intensiteit van de openbare verlichting niet overtreffen.
6.5.3.1, § 1, 5° | (...) dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3ccc12d753f14c7c432aef10 (context by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
6.5.4.1, eerste zin | Opslaginstallaties dienen geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.1, tweede en derde zin | Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een certificaat op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit certificaat vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.2 | Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het certificaat op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
6.5.4.3, eerste lid | Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht : - zijn erkenningsnummer; - de datum van de plaatsing van de opslaginstallatie; - de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
6.5.4.4, eerste volzin | Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het certificaat van de installatie samen met de certificaten of de beproevingsverslagen van de onderdelen ervan.
6.5.4.4, tweede volzin | De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het certificaat van de installatie.
6.5.5.2, § 2 | Van de termijn, vermeld in § 1, kan worden afgeweken bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur van de ondergrondse houder in te schatten, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders en/of het classificeren van houders naargelang de kwaliteitstoestand. De aanvaarding van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu bevoegd voor de omgevingsvergunning en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
6.10.2.2, § 1, eerste volzin | De exploitatie van een vast opgestelde zendantenne of de verandering van een vast opgestelde zendantenne is verboden zonder conformiteitsattest, met uitzondering van straalverbindingen.
6.10.2.2, § 2, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven zoals vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 2, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 3, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 3, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 5, laatste zin | Voor die antennes dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 6 | Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2bis, §1, eerste lid | Voor de vast opgestelde zendantennes, vermeld in artikel 6.10.2.2. en waarvoor een kennisgeving geldt, wordt voorafgaand aan de exploitatie een kennisgeving ingediend via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven.
6.10.2.2bis, §1, tweede lid | Deze kennisgeving bevat volgende elementen: 1° de gegevens van de aanvrager: naam van de aanvrager, naam van de operator, namelijk een rechtspersoon of een natuurlijke persoon, in voorkomend geval, de roepnaam, telefoonnummer van de aanvrager, e-mailadres van de aanvrager, volledig adres van de aanvrager en site met vast opgestelde zendantennes; 2° de gebruikte frequentie (MHz); 3° in voorkomend geval, de gebruikte technologie en of het gaat om een actief antennesysteem; 4° vermogen, geleverd aan de antenne (dBm); 5° hoogte (centerlijn) ten opzichte van het maaiveld (m); 6° in voorkomend geval, de aanduiding binnen- of buitenantenne; 7° in voorkomend geval, afmetingen van de antenne; 8° in voorkomend geval, de visuele impact; 9° de winst (dBi); 10° in voorkomend geval, azimut (° ), het noorden is nul, het oosten 90 enzovoort (stralingsrichting); 11° antennetype: fabrikant en referentie (indien van toepassing); 12° de coördinaten van de vast opgestelde zendantenne: de coördinaten worden in Lambert72 opgegeven.
6.10.2.8, § 1 | Elke operator die een conformiteitsattest aanvraagt, is een retributie verschuldigd.
6.10.2.8, § 4 | Een bewijs van betaling van de retributi
[... 60 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fbd49334d5f470d2e608348d (context by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART 10. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1, §4, tweede lid | Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ebe74952adfbc4561d38629c (cited by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
ART 12. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
1.5.2.1, vierde lid, eerste zin | Bij elk volgend ingeperkt gebruik van risiconiveau 1 stuurt de gebruiker de risicoanalyse aan de technisch deskundige.
1.5.2.1, vierde lid, tweede zin | De technisch deskundige brengt de bevoegde instantie op de hoogte van de ontvangst van de risicoanalyse van het volgende gebruik van risiconiveau 1.
1.5.2.1, vierde lid, derde zin | De gebruiker kan de activiteit van risiconiveau 1 aanvangen de dag na de verzending van de risicoanalyse.
1.5.2.1, vierde lid, vierde zin | Zodra de technisch deskundige een probleem vaststelt met betrekking tot de risicoanalyse, informeert hij de bevoegde instantie daarover.
4.1.4.2 | De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
4.1.5.2 | Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherm
[... 5198 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c1992596fd3afdf4ef136c4a (context by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
4.1.9.2.3, §3, eerste en laatste lid | De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven. (…) Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
4.1.9.2.3, §3, tweede lid | De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan (…) het comité voor preventie en bescherming op het werk,(…)
4.1.9.2.4, §1 | De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
4.1.9.2.4, §2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
4.1.9.2.4, §2, tweede lid | Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
4.1.9.5.1, §1, 1° en 2° | De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen: 1° de volgende documenten bezorgen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring; c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn; 2° de volgende documenten ter beschikking stellen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2; b) alle al dan niet door de milieureglementering opgelegde relevante documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid moet verschaffen of ter inzage moet houden;
4.2.5.2.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.3.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.4.2, § 2 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
4.3.2.2, § 3, derde lid, eerste zin | De afdeling, bevoegd voor milieuhandhaving dient tenminste 10 dagen vóór de aanvang van de werken in kennis gesteld van de aanleg van de in het eerste lid bedoelde meetputten.
4.3.2.2, § 3, derde lid, laatste zin | De exploitant moet een technische steekkaart, opgemaakt of geattesteerd door de aannemer die de meetputten heeft aangelegd, en die alle technische gegevens in verband met de constructie en de uitgevoerde testpomping bevat, ter beschikking houden van de toezichthouder.
4.3.2.3, § 3 | In het geval, vermeld in paragraaf 1, meldt de exploitant aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in paragraaf 2, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
4.4.2.4, eerste volzin | De exploitant houdt de schoorsteenhoogteberekening, vermeld in artikel 4.4.2.3, ter beschikking van de toezichthouder.
4.4.5.3, § 1 | De in artikel 4.4.5.2. bedoelde exploitant dient zich in staat van paraatheid te houden voor het treffen van de in artikel 4.4.5.2. bedoelde maatregelen zodra: 1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 190 μg/m3; 2° ofwel gedurende drie opeenvolgende uren het gemeten uurgemiddelde van stikstofdioxide in de omgevingslucht hoger is dan 150 μg/m3.
4.4.6.2.1, § 4 | Het programma, vermeld in paragraaf 1, bestaat uit de volgende onderdelen : 1° een opdeling van de inrichting in productie-eenheden, als dat van toepassing is; 2° een inventaris van alle apparaten die het registratiecriterium overschrijden; 3° een meet- en herstelprogramma; 4° een berekening van de emissies; 5° een rapportering.
4.4.6.2.2,§ 2 | Als de meetwaarde van een gemeten apparaat het registratiecriterium overschrijdt, of als er bij een apparaat met een IR-camera een lek gedetecteerd wordt, worden binnen een termijn van twee maanden na de meting de volgende gegevens in een inventaris opgenomen of geactualiseerd: 1° identificatie van het apparaat : type, locatie, identificatienummer; 2° naam product; 3° beschrijving van de productstroom : a) gas of vloeibaar; b) gew% organische stoffen (exclusief methaan; vol% bij gassen), met een dampdruk groter dan 0,3 kPa bij 20 °C; 4° datum en resultaten van de uitgevoerde metingen; 5° de uitgevoerde herstelling en de datum van 
[... 1688 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9, lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9, lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9, lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-0a9adbbc-2ba6-4ad4-a32c-88bf3dcf1902, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-17ee056513ada598990056a9 (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d; excerpt; retrieve the complete passage with source.passages)

```text
ART 20. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
27, §1, eerste lid | Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
28, §2, eerste lid | Een oriënterend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het oriënterend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
29 | Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risicogrond.
30 | In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd: 1° in dat privatieve deel is of was een risico-inrichting gevestigd; 2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel. Het oriënterend bodemonderzoek wordt uitgevoerd o
[... 5893 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1afd1036620cb13d9ec93f34 (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
69, §2 | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat bodemverontreiniging een onmiddellijk gevaar vormt en veiligheidsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
70, §2, eerste volzin | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat voorzorgsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
78, tweede volzin | Het evaluatierapport wordt aan de bevoegde overheid en de OVAM overgemaakt.
96 | “Een erkende bodemsaneringsorganisatie heeft minstens de volgende taken met betrekking tot de activiteit waarvoor ze is opgericht: 1° het opmaken van een algemeen bodempreventieplan; 2° het stimuleren en optimaliseren van onderzoeks- en saneringsconcepten; 3° het verlenen van advies inzake preventie, beheersing, bodemonderzoek en bodemsanering van de bodemverontreiniging, alsook inzake de voorbereiding en opvolging van voorzorgsmaatregelen, aan de personen die met de bodemsaneringsorganisatie een overeenkomst hebben gesloten als vermeld in artikel 97, §1.
97, §2, eerste twee volzinnen | De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform §1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig §1.
101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
101, §2 | De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
101, §3, eerste volzin | In alle akten betreffende de overdracht van gronden neemt de instrumenterende ambtenaar de verklaring van de overdrager of desgevallend de gemandateerde op dat de verwerver voor het sluiten van de overeenkomst op de hoogte is gebracht van de inhoud van het bodemattest.
101, §3, tweede volzin | De instrumenterende ambtenaar neemt tevens de inhoud van het bodemattest in de akte op.
102, §1, eerste lid, tweede lid, eerste zin | Risicogronden kunnen slechts overgedragen worden als er vooraf een oriënterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd. In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek.
102, §2 | Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
117 | In de akte houdende overdracht van de gronden vermeldt de instrumenterende ambtenaar dat de bepalingen van afdeling II werden toegepast.
122, §1 | Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
122, §3, eerste volzin | De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in §1.
123, §1 | Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
124, §1 | De Vlaamse Regering wijst de waterbodems aan waar de beheerder binnen een door haar bepaalde termijn op eigen initiatief en op eigen kosten een waterbodemonderzoek moet uitvoeren.
125, §3 | Een waterbodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure vastgesteld door de Vlaamse Regering. Bij ontstentenis van dergelijke standaardprocedure wordt het waterbodemonderzoek uitgevoerd volgens een code van goede praktijk.
142, tweede lid | Een siteonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 44, tweede lid, voor de bodem verontreinigende activiteit waarvoor de site is vastgesteld. Bij gebrek aan een dergelijke standaardprocedure wordt het siteonderzoek uitgevoerd volgens een code van goede praktijk. Een verslag van siteonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fc76ea0e8a62b1feb2ad5083 (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f; excerpt; retrieve the complete passage with source.passages)

```text
ART 21. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
5 | De monsternemingen in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld.
6, eerste lid | De analyses in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld of volgens een methode die door de OVAM gelijkwaardig wordt verklaard.
61 | De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij het VLAREBO-besluit van 14 december 2007, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema : 1° een eerste maal : a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011; b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat : voor 31 december 2015; c) de risico-inrichtingen waarvan de
[... 2592 characters]
gst ervan.
86, tweede lid, eerste vijf zinnen | Binnen een termijn van tien dagen na ontvangst ervan maakt de burgemeester het bodemsaneringsproject gedurende dertig dagen bekend door aanplakking van een bericht op de plaats waar de bodemsaneringswerken gepland zijn en op de plaatsen die gereserveerd zijn voor de officiële berichten van bekendmaking. Gedurende diezelfde periode van dertig dagen legt hij het bodemsaneringsproject ter inzage bij de diensten van het gemeentebestuur. Tijdens die periode van bekendmaking kan iedereen schriftelijk bezwaren en opmerkingen richten aan het college van burgemeester en schepenen. Na afloop van de periode van bekendmaking maakt de burgemeester een proces-verbaal op over de ingediende bezwaren en opmerkingen. Uiterlijk vijftig dagen na ontvangst van het bodemsaneringsproject wordt het proces-verbaal aan de OVAM bezorgd.
89, §1, tweede lid, eerste zin | Als de OVAM aanvullingen of wijzigingen oplegt, kan ze een termijn bepalen waarbinnen het aangepaste bodemsaneringsproject aan de OVAM moet worden bezorgd.
103, eerste lid | De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken: 1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren; 2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
104, eerste zin | Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een beëdigd landmeter, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken.
234 | Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-46b5c172e1d82971fde71f49 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
ART 19. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 26 maart 2004 houdende regels tot uitvoering van het oppervlaktedelfstoffendecreet, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14, § 2, tweede zin | De nieuwe vergunninghouder stelt het departement hiervan per beveiligde zending in kennis.
15, § 3, eerste lid | Indien de vergunninghouder een tijdelijke opslag van de uit zijn onderzoeksareaal gewonnen oppervlaktedelfstoffen voorziet op een perceel dat geen deel uitmaakt van de aanvraag, dient hij het departement daarvan schriftelijk en voorafgaandelijk op de hoogte te brengen, met opgave van de referenties van dit perceel. Dit geldt zowel voor percelen gelegen binnen als buiten het ontginningsgebied.
24 | Uiterlijk op 31 maart na elk volledig kalenderjaar vanaf de start van de vergunningstermijn bezorgt de vergunninghouder aan het departement een voortgangsrapport over de exploitatie en de eindafwerking in het voorbije kalenderjaar, in de vorm van een digitale zending in een geschikt uitwisselingsformaat, vastgesteld door het departement. Bij wijze van uitzondering heeft het eerste basisvoortgangsrapport betrekking op de periode vanaf de aanvang van de ontginning tot en met het einde van het eerste volledige kalenderjaar dat binnen de vergunningstermijn valt. De verplichting om jaarlijks een voortgangsrapport te bezorgen aan het departement, eindigt met een laatste basisvoortgangsrapport wanneer de eindafwerking volledig gerealiseerd is. Na een eerste basisvoortgangsrapport kunnen de daaropvolgende jaarlijkse voortgangsrapporten zich beperken tot het aanleveren van de gegevens die wijzigingen inhouden ten opzichte van de vorige voortgangsrapporten. Ook ingeval er in het voorbije kalenderjaar geen enkele wijziging is opgetreden, wordt dit aan het departement gemeld. In elk geval wordt om de vijf jaar een geactualiseerd basisvoortgangsrapport aan het departement bezorgd. Het basisvoortgangsrapport bevat minstens de volgende gegevens: 1° de stand van zaken betreffende de ontginning die bestaat uit een situeringsplan en een opgave van de ontgonnen hoeveelheden, eventueel opgesplitst in de verschillende soorten delfstoffen, en de gerealiseerde dieptes; 2° een digitaal grafisch opmetingsbestand, gerefereerd in het Lambert BD72-stelsel en de Tweede Algemene Waterpassing (TAW). Daarin zijn de volgende gegevens opgenomen: a) kadastrale gegevens; b) grens van de vergunning; c) situering van alle gebouwen; d) situering van de toegangswegen en uitbatingswegen; e) aanduiding van grachten, beken en andere waterlopen; f) aanduiding van de ontginningsfronten; g) voldoende hoogtepeilen van het maaiveld; h) voldoende hoogtepeilen van het oorspronkelijke reliëf binnen de vergunning, voor het gedeelte van de vergunning waar de ontginning aangevat wordt na 1 januari 2018; i) in geval van droge ontginning: voldoende hoogtepeilen langs taluds en ontginningsfronten; j) in geval van natte ontginning: voldoende peilpunten van de baggerzones; k) voldoende hoogtepeilen of voldoende peilpunten van de gerealiseerde opvullingen en de definitieve eindafwerking; l) aanduiding van waterplassen, slibbekkens en andere bekkens; m) aanduiding, met behulp van inkleuring of arcering, van de delen die niet in ontginning zijn of die onaangeroerd zijn, de delen die in ontginning, inclusief afgedekt, zijn, en de delen die hun eindafwerking gekregen hebben; n) aanduiding van de referentiepunten voor de opeenvolgende metingen; 3° een tabel met een bondige beschrijving van de referentiepunten, onder meer piket, grenspaal, merkteken en hoek van het gebouw, samen met de respectieve coördinaten in Lambert BD72/TAW; 4° de grondbalans met de geraamde hoeveelheden teelaarde en overige dekgronden, de werkelijk gerealiseerde depots, de hergebruikte teelaarde, dekgronden en tussenlagen in het kader van de eindafwerking of de nabestemming en de nog te reserveren teelaarde, dekgronden en tussenlagen; 5° een plan met de zonering en fasering van de ontginning en met vermelding van de oppervlakten van de verschillende zones; 6° de stand van zaken betreffende de realisatie van de eindafwerking, met opgave van de percelen of delen van percelen waarvan de eindafwerking is gerealiseerd.
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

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

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-50c9c7d58fa6e6e7a3c08380 (context by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
§2. De leidend ambtenaar van het departement wijst de gewestelijke stedenbouwkundige inspecteurs aan.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6f8087d30fe7dc6f055357d0 (cited by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
ART 12. (vanaf 2026-04-01)
Binnen de grenzen van hun bevoegdheid kunnen ook herstelinstanties als vermeld in artikel 16.1.3 van het decreet van 5 april 1995, en artikel 1.4.9 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, die niet tot de Vlaamse overheid behoren, herstelschikkingen sluiten. Artikel 62, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is van overeenkomstige toepassing.
Herstelschikkingen worden in de volgende gevallen bekrachtigd door de volgende instanties of personen:
1° als ze betrekking hebben op publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd: de Vlaamse herstelraad, vermeld in artikel 16 van dit besluit;
2° als ze uitgaan van een herstelinstantie van de Vlaamse overheid, en betrekking hebben op publieke schade aan belangen die door milieuvoorschriften worden beschermd: de leidend ambtenaar van de entiteit waartoe de herstelinstantie behoort, of de gemachtigde van die leidend ambtenaar;
3° als ze uitgaan van een herstelinstantie als vermeld in het eerste lid, en betrekking hebben op publieke schade aan belangen die door milieuvoorschriften worden beschermd: het college van burgemeester en schepen van de gemeente waarin de publieke schade zich heeft voorgedaan.
In afwijking van het tweede lid worden herstelschikkingen bekrachtigd door de Vlaamse minister, bevoegd voor omgeving, of de gemachtigde van de minister, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 euro overstijgt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6e5f7857b0b1c5a93b8674a6 (context by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
ART 13. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2bd3b5b3b7105d93699c8208 (context by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
ART 19. (vanaf 2026-04-01)
Algemene beleidslijnen, vermeld in artikel 76, eerste lid Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die van toepassing zijn voor de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, of onderdelen daarvan, worden vastgesteld door de Vlaamse Regering op voorstel van de Vlaamse minister, bevoegd voor omgeving, en de Vlaamse minister, bevoegd voor justitie en handhaving, elk voor wat hen betreft.
Met behoud van de toepassing van het eerste lid, zijn de beleidslijnen, opgenomen in bijlage 5 die bij dit besluit is gevoegd, algemene beleidslijnen als vermeld in artikel 76, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
De algemene beleidslijnen, vermeld in het eerste en tweede lid, kunnen worden aangevuld en geconcretiseerd in een omgevingshandhavingsprogramma.
Het omgevingshandhavingsprogramma, vermeld in het derde lid, komt tot stand op voorstel van het departement aan de minister, bevoegd voor omgeving, en wordt bij uitvoeringsbesluit vastgesteld door de Vlaamse Regering. Het goedgekeurde omgevingshandhavingsprogramma wordt bekendgemaakt op de website van het departement. De Vlaamse minister, bevoegd voor omgeving, kan het omgevingshandhavingsprogramma verder aanvullen of verfijnen.
Over de ontwerpen van algemene beleidslijnen, vermeld in het eerste lid, en het omgevingshandhavingsprogramma, vermeld in het tweede en derde lid, wordt voor de definitieve goedkeuring advies gevraagd aan de bevoegde strategische adviesraden.
De Vlaamse minister, bevoegd voor omgeving, rapporteert periodiek, en minstens in het tweede en vijfde jaar van de regeerperiode, over de uitvoering van de beleidslijnen en het omgevingshandhavingsprogramma, vermeld in het eerste tot en met het vierde lid, in een omgevingshandhavingsrapport.
Het departement organiseert een omgevingshandhavingsforum voor de handhavingspartners die betrokken zijn bij de omgevingshandhaving om informatie uit te wisselen over hun taken en opdrachten en om de onderlinge kennisdeling te faciliteren om de stroomlijning van de handhaving te stimuleren.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-37c8f90a224038a9194cf02e (cited by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
ART 21. (vanaf 2026-04-01)
Zolang de Vlaamse herstelraad, vermeld in artikel 16 van dit besluit, niet is samengesteld conform artikel 16, §4, van dit besluit, worden zijn bevoegdheden waargenomen door de Hoge Raad voor de Handhavingsuitvoering, vermeld in artikel 6.3.7 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zoals van kracht op 31 maart 2026. Het mandaat van de leden van de Hoge Raad voor de Handhavingsuitvoering wordt van rechtswege verlengd tot aan de samenstelling van de Vlaamse herstelraad op grond van artikel 16, §4, van dit besluit tot maximaal 1 april 2027, behalve als die leden daar uitdrukkelijk van afzien. In dat laatste geval wordt voor het openstaande mandaat een specifieke oproep tot kandidaten georganiseerd. De leden die worden aangewezen op grond van een specifieke oproep tot kandidaten, worden aangewezen tot maximaal 1 april 2027.
De leden van de Hoge Raad voor de Handhavingsuitvoering, vermeld in het eerste lid, worden ondersteund en vergoed conform de regeling, vermeld in artikel 6.3.9 §5 en 6.3.16 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zoals van kracht op 31 maart 2026.
Zolang het procedure- en werkingsreglement, vermeld in artikel 16, §3, vierde lid, van dit besluit niet is vastgesteld, geldt het procedure- en werkingsreglement, vermeld in artikel 6.3.14 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zoals van kracht op 31 maart 2026.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1a6c1878665a1d1c69491ba2 (context by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
ART 22. (vanaf 2026-04-01)
Het omgevingshandhavingsprogramma dat is vastgesteld bij besluit van de Vlaamse Regering van 16 december 2022 tot vaststelling van het omgevingshandhavingsprogramma, vermeld in artikel 16.2.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en artikel 6.1.3 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt gelijkgesteld met een handhavingsprogramma als vermeld in artikel 76 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
Het omgevingshandhavingsprogramma van 16 december 2022, vermeld in het eerste lid, blijft tot aan zijn vervanging van toepassing in de mate waarin het niet strijdig is met Vlaamse regelgeving of de algemene beleidslijnen, vermeld in artikel 19 van dit besluit.
```

### flemish-enforcement-framework-decree-2023-codex p-a408ffa0ab2c7b1f8309b3e0 (context by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
In de herstelschikking kan de herstelinstantie al de volgende beslissingen nemen:
1° feitelijk herstel toestaan door het realiseren van een met de referentietoestand gelijkwaardige toestand, die aangepast is aan het project dat de personen, vermeld in artikel 60, eerste lid, 2°, willen realiseren;
2° een korting van maximaal 50% toestaan op het herstel bij financieel equivalent dat conform artikel 48 is verschuldigd;
3° bepalen dat premies, subsidies en andere vormen van steun die aan partijen bij de herstelschikking, andere dan overtreders, worden uitgekeerd voor werken en diensten die binnen de herstelplicht vallen, ten dele niet zullen worden teruggevorderd van de overtreders, met een maximum van 50%;
4° bepalen dat de overtreder voor de uitvoering van werken en diensten die binnen zijn herstelplicht vallen, toch deels in aanmerking kan komen voor premies, subsidies en andere vormen van steun die conform de normale regels te verkrijgen zijn, met een maximum van 50%;
5° toestaan dat in een andere zekerheidsstelling wordt voorzien dan de wettelijke hypotheek, vermeld in artikel 71, §3;
6° de herstelplicht verdelen onder de personen met wie de herstelschikking wordt gesloten, of sommige personen daarvan vrijstellen.
De voordelen, vermeld in het eerste lid, 2° tot en met 6°, gelden alleen voor de personen die tot de herstelschikking zijn toegetreden.
```

### flemish-enforcement-framework-decree-2023-codex p-ebb9373f791752ee191b1ecd (cited by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
§1. De herstelschikkingen die gesloten zijn met herstelinstanties die tot de Vlaamse overheid behoren, hebben pas rechtsgevolgen:
1° nadat ze zijn bekrachtigd door het personeelslid of de instantie van de Vlaam­se overheid die de Vlaamse Regering aanwijst;
2° nadat ze zijn opgenomen in een akte die voldoet aan de vereisten van de wet van 25 Ventôse jaar XI op het notarisambt, en op dezelfde wijze uitvoerbaar is. De voormelde akte kan pas worden verleden als de instrumenterende amb­tenaar daarvoor de toestemming heeft verkregen van het personeelslid of de instantie, vermeld in punt 1°.
Als de herstelschikking voorziet in de voordelen, vermeld in artikel 61, eerste lid, 3° en 4°, verzoekt het personeelslid of de instantie, vermeld in het eerste lid, 1°, de leidend ambtenaar van de entiteit die instaat voor de uitbetaling van de premie of subsidie om goedkeuring.
Deze paragraaf is niet van toepassing als de herstelschikking wordt geslo­ten met een lid van de Vlaamse Regering die optreedt in de hoedanigheid van bevoegde herstelinstantie.
```

### flemish-enforcement-framework-decree-2023-codex p-9ce741cc68e0330fbc0e610b (context by lk-c38afa0f-03cd-494e-a4ce-f407756e9d99)

```text
§ 2. De Vlaamse Regering kan onder voorwaarden die ze bepaalt, aan herstelin­stanties die niet tot de Vlaamse overheid behoren, de bevoegdheid verlenen om herstelschikkingen te sluiten als vermeld in paragraaf 1.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-869b79abc305ef90f49c8317 (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
ART 22. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14 | De houder van een vergunning deelt elke substantiële wijziging in een vergunningscriterium, vermeld in artikelen 9 en 10, onmiddellijk met een aangetekende brief mee aan de Vlaamse Regering.
16 | De houder van een vergunning dient jaarlijks met een aangetekende brief een rapport in bij de Vlaamse Regering met een overzicht van de in het voorbije jaar verrichte activiteiten, en een overzicht van de in het eerstvolgende jaar geplande activiteiten. Als er in het voorbije jaar geen activiteiten verricht zijn, of in het eerstvolgende jaar geen activiteiten gepland zijn, is de vergunninghouder niet ontslagen van zijn verplichting om dat in een jaarlijks rapport aan de Vlaamse Regering te melden. Het jaarlijkse rapport wordt ingediend uiterlijk voor het einde van de derde maand nadat een jaarlijkse periode verstreken is vanaf de datum van het besluit van de Vlaamse Regering waarbij de vergunning verleend is.
20, eerste lid, eerste volzin | Een vergunning kan pas worden overgedragen, inclusief het overdragen dat volgt uit wijzigingen in de vennootschapsstructuur, na de schriftelijke toestemming van de Vlaamse Regering.
45, eerste lid, eerste volzin | De exploitant informeert de Vlaamse Regering over alle geplande wijzigingen in de exploitatie van een opslaglocatie, met inbegrip van wijzigingen in verband met de exploitant.
47, § 2, tweede lid | De exploitant houdt een register bij van de hoeveelheden en kenmerken van de geleverde en geïnjecteerde koolstofdioxidestromen, met inbegrip van hun samenstelling.
49 | Elk jaar, of, als de Vlaamse Regering dat in het kader van een bepaalde opslagvergunning nodig acht, met een hogere frequentie, dient de exploitant de volgende gegevens in bij de minister : 1° alle resultaten van de monitoring overeenkomstig artikel 48 tijdens de verslagperiode, met inbegrip van de informatie over de gebruikte monitoringstechnologie; 2° de hoeveelheden en kenmerken van de tijdens de verslagperiode geleverde en geïnjecteerde koolstofdioxidestromen, met inbegrip van de samenstelling van deze stromen, zoals geregistreerd overeenkomstig artikel 47, § 2, tweede lid; 3° het bewijs dat een financiële zekerheid of een gelijkwaardige voorziening is gesteld en aangehouden wordt overeenkomstig artikel 57 en artikel 43, 9° ; 4° alle andere informatie die de minister als relevant beschouwt om de naleving van de opslagvergunningsvoorwaarden te beoordelen en om de kennis te vergroten over het gedrag van het koolstofdioxide in de opslaglocatie.
51, § 1, eerste lid, eerste deel van de eerste volzin | Bij lekkages of significante onregelmatigheden stelt [...] de exploitant de minister onmiddellijk met een aangetekende brief in kennis (...)
51, § 1, eerste lid, laatste volzin | In geval van lekkages en significante onregelmatigheden die een lekkagerisico inhouden, stelt de exploitant ook de afdeling van het departement Leefmilieu, Natuur en Energie, bevoegd voor luchtverontreiniging, daarvan in kennis.
63/11 | De houder van een vergunning deelt elke wijziging in een vergunningscriterium, vermeld in artikel 63/5 en 63/6, onmiddellijk mee aan de Vlaamse Regering.
63/13 | De houder van een vergunning dient jaarlijks een rapport in bij de Vlaamse Regering met een overzicht van de in het voorbije jaar verrichte activiteiten, en een overzicht van de in het eerstvolgende jaar geplande activiteiten. Als er in het voorbije jaar geen activiteiten verricht zijn, of in het eerstvolgende jaar geen activiteiten gepland zijn, is de vergunninghouder niet ontslagen van zijn verplichting om dat in een jaarlijks rapport aan de Vlaamse Regering te melden. Het jaarlijkse rapport wordt ingediend uiterlijk voor het einde van de derde maand nadat een jaarlijkse periode verstreken is vanaf de datum van het besluit van de Vlaamse Regering waarbij de vergunning verleend is.
63/17, eerste lid, eerste volzin | Een vergunning kan pas worden overgedragen, inclusief het overdragen dat volgt uit wijzigingen in de vennootschapsstructuur, na de schriftelijke toestemming van de Vlaamse Regering.
```

### flemish-vlarebo-2007 p-398fe70d0ab612ccdf17f22b (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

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

### flemish-vlarebo-2007 p-c67d27b2fb9eb0cabccc5b20 (cited by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een landmeter-expert, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken. De eigenaars en gebruikers van die gronden kunnen opmerkingen in het proces-verbaal van de plaatsbeschrijving laten opnemen.
```

### flemish-vlarebo-2007 p-ad2be6bda46edb4cf14b8688 (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
Een bodemsaneringsorganisatie kan erkend worden door de Vlaamse Regering als ze voldoet aan de voorwaarden van het Bodemdecreet, en aan de volgende aanvullende erkenningsvoorwaarden :
1° een bodemsaneringsorganisatie is opgericht als vereniging zonder winstgevend doel overeenkomstig het Wetboek van vennootschappen en verenigingen;
2° een bodemsaneringsorganisatie heeft als statutair doel de uitvoering van de opdrachten, vermeld in artikelen 96 en 97 van het Bodemdecreet;
3° de bestuurders van de bodemsaneringsorganisatie en de personen die de bodemsaneringsorganisatie kunnen verbinden, hebben hun burgerlijke en politieke rechten.
```

### flemish-gipod-decree-2014 p-1c8c431b2d38c28b946ed7bd (cited by lk-012551bf-c5ec-4065-ac2d-aa1fde844012, lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het e-loket van GIPOD gebeurt:
1° de minimale informatie die moet worden geregistreerd over de aanvraag en het antwoord in het GIPOD;
2° de manier waarop de informatie, vermeld in punt 1°, in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1dcd9118e5e22edf62c2ff7a (cited by lk-012551bf-c5ec-4065-ac2d-aa1fde844012, lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 1. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk in dat voldoet aan al de volgende voorwaarden:
1° het leidt tot hinder die veroorzaakt wordt door minstens een van de volgende situaties:
a) er wordt een rijstrook ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers;
b) een deel van een rijstrook wordt ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of tijdelijke verkeerslichten worden gebruikt;
c) er wordt eenrichtingsverkeer opgeheven of ingesteld;
d) er wordt een straat afgesloten;
e) er wordt een omleiding ingesteld;
2° het neemt meer dan een dag in beslag;
3° er is een signalisatievergunning voor nodig.
De Vlaamse Regering bepaalt de termijnen waarin de gegevens, vermeld in het eerste lid, in het GIPOD moeten worden ingegeven.
Ten vroegste twee jaar na de datum van de inwerkingtreding van dit artikel kan de Vlaamse Regering de verplichting, vermeld in het eerste lid, uitbreiden tot andere werken die hinder veroorzaken.
§1/1. De initiatiefnemer, of een natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk aan een fysieke infrastructuur als vermeld in artikel 2, 4), van de Gigabitinfrastructuur-verordening, dat groter is dan 50 m², in.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat werken die een beperkte oppervlakte en impact hebben of werken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-decree-2014 p-6121509de0c8de09fc835661 (context by lk-012551bf-c5ec-4065-ac2d-aa1fde844012)

```text
§ 2. Bij een werk wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening ingegeven van het werk en van de werfzone, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### klip-gigabit-decree-2026 p-6887b81ba448c86c06c06cad (context by lk-012551bf-c5ec-4065-ac2d-aa1fde844012)

```text
In artikel 8 van hetzelfde decreet, vervangen bij het decreet van 17 december 2021, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt het tweede lid vervangen door wat volgt:
“De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat grondwerken die een beperkte oppervlakte en impact hebben, of grondwerken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.”;
2° in paragraaf 3 worden de woorden “een duidelijke beschrijving” vervangen door de zinsnede “de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening”;
3° in paragraaf 3 worden de woorden “en van de grondwerkzone” opgeheven.
```

### klip-gigabit-decree-2026 p-bbd975ccceb24f468bf032a6 (cited by lk-012551bf-c5ec-4065-ac2d-aa1fde844012)

```text
In artikel 9 van hetzelfde decreet, vervangen bij het decreet van 17 december 2021, worden de volgende wijzigingen aangebracht:
1° er wordt een paragraaf 1/1 ingevoegd, die luidt als volgt:
“§1/1. De initiatiefnemer, of een natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk aan een fysieke infrastructuur als vermeld in artikel 2, 4), van de Gigabitinfrastructuur-verordening, dat groter is dan 50 m2, in.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat werken die een beperkte oppervlakte en impact hebben of werken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.”;
2° in paragraaf 2 worden de woorden “een duidelijke beschrijving” vervangen door de zinsnede “de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening”.
```

### klip-gigabit-decree-2026 p-e9df836cd4a7c3259afcf7fc (context by lk-012551bf-c5ec-4065-ac2d-aa1fde844012)

```text
In artikel 9/2, §3, van hetzelfde decreet, ingevoegd bij het decreet van 17 december 2021, worden de volgende wijzigingen aangebracht:
1° de woorden “een duidelijke beschrijving” worden vervangen door de zinsnede “de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening,”;
2° de woorden “en van de grondwerkzone” worden opgeheven.
```

### eu-gigabit-infrastructure-act-2024-1309 p-a824325da5198f96f21479cc (context by lk-012551bf-c5ec-4065-ac2d-aa1fde844012)

```text
Artikel 1
Onderwerp en toepassingsgebied
1. Deze verordening heeft tot doel de uitrol van netwerken met zeer hoge capaciteit (very high capacity networks — VHC-netwerken) te faciliteren en te stimuleren door het gezamenlijke gebruik van bestaande fysieke infrastructuur te bevorderen en door een efficiëntere uitrol van nieuwe fysieke infrastructuur mogelijk te maken, zodat dergelijke netwerken sneller en goedkoper kunnen worden uitgerold.
2. Indien een bepaling van deze verordening in strijd is met een bepaling van Richtlijn 2002/77/EG, (EU) 2018/1972 of (EU) 2022/2555, heeft de desbetreffende bepaling van die richtlijnen voorrang.
3. In deze verordening worden minimumeisen vastgesteld voor de verwezenlijking van de in lid 1 genoemde doelstellingen. De lidstaten kunnen in overeenstemming met het recht van de Unie maatregelen handhaven of invoeren die strikter of gedetailleerder zijn dan die minimumeisen, indien de maatregelen dienen om het gezamenlijke gebruik van bestaande fysieke infrastructuur te bevorderen of een efficiëntere uitrol van nieuwe fysieke infrastructuur mogelijk te maken.
4. In afwijking van lid 3 van dit artikel handhaven de lidstaten de in dat lid bedoelde maatregelen niet, of voeren ze die niet in, met betrekking tot artikel 3, lid 5, eerste alinea, punten a) tot en met e), artikel 3, leden 7 en 10, artikel 4, lid 7, artikel 5, lid 2, tweede alinea, artikel 5, lid 5, artikel 6, lid 2, en artikel 10, leden 7 en 8.
5. Deze verordening laat de verantwoordelijkheid van de lidstaten om de nationale veiligheid te beschermen en hun bevoegdheid om andere essentiële staatsfuncties te beschermen, waaronder het verdedigen van de territoriale integriteit van de staat en het handhaven van de openbare orde, onverlet.
```

### eu-gigabit-infrastructure-act-2024-1309 p-0990be28d82e3f58ccb8e727 (cited by lk-012551bf-c5ec-4065-ac2d-aa1fde844012)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening zijn de definities van Richtlijn (EU) 2018/1972 van toepassing, in het bijzonder de definities van “elektronischecommunicatienetwerk”, “netwerk met zeer hoge capaciteit”, “openbaar elektronischecommunicatienetwerk”, “netwerkaansluitpunt”, “bijbehorende faciliteiten”, “eindgebruiker”, “beveiliging van netwerken en diensten”, “toegang” en “exploitant”.
De volgende definities zijn eveneens van toepassing:
1) | “netwerkexploitant”: a) | een exploitant zoals gedefinieerd in artikel 2, punt 29), van Richtlijn (EU) 2018/1972; b) | een onderneming die fysieke infrastructuur aanbiedt die tot doel heeft diensten te leveren op het gebied van: i) | de productie, het transport of de distributie van: — | gas; — | elektriciteit, met inbegrip van openbare verlichting; — | verwarming; — | water, met inbegrip van de afvoer of verwerking van afval- en rioolwater, en drainagesystemen; ii) | vervoer, met inbegrip van vervoer via spoorwegen, wegen, waaronder stadswegen, tunnels, havens en luchthavens;
2) | “publiekrechtelijke instantie”: een instantie die voldoet aan alle volgende kenmerken: a) | zij is opgericht met het specifieke doel te voorzien in behoeften van algemeen belang die niet van industriële of commerciële aard zijn; b) | zij bezit rechtspersoonlijkheid; c) | zij wordt geheel of grotendeels gefinancierd door nationale, regionale of lokale overheden of door andere publiekrechtelijke instanties of haar beheer staat onder toezicht van dergelijke overheden of instanties, of zij heeft een bestuurs-, leidinggevend of toezichthoudend orgaan waarvan de leden voor meer dan de helft door nationale, regionale of lokale overheden of andere publiekrechtelijke instanties zijn aangewezen;
3) | “overheidsinstantie”: een nationale, regionale of lokale overheid, een publiekrechtelijke instantie of een verband gevormd door een of meer van dergelijke overheden of een of meer van dergelijke publiekrechtelijke instanties;
4) | “fysieke infrastructuur”: a) | elk element van een netwerk dat bedoeld is om er andere elementen van een netwerk in onder te brengen zonder dat het zelf een actief element van het netwerk wordt, zoals buizen, masten, kabelgoten, inspectieputten, mangaten, straatkasten, antenne-installaties, torens en palen, alsook gebouwen en de daken en delen van de gevels daarvan, of toegangen tot gebouwen, en elke andere voorziening, met inbegrip van straatmeubilair, zoals lantaarnpalen, verkeersborden, verkeerslichten, aanplakborden en tolpoorten, alsook bus- en tramhaltes en metro- en treinstations; b) | wanneer die geen deel uitmaakt van een netwerk en eigendom is of onder zeggenschap staat van overheidsinstanties: gebouwen en de daken en delen van de gevels daarvan, of toegangen tot gebouwen, en elke andere voorziening, met inbegrip van straatmeubilair, zoals lantaarnpalen, verkeersborden, verkeerslichten, aanplakborden en tolpoorten, alsook bus- en tramhaltes en metro- en treinstations. Kabels, met inbegrip van onbelicht glasvezel, alsook elementen van netwerken die worden gebruikt voor de voorziening van voor menselijke consumptie bestemd water zoals bedoeld in artikel 2, punt 1), van Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad (21), zijn geen fysieke infrastructuur in de zin van deze verordening;
5) | “civiele werken”: elk product van een geheel van bouwkundige of civieltechnische werken dat bestemd is om als zodanig een economische of technische functie te vervullen en dat een of meer elementen van een fysieke infrastructuur omvat;
6) | “fysieke binnenhuisinfrastructuur”: fysieke infrastructuur of installaties op de locatie van de eindgebruiker, met inbegrip van elementen die gemeenschappelijk eigendom zijn, die bestemd zijn om er vaste en/of draadloze toegangsnetwerken in onder te brengen, voor zover die netwerken elektronischecommunicatiediensten kunnen leveren en door middel waarvan het toegangspunt van het gebouw kan worden aangesloten op het netwerkaansluitpunt;
7) | “binnenhuisglasvezelbekabeling”: glasvezelkabels op de locatie van de eindgebruiker, met inbegrip van elementen die gemeenschappelijk eigendom zijn, die bestemd zijn om elektronischecommunicatiediensten te leveren en het toegangspunt van het gebouw te verbinden met het netwerkaansluitpunt;
8) | “glasvezelklare fysieke binnenhuisinfrastructuur”: fysieke binnenhuisinfrastructuur die bestemd is om er glasvezelelementen in onder te brengen;
9) | “ingrijpende renovatiewerken”: civiele werken op de locatie van de eindgebruiker die de gehele fysieke binnenhuisinfrastructuur of een aanzienlijk deel daarvan structureel wijzigen en waarvoor naar nationaal recht een bouwvergunning is vereist;
10) | “vergunning”: een expliciet of impliciet besluit of een reeks expliciete of impliciete besluiten die gelijktijdig of achtereenvolgens door een of meer bevoegde autoriteiten worden genomen en die een onderneming uit hoofde van het nationale recht nodig heeft om bouwkundige of civieltechnische werken uit te voeren die nodig zijn voor de uitrol van elementen van VHC-netwerken;
11) | “toegangspunt”: een in of buiten het gebouw gelegen fysiek punt dat toegankelijk is voor ondernemingen die openbare elektronischecommunicatienetwerken aanbieden of gemachtigd zijn die aan te bieden, en waar het netwerk op de glasvezelklare fysieke binnenhuisinfrastructuur kan worden aangesloten;
12) | “doorgangsrechten”: rechten zoals bedoeld in artikel 43, lid 1, van Richtlijn (EU) 2018/1972, die aan een exploitant zijn verleend om faciliteiten te installeren op, boven of onder openbare of particuliere eigendom voor de uitrol van VHC-netwerken en bijbehorende faciliteiten.
```

### eu-gigabit-infrastructure-act-2024-1309 p-5739f4c26df956b758c16d95 (context by lk-012551bf-c5ec-4065-ac2d-aa1fde844012; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 3
Toegang tot bestaande fysieke infrastructuur
1. Netwerkexploitanten en overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur voldoen op schriftelijk verzoek van een exploitant aan alle redelijke verzoeken om toegang tot die fysieke infrastructuur onder billijke en redelijke voorwaarden, met inbegrip van de prijs, met het oog op de uitrol van elementen van VHC-netwerken of bijbehorende faciliteiten. Overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur voldoen ook onder niet-discriminerende voorwaarden aan alle redelijke verzoeken om toegang. In dergelijke schriftelijke verzoeken worden de elementen van de fysieke infrastructuur waartoe toegang wordt gevraagd, alsook een specifiek tijdschema, gespecificeerd. De lidstaten kunnen gedetailleerde voorschriften vaststellen met betrekking tot de administratieve aspecten van de verzoeken.
2. Op verzoek van een exploitant onderhandelen rechtspersonen die in de eerste plaats actief zijn als huurders van grond of als houders van rechten — met uitzondering van eigendomsrechten — op grond waarop faciliteiten worden of zijn geïnstalleerd met het oog op de uitrol van elementen van VHC-netwerken, of die huurcontracten beheren namens grondeigenaren, en exploitanten te goeder trouw met elkaar over de toegang tot dergelijke grond, ook over de prijs, die indien passend de marktomstandigheden weerspiegelt, overeenkomstig het nationale overeenkomstenrecht.
De in de eerste alinea van dit lid bedoelde exploitanten en rechtspersonen stellen de nationale regelgevende instantie in kennis van de sluiting van de overeenkomstig de eerste alinea bereikte overeenkomsten, met inbegrip van de afgesproken prijs.
De lidstaten kunnen richtsnoeren verstrekken over de voorwaarden van dergelijke overeenkomsten, met inbegrip van de prijs, om het sluiten ervan te vergemakkelijken.
3. De lidstaten kunnen bepalen dat eigenaren van particuliere commerciële gebouwen die geen eigendom zijn of onder zeggenschap staan van een netwerkexploitant, op schriftelijk verzoek van een exploitant moeten voldoen aan redelijke verzoeken om toegang tot die gebouwen, met inbegrip van hun daken, met het oog op de installatie van elementen van VHC-netwerken of bijbehorende faciliteiten onder billijke en redelijke voorwaarden en tegen een marktconforme prijs. Voorafgaand aan een dergelijk verzoek van de toegangverzoeker wordt aan alle volgende voorwaarden voldaan:
a) | het gebouw bevindt zich in een plattelands- of afgelegen gebied zoals gedefinieerd door de lidstaten;
b) | er is in het gebied waarvoor het verzoek om toegang wordt ingediend, geen VHC-netwerk beschikbaar van hetzelfde type — vast of mobiel — dat de toegangverzoeker voornemens is uit te rollen, en er is geen plan om een dergelijk netwerk uit te rollen op basis van de via het centrale informatiepunt verzamelde informatie die beschikbaar is op de datum van het verzoek;
c) | er is in het gebied waarvoor het verzoek om toegang is ingediend, geen fysieke infrastructuur die eigendom is of onder zeggenschap staat van netwerkexploitanten of overheidsinstanties en in technisch opzicht geschikt is om er elementen van VHC-netwerken in onder te brengen.
De lidstaten kunnen een lijst vaststellen van categorieën commerciële gebouwen die om redenen van openbare veiligheid, defensie, veiligheid en gezondheid kunnen worden vrijgesteld van de verplichting om aan een dergelijk verzoek om toegang te voldoen. Die lijst en de toe te passen criteria om die categorieën te identificeren, worden via een centraal informatiepunt bekendgemaakt.
4. Bij het bepalen van billijke en redelijke voorwaarden, met inbegrip van prijzen, voor het verlenen van toegang, en teneinde buitensporige prijzen te vermijden, houden netwerkexploitanten en overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur zo nodig ten minste rekening met het volgende:
a) | bestaande contracten en commerciële voorwaarden die zijn overeengekomen tussen exploitanten die toegang wensen en netwerkexploitanten of overheidsinstanties die toegang verlenen tot fysieke infrastructuur;
b) | de noodzaak om ervoor te zorgen dat aanbieders van toegang een eerlijke kans hebben om de kosten die zij maken bij het verlenen van toegang tot hun fysieke infrastructuur terug te verdienen, rekening houdend met specifieke nationale omstandigheden, bedrijfsmodellen en eventuele tariefstructuren die zijn ingesteld om een eerlijke kans op het terugverdienen van de kosten te bieden; in het geval van elektronischecommunicatienetwerken dient ook rekening gehouden te worden met corrigerende maatregelen die door een nationale regelgevende instantie zijn opgelegd;
c) | eventuele bijkomende onderhouds- en aanpassingskosten die het gevolg zijn van het verlenen van toegang tot de desbetreffende fysieke infrastructuur;
d) | de gevolgen van de gevraagde toegang voor het bedrijfsplan van de aanbieder van toegang, met inbegrip van investeringen in de fysieke infrastructuur waartoe toegang is gevraagd;
e) | in het specifieke geval van toegang tot fysieke infrastructuur van exploitanten, relevante richtsnoeren op grond van lid 13, en met name: i) | de economische levensvatbaarheid van die investeringen op basis van hun risicoprofiel; ii) | de noodzaak van een billijk rendement van investeringen en van een tijdschema voor dat rendement; iii) | mogelijke effecten van de toegang op de concurrentie in de downstreammarkten en bijgevolg op de prijzen en het rendement van investeringen; iv) | de afschrijvingen van de netwerkvoorzieningen op het tijdstip van het verzoek om toegang; v) | elke business case die ten grondslag lag aan de investering op het moment dat die werd gedaan, met name investeringen in de fysieke infrastructuur die wordt gebruikt voor het aanbieden van connectiviteit, en vi) | alle eerder aan de toegangverzoeker geboden mogelijkheden om mee te investeren in de uitrol van de fysieke infrastructuur, met name op
[... 968 more characters]
```

### flemish-gipod-decree-2014 p-99f3481021252dffe47169d6 (cited by lk-012551bf-c5ec-4065-ac2d-aa1fde844012, lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
In dit decreet wordt verstaan onder:
1° agentschap: het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf, opgericht krachtens het decreet van 2 december 2022 houdende machtiging tot oprichting van het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf in de vorm van een naamloze vennootschap;
2° ...
2° /1 ...;
2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;
2° /2 ...;
2° /3 ...;
3° evenement: een geplande inname voor een gebeurtenis waarbij muziek, kunst, cultuur, sport, religie, wetenschap, een economische activiteit, of een combinatie daarvan centraal staat;
3° /0/1 evenementenzone: een zone die de plaats van de geplande inname aangeeft voor de organisatie van een evenement;
3° /1 ...;
4° Generiek Informatieplatform Openbaar Domein, hierna GIPOD te noemen: het elektronisch informatiesysteem voor de uitwisseling van informatie over innames en geplande hinder en voor de ontsluiting voor het grote publiek over innames, geplande hinder en omleidingen;
5° ...
5° /1 geschillencommissie: de geschillencommissie, vermeld in artikel 16/4;
5°/1/1 Gigabitinfrastructuurverordening: verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (Gigabitinfrastructuurverordening);
5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;
5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;
6° Grootschalig Referentie Bestand, hierna GRB te noemen: het databanksysteem, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand;
6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;
7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;
7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;
```

### flemish-gipod-decree-2014 p-6db8908ee5b05f887ebb5b51 (cited by lk-012551bf-c5ec-4065-ac2d-aa1fde844012, lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;
7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;
7° /2 ...;
8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;
8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;
8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;
8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;
8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;
8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;
9° synergie: de registratie van een samenwerking tussen initiatiefnemers om welbepaalde werken gecoördineerd uit te voeren;
10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;
11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;
12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;
13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;
```

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-012551bf-c5ec-4065-ac2d-aa1fde844012, lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-fa0ae0fafc468d2499bd6c48 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kan het agentschap beslissen om de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van het agentschap, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast. De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van het agentschap zou ondermijnen, Als het nodig is, met behoud van de toepassing van het achtste lid. kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-gipod-decree-2014 p-06f83c8ee913496b1538646d (cited by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
§ 1. Een administratieve geldboete van 100 tot 10.000 euro kan worden opgelegd aan iedere natuurlijke persoon of rechtspersoon die zes keer een inbreuk pleegt op de verplichtingen, vermeld in artikel 8 tot en met 13, als aan de volgende cumulatieve voorwaarden is voldaan:
1° de betrokken persoon heeft vijf inbreuken gepleegd op de verplichtingen, vermeld in artikel 8 tot en met 13, en heeft vervolgens een schriftelijke aanmaning ontvangen om die verplichtingen na te leven;
2° de betrokken persoon pleegt een zesde inbreuk binnen een termijn van één jaar na de eerste inbreuk;
3° de betrokken persoon heeft, al dan niet bijgestaan door een raadsman, de kans gekregen om gehoord te worden.
Bij het bepalen van het bedrag van de administratieve geldboete wordt rekening gehouden met de ernst van de inbreuk en, in voorkomend geval, met verzachtende omstandigheden.
```

### flemish-gipod-decree-2014 p-a2b0b16fbbbc1179e8356b10 (cited by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
§ 2. De Vlaamse Regering wijst aan wie de inbreuken kan vaststellen, de geldboete kan opleggen en de aanmaningen verricht. De vaststellingen gelden tot bewijs van het tegendeel.
De administratieve geldboete kan alleen worden opgelegd binnen een termijn van één jaar na de dag van de zesde inbreuk.
De betrokken natuurlijke persoon of rechtspersoon wordt van de beslissing tot het opleggen van de administratieve geldboete op de hoogte gebracht met een ter post aangetekende brief of met een brief tegen ontvangstbewijs. De kennisgeving van de beslissing vermeldt het bedrag, de wijze waarop en de termijn waarbinnen de boete moet worden betaald alsook de wijze waarop en de termijn waarbinnen beroep tegen de beslissing ingesteld kan worden.
De Vlaamse Regering bepaalt de nadere regels voor het opleggen en het betalen van de administratieve geldboete.
```

### flemish-gipod-decree-2014 p-29a04919abea69b89f1778e9 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
§ 3. De administratieve geldboete wordt geïnd en ingevorderd ten voordele van het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Digitaal Vlaanderen. De Vlaamse Regering wijst aan wie de geldboete kan innen en invorderen.
Als de betrokken natuurlijke persoon of rechtspersoon weigert de administratieve geldboete te betalen, wordt ze bij dwangbevel ingevorderd. De Vlaamse Regering wijst aan wie een dwangbevel kan uitvaardigen en uitvoerbaar kan verklaren. Een dwangbevel wordt betekend bij deurwaardersexploot met bevel tot betaling.
De bepalingen, vermeld in deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging, zijn van toepassing op het dwangbevel, vermeld in het tweede lid.
De vordering tot voldoening van de administratieve geldboete verjaart na verloop van vijf jaar, vanaf de datum waarop ze definitief is ontstaan. De verjaring wordt gestuit op de wijze en onder de voorwaarden, vermeld in artikel 2244 tot en met 2250 van het Burgerlijk Wetboek.
```

### flemish-gipod-government-decree-2016 p-ffbc8ce116323716dfd7c969 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
Ter uitvoering van artikel 8, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014 wordt de volgende limitatieve lijst van uitzonderingen op de verplichting tot registratie in het GIPOD vastgesteld met behoud van de toepassing van artikel 8, § 4, vijfde lid, van het voormelde decreet:
1° boringen in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;
2° peilfilters in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;
3° diepsonderingen in het kader van geotechnisch onderzoek ter voorbereiding van een project;
4° verkenningssleuven om de ligging van nutsleidingen exact te bepalen ter voorbereiding van een project;
5° sleuven voor de opmaak van een sloopopvolgingsplan;
6° herbestrating na een eerder uitgevoerd en geregistreerd grondwerk;
7° plaatsing van straatmeubilair.
De uitzonderingen, vermeld in het eerste lid, 4° en 5°, gelden alleen voor grondwerken als die geen hinder als vermeld in artikel 9/1, § 1, eerste lid, 1°, van het GIPOD-decreet van 4 april 2014, veroorzaken en er geen signalisatievergunning als vermeld in artikel 3, 8° /3, van het voormelde decreet, vereist is.
```

### flemish-gipod-government-decree-2016 p-9124e3d03ffe1aaa5b927841 (cited by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
De volgende grondwerken die een inname van de openbare weg tot gevolg hebben, worden ter uitvoering van artikel 8, § 2, van het GIPOD-decreet van 4 april 2014, voor de aanvang van de werkzaamheden binnen de volgende termijnen in het GIPOD ingegeven:
1° een grondwerk van categorie 1 dat geen aanleiding kan geven tot een verplaatsingswerk: uiterlijk twee maanden voor de start van de grondwerken;
2° een grondwerk van categorie 1 dat aanleiding kan geven tot een verplaatsingswerk: uiterlijk zes maanden voor de start van de grondwerken;
3° een grondwerk van categorie 2: uiterlijk vier weken voor de start van de grondwerken;
4° een grondwerk van categorie 3: uiterlijk de werkdag voor de start van de grondwerken.
In het eerste lid wordt verstaan onder:
1° grondwerk van categorie 1: het grondwerk van categorie 1, vermeld in artikel 11, § 1, van het voormelde decreet;
2° grondwerk van categorie 2: een grondwerk dat geen grondwerk van categorie 1 is en dat voldoet aan een van de volgende voorwaarden:
a) een oppervlak, al dan niet een sleuf, dat groter is dan 3 m2, wordt opengebroken;
b) meer dan tien lopende meter wordt opengebroken;
c) een boring van meer dan tien lopende meter wordt uitgevoerd;
3° grondwerk van categorie 3: een grondwerk dat geen grondwerk van categorie 1 of 2 is en dat voldoet aan een van de volgende voorwaarden:
a) een oppervlak, al dan niet een sleuf, dat kleiner is dan of dat gelijk is aan 3 m2, wordt opengebroken;
b) tien lopende meter of minder dan tien lopende meter wordt opengebroken;
c) een boring van tien lopende meter of minder dan tien lopende meter wordt uitgevoerd.
De termijn, vermeld in het eerste lid, 3°, is niet van toepassing als de werken betrekking hebben op individuele klantaansluitingen van nutsvoorzieningen die sneller moeten starten.
De termijnen, vermeld in het eerste lid, 1° tot en met 4°, doen geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-f45ac8d16b95d36e5603d47f (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
§ 1. De volgende minimale informatie over de aanvraag of melding van grondwerken wordt in het GIPOD geregistreerd ter uitvoering van artikel 8, § 4, zesde lid, 1°, van het GIPOD-decreet van 4 april 2014:
1° de identificatie van de initiatiefnemer of van een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen;
2° de koppeling met het grondwerk dat het onderwerp is van de aanvraag of melding, met inbegrip van de bijlagen die vereist zijn in de toepasselijke sectorreglementering;
3° de koppeling met de synergie die of het project dat het onderwerp is van de aanvraag als het een gebundelde aanvraag betreft.
Over het antwoord op de aanvraag, vermeld in het eerste lid, wordt de volgende minimale informatie in het GIPOD geregistreerd ter uitvoering van artikel 8, § 4, zesde lid, 2°, van het voormelde decreet:
1° de behandelingsstatus van de aanvraag;
2° de periode waarvoor de vergunning is verleend;
3° de domeinbeheerder die de toelating aflevert;
4° de link naar de vergunning of de vergunning zelf.
```

### flemish-gipod-government-decree-2016 p-911b23bc18cecff24535c2fb (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
§ 3. De gegevens, vermeld in § 1 en § 2, worden binnen twee werkdagen naar het GIPOD doorgestuurd, ter uitvoering van artikel 8, § 5, tweede lid, 3°, van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-cb7df2ba234f5c50c9c3969c (cited by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
Elk werk dat voldoet aan de voorwaarden, vermeld in artikel 9, § 1, eerste lid, van het GIPOD-decreet van 4 april 2014, wordt uiterlijk vier weken voor de geplande start in het GIPOD ingegeven ter uitvoering van artikel 9, § 1, tweede lid, van het voormelde decreet.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
De termijn, vermeld in het eerste lid, doet geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
```

### flemish-gipod-government-decree-2016 p-7508b6b71c7fb2c750d6f1c8 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
§ 1. De volgende minimale informatie over de aanvraag van een signalisatievergunning voor werken wordt ter uitvoering van artikel 9, § 3, vierde lid, 1° en 2°, van het GIPOD-decreet van 4 april 2014 in het GIPOD geregistreerd:
1° de identificatie van de initiatiefnemer of van een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen;
2° het signalisatieplan of de werfsignalisatieschema's die als bijlage bij de aanvraag zijn gevoegd;
3° de werfzone die zo nauwkeurig mogelijk wordt ingetekend op basis van het Grootschalig Referentiebestand, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand (GRB);
4° de koppeling met het werk dat het onderwerp is van de aanvraag;
5° de periode van de werfzone.
Over het antwoord op de aanvraag, vermeld in het eerste lid, wordt de volgende minimale informatie in het GIPOD geregistreerd ter uitvoering van artikel 9, § 3, vierde lid, 1° en 2°, van het GIPOD-decreet van 4 april 2014:
1° de behandelingsstatus van de aanvraag;
2° de periode waarvoor de vergunning is verleend;
3° de gemeente die de vergunning aflevert;
4° de hinder en de periode van de hinder die het gevolg is van het signalisatieplan of werfsignalisatieschema, en van de werfzone;
5° de link naar de vergunning of de vergunning zelf.
```

### flemish-gipod-government-decree-2016 p-0b319cc7cf0416d53eb20f55 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
§ 3. De gegevens worden binnen twee werkdagen naar het GIPOD doorgestuurd ter uitvoering van artikel 9, § 3, vierde lid, 3°, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-government-decree-2016 p-f4485e513dc3cafe28391e6d (cited by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
Elk evenement dat voldoet aan de voorwaarden, vermeld in artikel 9/1, § 1, eerste lid, van het GIPOD-decreet van 4 april 2014, wordt uiterlijk vier weken voor de geplande start in het GIPOD ingegeven ter uitvoering van artikel 9/1, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
De termijn, vermeld in het eerste lid, doet geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
```

### flemish-gipod-government-decree-2016 p-45121a5109f35855d9d13502 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb)

```text
Elk dringend grondwerk wordt uiterlijk de eerste werkdag na de start van het dringend grondwerk in het GIPOD ingegeven ter uitvoering van artikel 9/2, § 2, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-government-decree-2016 p-ce8f9b9236a6225b330dcae6 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb, lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d, lk-cacec1a9-7155-4eca-8c4c-ccf579947d90)

```text
DE VLAAMSE REGERING,
Gelet op de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20, gewijzigd bij de bijzondere wet van 16 juli 1993;
Gelet op het decreet van 22 februari 1995 tot regeling van de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren, artikel 2, eerste lid, gewijzigd bij het decreet van 16 juni 2006, en tweede lid;
Gelet op het decreet van 22 februari 1995 tot regeling van de invordering van niet-fiscale schuldvorderingen voor de Vlaamse Gemeenschap en de instellingen die eronder ressorteren, artikel 2, eerste lid, gewijzigd bij het decreet van 16 juni 2006, en tweede lid;
Gelet op het GIPOD-decreet van 4 april 2014, artikel 8, § 1 en § 2, artikel 9, § 1, artikel 11, § 3, artikel 12, artikel 16, § 1, § 2 en § 3, en artikel 17;
Gelet op het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren;
Gelet op het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor de Vlaamse Gemeenschap en de instellingen die eronder ressorteren;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 11 oktober 2016;
Gelet op advies 60.331/3, gegeven op 25 november 2016, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Binnenlands Bestuur, Inburgering, Wonen, Gelijke Kansen en Armoedebestrijding;
Na beraadslaging,
Besluit :
```

### flemish-gipod-government-decree-2016 p-f7ea911ef6c876803c389bd2 (cited by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb, lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d, lk-cacec1a9-7155-4eca-8c4c-ccf579947d90)

```text
Ter uitvoering van artikel 16 van het GIPOD-decreet van 4 april 2014, wijst de leidend ambtenaar van het agentschap de personeelsleden aan die bevoegd zijn om inbreuken op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, vast te stellen en aanmaningen te verzenden.
Als het bevoegde personeelslid van het agentschap, vermeld in het eerste lid, een inbreuk vaststelt op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, stelt het de betrokkene met een aangetekende brief in gebreke door vermelding van de feiten en de inbreuken, en maant het hem aan om, voor zover dat nog mogelijk is, binnen een door het agentschap te bepalen termijn die loopt vanaf de datum van de afgifte op de post van de aangetekende brief, zijn verplichtingen alsnog na te komen.
De leidend ambtenaar van het agentschap wijst personeelsleden aan die bevoegd zijn om overeenkomstig artikel 16 van het GIPOD-decreet van 4 april 2014 een administratieve geldboete op te leggen. Om het bedrag van de administratieve geldboete te bepalen wordt rekening gehouden met:
1° de ernst van de hinder voor de weggebruikers;
2° de grootte van de zone die is ingenomen;
3° de periode van de inname van de openbare weg.
De administratieve geldboete moet worden betaald binnen dertig dagen nadat de beslissing definitief is geworden. Als de betrokkene niet in beroep gaat, is dat binnen de termijn van dertig dagen vanaf de datum van de afgifte op de post van de aangetekende brief of vanaf de datum van de brief tegen ontvangstbewijs, vermeld in artikel 16, § 2, derde lid. In geval van een bevestigende beslissing door de beroepsinstantie moet de betrokkene de administratieve geldboete betalen binnen dertig dagen na ontvangst van de beslissing van de beroepsinstantie.
De ambtenaren van het agentschap Vlaamse Belastingdienst, opgericht bij het besluit van de Vlaamse Regering van 11 juni 2004 tot oprichting van het agentschap Vlaamse Belastingdienst, worden ermee belast het dwangbevel, vermeld in artikel 16, § 3, tweede lid, van het GIPOD-decreet van 4 april 2014, uit te vaardigen en de administratieve geldboete in te vorderen.
```

### flemish-gipod-government-decree-2016 p-5ba41ae5ca58bcb867915458 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb, lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d, lk-cacec1a9-7155-4eca-8c4c-ccf579947d90)

```text
Aan artikel 1 van het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren, gewijzigd bij de besluiten van de Vlaamse Regering van 17 juli 2000, 4 juli 2003, 11 juni 2004, 14 januari 2005, 30 juni 2006, 15 mei 2009, 11 mei 2012 en 5 oktober 2012, wordt een derde lid toegevoegd, dat luidt als volgt:
"De onbetwiste en opeisbare niet-fiscale schuldvorderingen en de administratieve geldboeten als gevolg van de taken van het agentschap Informatie Vlaanderen en het Eigen Vermogen Informatie Vlaanderen worden ingevorderd door ambtenaren van de Vlaamse Belastingdienst.".
```

### flemish-gipod-government-decree-2016 p-220effd103562ed007ae41cc (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb, lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d, lk-cacec1a9-7155-4eca-8c4c-ccf579947d90)

```text
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, artikel 9 en artikel 12 van het GIPOD-decreet van 4 april 2014 treden in werking op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-9ecd975e8673189c934d48e0 (cited by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb, lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d, lk-cacec1a9-7155-4eca-8c4c-ccf579947d90)

```text
Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-7d887c9cd3ff24e849571945 (context by lk-d2b4122e-4a56-47cb-88d0-902e90da5bdb, lk-c95251d9-51de-4cd8-a05d-6e5a6bda3e4d, lk-cacec1a9-7155-4eca-8c4c-ccf579947d90)

```text
In dit artikel wordt verstaan onder Eigen Vermogen Digitaal Vlaanderen: het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Vlaanderen.
De leidend ambtenaar van het agentschap is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de vestiging en de uitvoerbaarverklaring van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het GIPOD-decreet van 4 april 2014, en ook met de controle op de naleving van de verplichtingen voor de bijdragen.
Als de bijdrage, de verhoging, de interesten en het toebehoren niet binnen zestig dagen vanaf de datum van ontvangst zijn betaald, kan de leidend ambtenaar van het agentschap het dwangbevel dat de financieel verantwoordelijke heeft uitgevaardigd, viseren en uitvoerbaar verklaren.
De financieel verantwoordelijke is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de inning en de invordering van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het voormelde decreet, en met de uitvaardiging van dwangbevelen, vermeld in artikel 6, § 3, achtste lid, van het voormelde decreet. De financieel verantwoordelijke kan de procedure in kortgeding inleiden als vermeld in artikel 6, § 3, elfde lid, van het voormelde decreet.
```

### flemish-gipod-decree-2014 p-0c1b6cdf958fe2ecf13fcf13 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 2. Bij een evenement wordt in het GIPOD minstens een duidelijke beschrijving ingegeven van het evenement en van de evenementenzone, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-1f5ea6647be7806e4b7bd2a9 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
De gemeente, of een natuurlijk persoon of rechtspersoon die de gemeente heeft aangewezen, geeft de hinder die de inname veroorzaakt in het GIPOD in als een geplande inname leidt tot minstens een van de volgende situaties:
1° er wordt een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers;
2° er wordt een deel van een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of het gebruik van tijdelijke verkeerslichten;
3° eenrichtingsverkeer wordt opgeheven of ingesteld;
4° een straat wordt afgesloten;
5° er wordt een omleiding ingesteld.
Bij hinder wordt minstens een duidelijke beschrijving ingegeven van de hinder en van de hinderzone waarin de hinder zich bevindt en ook van de gevolgen van de hinder, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
In het tweede lid wordt verstaan onder hinderzone: de plaats op de openbare weg waar de gevolgen van een inname zich voordoen.
De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3.
```

### flemish-gipod-decree-2014 p-0d424b20f8ea420e5675c2cf (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Om samenwerkingsaanvragen van andere initiatiefnemers te kunnen ontvangen en beantwoorden, geeft elke initiatiefnemer in het GIPOD een samenwerkingszone in die minstens zijn bestaande werkingsgebied dekt. Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt.
De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag.
```

### flemish-gipod-decree-2014 p-4ff74b44b45e4c0915ce7a94 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Dit decreet wordt aangehaald als: GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-76e0ae58501d3e2733aef2a9 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 4. In deze paragraaf wordt verstaan onder jaarvergunning grondwerken: een vergunning op jaarbasis van de bevoegde overheid om bepaalde grondwerken uit te voeren.
Als de initiatiefnemer over een toelating of over een jaarvergunning grondwerken moet beschikken, of die grondwerken moet melden aan de domeinbeheerder, richt de initiatiefnemer of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, alle meldingen en de volgende aanvragen met de nodige documenten aan de domeinbeheerder via het GIPOD:
1° alle aanvragen tot toelating;
2° alle aanvragen voor een jaarvergunning grondwerken.
Als de gemeente bij een aanvraag of melding als vermeld in het tweede lid geen domeinbeheerder is, wordt de gemeente altijd op de hoogte gebracht van de voormelde aanvragen of meldingen via het GIPOD.
De domeinbeheerder verstuurt elk antwoord in het kader van de aanvraag, vermeld in het tweede lid, via het GIPOD.
De verplichtingen, vermeld in dit decreet, doen geen afbreuk aan de bepalingen uit toepasselijke sectorreglementering.
De Vlaamse Regering bepaalt:
1° welke minimale informatie over de aanvraag, melding of jaarvergunning grondwerken moet worden geregistreerd;
2° welke minimale informatie over het antwoord in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-8d5658dbca37d468bb57da7a (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Artikel 1. In artikel 1, 1°, van het besluit van de Vlaamse Regering van 9 december 2016 houdende de uitvoering van het decreet van 4 april 2014 houdende de uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest en van het decreet van 10 november 2017 inzake maatregelen ter verlaging van de kosten voor de aanleg van elektronische communicatienetwerken met hoge snelheid en tot wijziging van diverse decreten, ingevoegd bij het besluit van de Vlaamse Regering van 9 september 2022, wordt de zinsnede "artikel 3, 1°, van het GIPOD-decreet van 4 april 2014" vervangen door de zinsnede "artikel 1, 2°, van het besluit van de Vlaamse Regering van 18 maart 2016 houdende de oprichting van het intern verzelfstandigd agentschap Digitaal Vlaanderen en de vaststelling van de werking, het beheer en de boekhouding van het Eigen Vermogen Digitaal Vlaanderen".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b81d32dcfc1e1ced4e7cf3f8 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 2. In het besluit van de Vlaamse Regering van 8 september 2017 tot diversificatie van het bedrag van de retributie voor een planaanvraag en het bepalen van een bijkomende retributie voor een andere functionaliteit van het KLIP als vermeld in artikel 5 van het KLIP-decreet van 14 maart 2008 wordt een artikel 3/1 ingevoegd, dat luidt als volgt:
"Art. 3/1. De bedragen, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;
3° retributie: de respectieve bedragen, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd.".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b14677bf6c033592689fcdd9 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-5e1295051e5331fdf89b09b5 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 4. De Vlaamse minister, bevoegd voor de digitalisering, is belast met de uitvoering van dit besluit.
```

### flemish-klip-decree-2008 p-360d849d67e2c853a928d4f2 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
In het kader van het KLIP zullen er persoonsgegevens verwerkt worden. Het agentschap wordt hierbij aangewezen als de verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming).
In het kader van het KLIP worden persoonsgegevens verwerkt om het doel van het KLIP, vermeld in artikel 3, te realiseren en om de taken uit te voeren die door dit decreet aan het agentschap worden toegewezen.
```

### flemish-klip-decree-2008 p-a6bff9ea39f2525e70793d32 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
§ 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap.
De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren, een regeling vaststellen voor de gevallen waarin de retributie niet of te laat betaald wordt, en de nadere regels en praktische voorwaarden voor de inning van de retributie vaststellen.
```

### flemish-klip-decree-2008 p-b28d94bda027d27dcda66b7c (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
§ 2. De Vlaamse Regering kan nadere regels vaststellen voor het bepalen en aanrekenen van kosten voor andere functionaliteiten van het KLIP.
```

### klip-fee-decree-2017 p-ebd31c70529b645641435535 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De retributie, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008, bedraagt 5 euro als de planaanvraagzone niet groter is dan 200 m².
```

### klip-fee-decree-2017 p-ce4a3105d9fc7ac8b04ed4a3 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is.
```

### klip-fee-decree-2017 p-bc299b641db6edae23fe7011 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, kan de bedragen, vermeld in artikel 1 en 2, aanpassen met als doel de inkomsten en uitgaven van het KLIP in evenwicht te houden. Voor het bedrag, vermeld in artikel 1, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 8 euro als de planaanvraagzone niet groter is dan 200 m². Voor het bedrag, vermeld in artikel 2, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 30 euro.
```

### klip-fee-decree-2017 p-cdd2f38406cc4d384dc499ba (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### klip-fee-decree-2017 p-7ba42d4895f00703105b50d7 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;
3° retributie: de respectieve bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-971a6d55b1076d174c45ac60 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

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
Dossiernummer : 2026013001
Naar boven
Naar boven
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-fc37b7b2fbb6a624608a8adb (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Titel
2026000794
30 JANUARI 2026. - Besluit van de Vlaamse Regering tot wijziging van twee besluiten van de Vlaamse Regering tot uitvoering van het GIPOD en van het KLIP
Bron: Vlaamse Overheid
Publicatie: 5 februari 2026
Nummer: 2026000794
bladzijde: 5456
Dossiernummer: 2026-01-30/01
Inwerkingtreding : 15 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
2017010315 2017013440
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-ecfe14413a6262a88d89394c (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Inhoudstafel
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (cited by lk-0658a512-647b-4368-87f5-accc26d837b7)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (cited by lk-0658a512-647b-4368-87f5-accc26d837b7)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-00f9810c74fc1742a3ef2d40 (context by lk-0658a512-647b-4368-87f5-accc26d837b7)

```text
§3. De begunstigde van de projectsubsidie bezorgt voorafgaand aan de toekenning schriftelijk aan het agentschap een inhoudelijke beschrijving van het project, de omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project, een plan van aanpak en een financieel plan.
```

### flemish-heritage-government-decree-2014 p-be734c063d02f2506550a9ae (context by lk-0658a512-647b-4368-87f5-accc26d837b7)

```text
...
```

### flemish-heritage-government-decree-2014 p-1ab3c055b908df02664e0955 (cited by lk-0658a512-647b-4368-87f5-accc26d837b7)

```text
§4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (context by lk-0658a512-647b-4368-87f5-accc26d837b7)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-0658a512-647b-4368-87f5-accc26d837b7, lk-0b160003-a110-4e16-8016-00000000d5ad, lk-0b160003-a110-4e16-8016-00000000dacb, lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-0658a512-647b-4368-87f5-accc26d837b7, lk-0b160003-a110-4e16-8016-00000000d5ad, lk-0b160003-a110-4e16-8016-00000000dacb, lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-0658a512-647b-4368-87f5-accc26d837b7, lk-0b160003-a110-4e16-8016-00000000d5ad, lk-0b160003-a110-4e16-8016-00000000dacb, lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
```

### flemish-heritage-government-decree-2014 p-100a217b849bf0c86c184a95 (context by lk-0676a592-0c03-4591-ad6d-10b59a66547b)

```text
Een erkende onroerenderfgoedgemeente kan een gemotiveerde aanvraag indienen om de samenwerkingsovereenkomst vervroegd te beëindigen. De aanvraag wordt schriftelijk ingediend bij het agentschap.
De minister neemt een beslissing over de aanvraag binnen een termijn van zestig dagen, die ingaat op de dag nadat de aanvraag is ingediend. Als de samenwerkingsovereenkomst vervroegd beëindigd wordt, loopt ze af op 31 december van het lopende jaar.
```

### flemish-heritage-government-decree-2014 p-dc23f07574d91d4100cc3a14 (cited by lk-0676a592-0c03-4591-ad6d-10b59a66547b)

```text
Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024.
Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027.
```

### flemish-heritage-government-decree-2014 p-23f7b6b1cba91cf89d82053b (context by lk-0676a592-0c03-4591-ad6d-10b59a66547b)

```text
Er worden geen premies toegekend voor:
1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;
2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;
3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf.
In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:
1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;
2° onderwijsgebouwen;
3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;
4° onroerende goederen, in erfpacht gegeven aan Herita vzw;
5° onroerende goederen, in erfpacht gegeven aan gemeenten;
6° onroerende goederen in het domein Bokrijk;
7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen.
```

### flemish-heritage-government-decree-2014 p-7e02fb5b4a1c6816165d255c (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Het ensemble is licht verstoord en het interieur is licht verstoord. OF
Het ensemble is volledig bewaard, maar het interieur van de meeste onderdelen van de site is verdwenen. OF
Het interieur van de meeste onderdelen van de site is bewaard, maar het ensemble is verdwenen.
4 Het ensemble is heel licht verstoord. De ingrepen in het interieur brengen het ensemble niet in het gedrang.
Het ensemble van de site is volledig bewaard met een deels verstoord interieur. OF
Het interieur van de meeste onderdelen van de site is bewaard, maar het ensemble is beperkt verstoord.
5 Het ensemble is volledig bewaard Het volledige interieur is bewaard.
Alle onderdelen van de site zijn bewaard én het interieur van de meeste gebouwen is behouden.
5° contextwaarde
Contextwaarde geeft aan in welke mate er tussen het onroerend goed en zijn directe of ruimere omgeving een sterke relatie is op landschappelijk, stedenbouwkundig of esthetisch vlak. Er wordt daarvoor gekeken naar de huidige context van het beschermde goed.
1 Ruimere omgeving heeft geen contextwaarde: de historische context is volledig verstoord.
2 De ruimere omgeving is deels aangetast.
3 De ruimere omgeving is niet aangetast, maar is ook niet uitgesproken waardeversterkend.
4 De ruimere omgeving ondersteunt de erfgoedwaarden van het beschermde goed.
5 De ruimere omgeving is waardeversterkend, heeft zelf erfgoedwaarden en is dus beschermd of beschermingswaardig.
```

### flemish-heritage-government-decree-2014 p-f711f36dd8a991feffb13f01 (cited by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen.
De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie.
```

### flemish-heritage-government-decree-2014 p-6494cb0507b74b5a1c9b1320 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (cited by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-5e6a61260ee2c3beed4d76ce (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
De minister stelt de modellen van het herkenningsteken voor beschermde archeologische sites, beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde stads- en dorpsgezichten vast.
De minister bepaalt de modaliteiten voor het verplicht aanbrengen van het herkenningsteken.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-0b160003-a110-4e16-8016-00000000d5ad, lk-0b160003-a110-4e16-8016-00000000dacb, lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-0b160003-a110-4e16-8016-00000000d5ad, lk-0b160003-a110-4e16-8016-00000000dacb, lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-259e6fad83d32a0dd0b69d22 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Artikel 1. In hoofdstuk 10 van het Onroerenderfgoedbesluit van 16 mei 2014, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 september 2022, wordt het opschrift van afdeling 3 vervangen door wat volgt:
"Afdeling 3. Projectsubsidies via een oproep".
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-996f5890128302222f49aea6 (cited by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 2. In artikel 10.3.1 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen het woord "projectsubsidie" en het woord "toekennen" de woorden "na een oproep" ingevoegd;
2° in het tweede lid worden de woorden "en deelstaten" vervangen door de zinsnede ", deelstaten en de Vlaamse Overheid".
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-418cf816393d93ea2e779dd6 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 3. Artikel 10.3.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 20 april 2018, wordt vervangen door wat volgt:
"Art. 10.3.2. De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.".
```

### flemish-heritage-government-decree-2014 p-b372020f58867e622e9a5aab (context by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
§2. In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in de projectoproep, die ingaat op de dag na de afloop van het project een inhoudelijk eindrapport aan het agentschap, dat minstens de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten zijn gemaakt;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
```

### flemish-heritage-government-decree-2014 p-f16daf121e88784c9277c1ae (cited by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd.
In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden.
```

### flemish-heritage-government-decree-2014 p-4316a6e3300c809ae3e128b7 (context by lk-0b160003-a110-4e16-8016-00000000dacb)

```text
§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2.
```

### flemish-heritage-government-decree-2014 p-13496f4057487c85ddaaaa27 (context by lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
De minister kan de projectvoorstellen die voldoen aan de deelnemingsvoorwaarden die zijn opgenomen in de projectoproep, voor advies voorleggen aan het agentschap of aan een jury.
De minister bepaalt in de projectoproep de nadere regels over de selectieprocedure en in voorkomend geval de samenstelling van en de nadere regels voor de werking en de organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-07165031a254463291158cde (cited by lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
De minister beslist uiterlijk op de datum vermeld in de projectoproep welke projecten geselecteerd zijn. Het agentschap brengt de indieners van de projectvoorstellen schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing van de minister.
Aan de geselecteerde projecten kent de minister een projectsubsidie toe.
De beslissing tot toekenning van een projectsubsidie bevat al de volgende elementen:
1° het maximale subsidiebedrag voor het project;
2° de uitvoeringstermijn en de uiterste startdatum van het project;
3° de termijn vermeld in de projectoproep waarin het inhoudelijke en financiële eindrapport vermeld in artikel 10.3.13 moet worden ingediend;
4° de eventuele specifieke voorwaarden voor de uitvoering van het project;
5° de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-8ea9f458f1f09c736dcf97b5 (context by lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
Voor de projectsubsidies vermeld in artikel 10.3.2 van dit besluit gelden de volgende regels over voorafgaande controle als vermeld in artikel 71, §3, van het Besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019:
1° voor de beslissing tot lancering van een projectoproep vermeld in artikel 10.3.6 is het voorafgaande advies van Inspectie van Financiën vereist;
2° voor de projectsubsidie vermeld in artikel 10.3.10, tweede lid, is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van de Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger dan 500.000 euro is.
```

### flemish-heritage-government-decree-2014 p-fdc6de8f31d40275c970a804 (context by lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
...
```

### flemish-heritage-government-decree-2014 p-36d769862251ffbb050f7b50 (cited by lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap.
In de projectoproep bepaalt de minister al de volgende elementen:
1° het thema, de doelstellingen en de doelgroep van de oproep;
2° het subsidiepercentage;
3° het maximumbedrag van de subsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van de projecten;
6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;
7° de deelnemingsvoorwaarden;
8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;
9° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijn voor het aanvraagdossier;
b) de dossiersamenstelling van de subsidieaanvraag;
c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;
d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;
e) de wijze van openbaarmaking van de geselecteerde projecten;
10° de eventuele nadere regels over:
a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;
b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-44b62fc537ca20622ba62e10 (context by lk-0f770868-0043-49c3-82a0-b54c16805caa)

```text
Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap.
Het aanvraagdossier bevat al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een inhoudelijke beschrijving van het project, die al de volgende gegevens bevat:
a) een omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project;
b) een omschrijving van een of meer doelgroepen;
c) een uitwerking van de doelstellingen en de visie van het project in functie van de beoogde meerwaarde voor de doelgroep(en);
3° een motivatie waaruit blijkt dat het project voldoet aan de deelnemingsvoorwaarden, het thema en de doelstellingen vermeld in de projectoproep;
4° een plan van aanpak, dat al de volgende gegevens bevat:
a) de totale uitvoeringstermijn van het project;
b) een stappenplan met timing en opgave van de verschillende fasen, de beoogde tussentijdse resultaten en de mijlpalen van het project;
c) de uitvoerders van het project en de personen of organisaties die erbij betrokken zijn of zullen worden in functie van hun bijdrage in de verschillende fasen;
5° een financieel plan, dat al de volgende gegevens bevat:
a) de hoofdlijnen van de begroting voor het project;
b) een raming van de benodigde personeels- en werkingsmiddelen;
c) de financieringswijze van alle kosten die inherent zijn aan het project;
d) de opgave van subsidies die al zijn verkregen, of die nog te verwachten of nog aan te vragen zijn, en die de aanvrager op grond van andere wetgeving of reglementering dan dit besluit heeft verkregen of kan verkrijgen, en welke andere actoren het project mee bekostigen.
Het agentschap gaat na of het aanvraagdossier alle elementen, vermeld in het tweede lid, bevat en of de aanvraag voldoet aan de deelnemingsvoorwaarden vermeld in de projectoproep. Als het agentschap vaststelt dat de aanvraag niet alle elementen vermeld in het tweede lid bevat, kan het agentschap de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. In de projectoproep vermeld in artikel 10.3.2, kan de termijn bepaald worden waarin het agentschap om ontbrekende gegevens of documenten kan verzoeken.
Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard . Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

