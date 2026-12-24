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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 }
]
```

## lk-b6c4c059-f1b8-479f-add6-077d05fbe67c

- inputSha256: `ce582f0f4391cd6fef1c4efaf12a2dfbd568b023846ce70e1e5cd816d2809803`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-2dd4a0f524dc17038098acf3 (context), programme-act-2023-12-22/p-32d6b265e3d95330cc2b1051 (cited), programme-act-2023-12-22/p-734088c120ae4ecd31272cce (context), programme-act-2023-12-22/p-b1c8c255224d22acf1a5c3cc (context), programme-act-2023-12-22/p-c0ba53a7668c085e2d24e8d8 (cited), programme-act-2023-12-22/p-aa1db1748652a53cb78cae56 (context), chamber-doc-56-1526-001-flexi-job-bill/p-2077d3578aebf4e77d9fdc0e (context), chamber-doc-56-1526-001-flexi-job-bill/p-edf6d67536fbd06108fb0f27 (cited), chamber-doc-56-1526-001-flexi-job-bill/p-05d861baf800c4be6ab41884 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6c4c059-f1b8-479f-add6-077d05fbe67c","kind":"financial","title":"Flexi-job income tax exemption requires that the pay is actually subject to the special employer contribution of 28 per cent (25 per cent before), for pay granted from 1 January 2024 (CIT 92, art. 38, § 1, first paragraph, 29°)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-32d6b265e3d95330cc2b1051","quote":"2° in paragraaf 1, eerste lid, 29°, worden de woorden \"25 pct.\" vervangen door de woorden \"28 pct.\";"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-c0ba53a7668c085e2d24e8d8","quote":"Artikel 7, 1° en 2°, is van toepassing op de bezoldigingen die worden toegekend vanaf 1 januari 2024."},{"id":"e3","sourceId":"chamber-doc-56-1526-001-flexi-job-bill","passageId":"p-edf6d67536fbd06108fb0f27","quote":"daadwerkelijk zijn onderworpen aan de bijzondere onderworpen aan de bijzondere bijdrage van 28 pct."},{"id":"e4","sourceId":"chamber-doc-56-1526-001-flexi-job-bill","passageId":"p-edf6d67536fbd06108fb0f27","quote":"bijdrage van 28 pct. bepaald in artikel 38, § 3sexdecies,"}],"actor":{"text":"Workers paid under a flexi-job employment contract within the Act of 16 November 2015 (and their employers' payroll).","evidenceIds":["e1","e3"]},"action":{"text":"Their pay is exempt from income tax only if it is actually subject to the special contribution of 28 per cent of art. 38, § 3sexdecies, of the Act of 29 June 1981.","evidenceIds":["e1","e3","e4"]},"timing":[{"text":"Applies to pay granted from 1 January 2024.","evidenceIds":["e2"]}],"quantities":[{"text":"28 per cent (replaces 25 per cent).","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-f492871d-6a9e-4376-95d2-131ee1a3cf58, which joined rules with different periods. This record holds the percentage of 28 per cent in the exemption condition. The original keeps its text and history.","The original record quoted the committee text of the bill (DOC 55 3697/016, preparatory); this record quotes the adopted Programme Act of 22 December 2023, whose wording matches. The consolidated text of art. 38 CIT 92 is not archived.","Art. 7, 2°, of the Programme Act replaces only the percentage. That it is the percentage of the special contribution on which the exemption depends is read from the coordinated text of art. 38 annexed to Chamber document 56 1526/001 (preparatory, not law), which shows the same 28 per cent before and after the Act of 28 June 2026. The contribution itself (Act of 29 June 1981) is not stated here.","The Act of 15 July 2026 reforming personal income tax (art. 43, p-56813297ed71dcdcf1b433aa) contains no change of the 28 per cent that was found.","The caps for non-pensioners are held by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6 and lk-1432d764-b871-4951-bc0c-cfbbad39655a.","Flie does not compute income tax. Which sectors, PC 124 included, may use flexi-jobs is held by lk-da1ed738-1dc5-438b-9676-17b76ec29844.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f492871d-6a9e-4376-95d2-131ee1a3cf58","evidenceIds":["e1"],"note":"This record holds the percentage of 28 per cent in the exemption condition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e2"],"note":"Art. 11 of the Programme Act of 22 December 2023: applies to pay granted from 1 January 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-61c3cedb-5334-49ef-b6d4-6223e6204843

- inputSha256: `ac81ab8374e8ebea13d1c383bdaad5b1fe2d57a86816bef4478dc47decf667f4`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-734088c120ae4ecd31272cce (context), programme-act-2023-12-22/p-ebda1d4317709782a200a747 (cited), programme-act-2023-12-22/p-b1c8c255224d22acf1a5c3cc (context), programme-act-2023-12-22/p-c0ba53a7668c085e2d24e8d8 (cited), programme-act-2023-12-22/p-aa1db1748652a53cb78cae56 (context), circular-2026-c-40-overtime-road-rail-works/p-596e6752503f43ff94af052a (context), circular-2026-c-40-overtime-road-rail-works/p-0aed704a21af0181cc9f28b5 (cited), circular-2026-c-40-overtime-road-rail-works/p-649b141c8c5c9cf338028392 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61c3cedb-5334-49ef-b6d4-6223e6204843","kind":"exception","title":"Flexi-job pay above the maximum exempt amount is excluded from the separate taxation of art. 171, from assessment year 2025 (CIT 92, art. 171/1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-ebda1d4317709782a200a747","quote":"\"Art. 171/1. Artikel 171 is niet van toepassing op de bezoldigingen die worden betaald of toegekend in uitvoering van de flexi-jobarbeidsovereenkomst als bedoeld in artikel 3, 4°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken maar die niet worden vrijgesteld bij toepassing van artikel 38, § 1, eerste lid, 29°, omwille van het overschrijden van het in diezelfde bepaling vermelde maximumbedrag.\""},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-c0ba53a7668c085e2d24e8d8","quote":"De artikelen 7, 3°, 8, 9 en 10 zijn van toepassing vanaf aanslagjaar 2025."},{"id":"e3","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-0aed704a21af0181cc9f28b5","quote":"Voor het inkomstenjaar 2024, aanslagjaar 2025"}],"actor":{"text":"Workers paid under a flexi-job employment contract within the meaning of art. 3, 4°, of the Act of 16 November 2015 (and their employers' payroll).","evidenceIds":["e1"]},"action":{"text":"Art. 171 (separate taxation) does not apply to flexi-job pay that is not exempt because it exceeds the maximum amount of art. 38, § 1, first paragraph, 29°.","evidenceIds":["e1"]},"conditions":[{"text":"Only pay that is not exempt because the maximum amount is exceeded.","evidenceIds":["e1"]}],"timing":[{"text":"From assessment year 2025 (income year 2024).","evidenceIds":["e2","e3"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-f492871d-6a9e-4376-95d2-131ee1a3cf58, which joined rules with different periods. This record holds the exclusion of the excess from art. 171. The original keeps its text and history.","The original record quoted the committee text of the bill (DOC 55 3697/016, preparatory); this record quotes the adopted Programme Act of 22 December 2023, whose wording matches. The consolidated text of art. 38 CIT 92 is not archived.","The maximum amount is held by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6 (income year 2024) and lk-1432d764-b871-4951-bc0c-cfbbad39655a (from income year 2025). The text of art. 171 is not archived.","Flie does not compute income tax. Which sectors, PC 124 included, may use flexi-jobs is held by lk-da1ed738-1dc5-438b-9676-17b76ec29844.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f492871d-6a9e-4376-95d2-131ee1a3cf58","evidenceIds":["e1"],"note":"This record holds the exclusion of the excess from art. 171."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e2","e3"],"note":"Applies from assessment year 2025, that is income year 2024 (the correspondence is quoted from a circular of the FPS Finance)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8

- inputSha256: `b311fbd4cd1e3a090c322fc41d5f4b4b49a899b6da5b63e35aad804d58ecf6c1`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (cited), presence-registration-act-2013-12-08/p-542d885a357180b4099052f8 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (cited), welfare-act-1996/p-47634b600e5998c07f35c260 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (cited), programme-act-2026/p-47597634d45b168bbc6e784a (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), chamber-doc-53-3053-001/p-6c74bc426594fc00257ceb62 (context), chamber-doc-53-3053-001/p-85c2dba64e4410dc3f6f2e86 (cited), chamber-doc-53-3053-001/p-c9ca07d7a9c79f450a1c3afc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8","kind":"reference","title":"Welfare Act art. 31septies, first paragraph, wording until 31 December 2026: social inspectors and social-security institutions may consult, exchange and use the presence-registration data, with prior authorisation of the social-security section of the sectoral committee","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-7d8f1e7afa149161d40947d5","quote":"mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten."},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"2° de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden \"een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:\n1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024."},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-85c2dba64e4410dc3f6f2e86","quote":"droits pour les inspecteurs sociaux et les institutions de"}],"actor":{"text":"Social inspectors and social-security institutions.","evidenceIds":["e1"]},"action":{"text":"May consult the data in the registration system, exchange them among themselves and use them to carry out the tasks the law assigns to them.","evidenceIds":["e1"]},"conditions":[{"text":"Prior authorisation of the social-security section of the sectoral committee of social security and of health referred to in art. 37 of the Act of 15 January 1990.","evidenceIds":["e1"]},{"text":"Explanatory memorandum (preparatory, not law): the right is tied to the tasks the inspectors have as supervising officials.","evidenceIds":["e9"]}],"exceptions":[{"text":"Since 1 January 2024 at the latest (art. 48), this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (cleaning and maintenance under that Act; art. 47).","evidenceIds":["e7","e8"]}],"timing":[{"text":"In force from 1 April 2014; the condition is replaced from 1 January 2027.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-20919dea-8500-4819-9a2e-71005602170c, which joined rules with different periods. This record holds the access of inspectors and social-security institutions under the old condition. The original keeps its text and history.","The original record quoted the 2013 bill (Chamber DOC 53 3053/001); this record quotes the adopted Act of 8 December 2013, art. 12. The memorandum presents this access as a right of the inspectors and institutions tied to their supervisory tasks (e9, preparatory, not law).","The replacing wording (prior deliberation of the social security and health chamber of the information security committee, from 1 January 2027) is held by lk-d952d541-6347-4755-81a0-72dac444becd. Whether the sectoral committee named in this wording still acted in practice before that date was not checked.","The article applies without prejudice to art. 14 of the Act of 15 January 1990 on the Crossroads Bank for Social Security.","For Flie: this governs access by the authorities, not a company's access to registrations.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-20919dea-8500-4819-9a2e-71005602170c","evidenceIds":["e1","e9"],"note":"This record holds the access of inspectors and social-security institutions under the old condition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e2","e3"],"note":"Art. 16, 2°, of the Act of 8 December 2013: arts. 6 to 14 enter into force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5","e6"],"note":"Exclusive. Art. 128 of the Programme Act of 30 May 2026 replaces the condition; the royal decree of 16 September 2026, art. 8, sets 1 January 2027. The access itself continues under the new condition."},"verifiedOn":"2026-12-24"}}
```

## lk-507fbf9d-acac-47e7-a222-9f87a936a573

- inputSha256: `eb43b828810ee5903a823590fa58e0df7534ac896f925ba478cfb015b1cb585b`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (cited), presence-registration-act-2013-12-08/p-542d885a357180b4099052f8 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (cited), welfare-act-1996/p-47634b600e5998c07f35c260 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), chamber-doc-53-3053-001/p-6c74bc426594fc00257ceb62 (context), chamber-doc-53-3053-001/p-85c2dba64e4410dc3f6f2e86 (cited), chamber-doc-53-3053-001/p-c9ca07d7a9c79f450a1c3afc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-507fbf9d-acac-47e7-a222-9f87a936a573","kind":"reference","title":"Welfare Act art. 31septies, second paragraph: social inspectors may share presence-registration data with foreign inspection services, on their own initiative or on request","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-7d8f1e7afa149161d40947d5","quote":"De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten."},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"2° de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024."},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-85c2dba64e4410dc3f6f2e86","quote":"données avec des services d’inspection étrangers est"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1","e2"]},"action":{"text":"May communicate the presence-registration data of the first paragraph to foreign inspection services, on their own initiative or on request.","evidenceIds":["e1","e2","e7"]},"exceptions":[{"text":"Since 1 January 2024 at the latest (art. 48), this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (cleaning and maintenance under that Act; art. 47).","evidenceIds":["e5","e6"]}],"timing":[{"text":"In force from 1 April 2014.","evidenceIds":["e3","e4"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-20919dea-8500-4819-9a2e-71005602170c, which joined rules with different periods. This record holds the sharing of data with foreign inspection services. The original keeps its text and history.","The original record quoted the 2013 bill (Chamber DOC 53 3053/001); this record quotes the adopted Act of 8 December 2013, art. 12.","The paragraph names only the social inspectors, not the social-security institutions. The Data Protection Authority's advice 24/2026 (not law; see lk-d952d541-6347-4755-81a0-72dac444becd) notes that a transfer outside the European Economic Area must also meet arts. 44 and following of the GDPR.","For Flie: background only; it gives a company no right or duty to share data.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-20919dea-8500-4819-9a2e-71005602170c","evidenceIds":["e1","e7"],"note":"This record holds the sharing of data with foreign inspection services."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e3","e4"],"note":"Art. 16, 2°, of the Act of 8 December 2013: arts. 6 to 14 enter into force on 1 April 2014. The consolidated text shows no later amendment of this paragraph."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5

- inputSha256: `3dcce301ee98f2de5ab6d6209b80bb426658c75655b6f4aababf63805a8ac070`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (cited), presence-registration-act-2013-12-08/p-542d885a357180b4099052f8 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (cited), welfare-act-1996/p-47634b600e5998c07f35c260 (context), chamber-doc-53-3053-001/p-85c2dba64e4410dc3f6f2e86 (context), chamber-doc-53-3053-001/p-c9ca07d7a9c79f450a1c3afc (cited), chamber-doc-53-3053-001/p-6eddf8dc2ad33f508b1def90 (cited), chamber-doc-53-3053-001/p-515e119f883aea33f7932606 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5","kind":"reference","title":"Welfare Act art. 31septies, third paragraph, wording until 24 February 2023: the King sets, after the advice of the Commission for the Protection of Privacy and by decree deliberated in the Council of Ministers, the conditions under which site actors can consult the presence-registration data","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-7d8f1e7afa149161d40947d5","quote":"De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :\n1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;\n2° de opdrachtgever : voor zijn bouwplaats;\n3° het openbaar bestuur : bij een overheidsopdracht;"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-7d8f1e7afa149161d40947d5","quote":"4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;\n5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;\n6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats."},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"2° de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-c9ca07d7a9c79f450a1c3afc","quote":"31bis, § 1er, alinéa premier, doivent avoir accès aux"},{"id":"e8","sourceId":"chamber-doc-53-3053-001","passageId":"p-c9ca07d7a9c79f450a1c3afc","quote":"maître d’oeuvre exécution, au maître d’oeuvre contrôle"},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-6eddf8dc2ad33f508b1def90","quote":"mesures de sécurité ou quel entrepreneur est présent"}],"actor":{"text":"The King, by decree deliberated in the Council of Ministers, after the advice of the Commission for the Protection of Privacy.","evidenceIds":["e1"]},"action":{"text":"Sets the conditions and detailed rules under which the listed persons can consult the data in the database: each person of art. 31bis, § 1, first paragraph, for his or her own work; the client, for its site; the public administration, for a public contract; the execution manager, the execution-control manager and the safety and health coordinator during the works, for their tasks relating to the site.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Explanatory memorandum (preparatory, not law): each actor needs access to the data that matter for its own obligations; the client, the managers and the coordinator need presence data to identify quickly, for example, which employer a non-compliant worker works for or which contractor is present.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"In force from 1 April 2014; the advising body changes from 25 February 2023.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-20919dea-8500-4819-9a2e-71005602170c, which joined rules with different periods. This record holds the power of the King on consultation by site actors, in the wording with the Privacy Commission's advice. The original keeps its text and history.","The original record quoted the 2013 bill (Chamber DOC 53 3053/001); this record quotes the adopted Act of 8 December 2013, art. 12. The memorandum of the bill (e7 to e9) is preparatory, not law.","The wording from 25 February 2023, with the advice of the Data Protection Authority, is held by lk-a93c4693-b249-4546-8700-a35d53b47d5e. The amending Act (W 2022-12-26/33, art. 10) is not archived; its date comes from the Justel annotation.","The King used this power in the royal decree of 11 February 2014 (arts. 14 and 17); see lk-b06a29a0-359d-4faf-9976-0df1a477cfe5 and lk-cea26ca9-4014-4808-8dcc-7624a5cd845b. The paragraph grants a power to the King and creates no consultation right by itself. RSZ guidance on consultation and on the correction of registrations within 30 days (rsz-ciao-who, not law) remains noted in the original record.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-20919dea-8500-4819-9a2e-71005602170c","evidenceIds":["e1"],"note":"This record holds the power of the King on consultation by site actors, in the wording with the Privacy Commission's advice."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e3","e4"],"note":"Art. 16, 2°, of the Act of 8 December 2013: arts. 6 to 14 enter into force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2023-02-25","evidenceIds":["e5","e6"],"note":"Exclusive. The advice of the Data Protection Authority replaces that of the Commission for the Protection of Privacy from 25 February 2023 (Justel annotation)."},"verifiedOn":"2026-12-24"}}
```

## lk-63c6d09a-539b-4bd8-9a2a-add099d6575c

- inputSha256: `321db084bec3ed1bd5c91b9fba108b2d400752f2c01e351d0175be8ade74b437`
- dependencyDigests: `{}`
- passages: pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (context), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (cited), pc124-deposit-notice-2026-04-01/p-e29fc59123ca0e308ec90a5c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-63c6d09a-539b-4bd8-9a2a-add099d6575c","kind":"reference","title":"Gazette deposit notice of 1 April 2026: PC 124 agreement 198496/CO/124 of 5 February 2026 amends the travel-cost agreement 156421 of 30 September 2019 for blue-collar workers, from 1 January 2026 for an indefinite period (its art. 4 from 1 October 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-acc3cc21040ffcb18262bd3c","quote":"De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e2","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.\n- toepassingsgebied :\n- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978\n- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten\n- wijziging van overeenkomst nummer 156421 van 30/09/2019\n- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen\n- registratienummer : 198496/CO/1240000."},{"id":"e3","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e4","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"ln afwijking op het vorige lid, treedt artikel4 van"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."}],"actor":{"text":"Joint Committee 124 (construction) as party to a collective agreement registered by the Directorate-General for Collective Labour Relations of the FPS Employment.","evidenceIds":["e1","e2"]},"action":{"text":"The notice records agreement 198496/CO/124, concluded on 5 February 2026, deposited on 26 February 2026 and registered on 12 March 2026; it amends the travel-cost agreement 156421 of 30 September 2019.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: workers employed under a blue-collar employment contract within art. 2 of the Act of 3 July 1978.","evidenceIds":["e2"]}],"timing":[{"text":"Valid from 1 January 2026 for an indefinite period, unless otherwise provided.","evidenceIds":["e2","e3"]},{"text":"Art. 4 of the agreement (replacing art. 6 of the 2019 agreement, bicycle allowance) enters into force only on 1 October 2026.","evidenceIds":["e4","e5"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-74a993af-cb6c-414c-9b0d-39fcbb96a03c, which joined rules with different periods. This record holds agreement 198496 (travel costs) only. The original keeps its text and history.","The source is a Gazette notice of deposit under art. 25 of the Act of 5 December 1968 (publication of 1 April 2026); it is an administrative notice, not legislation, and does not reproduce the agreement's content or make it generally binding. No new obligation arises from the notice itself.","The agreement itself is archived as pc124-cao-2026-02-05-travel; its content is held by lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47 (winter training journeys), lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4 (mobility day) and lk-1983b488-67dc-458e-af80-61a4e74a59df (bicycle allowance).","No royal decree declaring 198496 generally binding was found in the repository (search of 8 December 2026); FOD WASO's agreement search, read on 8 December 2026 (not archived), showed the binding declaration as requested with no royal decree yet.","For Flie: confirms registration dates and validity of the 2026 PC 124 travel-cost amendment that drives mileage and mobility allowances.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-74a993af-cb6c-414c-9b0d-39fcbb96a03c","evidenceIds":["e2"],"note":"This record holds agreement 198496 (travel costs) only."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2","e3"],"note":"Start of validity in the notice and in art. 6 of the agreement. Art. 4 of the agreement (bicycle allowance) starts only on 1 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The notice states an indefinite period; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-03a36d4d-7375-4bf5-8285-e61047eea7a4

- inputSha256: `c7fa7ba372d543eda97457e599d0016d2acfe1bc459fab4768822ff44a3bd5a1`
- dependencyDigests: `{}`
- passages: pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (context), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (cited), pc124-deposit-notice-2026-04-01/p-e29fc59123ca0e308ec90a5c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (cited), pc124-deposit-notice-2026-04-01/p-c250e476cea0fc7eca282abc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03a36d4d-7375-4bf5-8285-e61047eea7a4","kind":"reference","title":"Gazette deposit notice of 1 April 2026: PC 124 agreement 198497/CO/124 of 5 February 2026 amends and extends the agreements on employment, training and sectoral outplacement (176761, 181689, 181690, 181720, 181722 and 183902) from 1 April 2026 to 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-acc3cc21040ffcb18262bd3c","quote":"De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e2","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.\n- onderwerp : Wijziging en verlenging van de cao's over tewerkstelling en opleidingen het sectoraal outplacement\n- wijziging van overeenkomst nummer 176761 van 17/11/2022\n- verlenging van overeenkomst nummer 176761 van 17/11/2022\n- wijziging van overeenkomst nummer 181690 van 26/06/2023"},{"id":"e3","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-47f8677e9bf403c017b835b9","quote":"- verlenging van overeenkomst nummer 181690 van 26/06/2023\n- wijziging van overeenkomst nummer 181689 van 26/06/2023\n- verlenging van overeenkomst nummer 181689 van 26/06/2023\n- wijziging van overeenkomst nummer 181722 van 26/06/2023\n- verlenging van overeenkomst nummer 181722 van 26/06/2023\n- wijziging van overeenkomst nummer 181720 van 26/06/2023\n- verlenging van overeenkomst nummer 181720 van 26/06/2023\n- wijziging van overeenkomst nummer 183902 van 14/09/2023\n- verlenging van overeenkomst nummer 183902 van 14/09/2023\n- geldigheidsduur : van 01/04/2026 tot 31/12/2026\n- registratienummer : 198497/CO/1240000."}],"actor":{"text":"Joint Committee 124 (construction) as party to a collective agreement registered by the Directorate-General for Collective Labour Relations of the FPS Employment.","evidenceIds":["e1","e2"]},"action":{"text":"The notice records agreement 198497/CO/124, concluded on 5 February 2026, deposited on 26 February 2026 and registered on 12 March 2026; it amends and extends the agreements on employment, training and sectoral outplacement: 176761 of 17 November 2022, 181689, 181690, 181720 and 181722 of 26 June 2023, and 183902 of 14 September 2023.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Valid from 1 April 2026 to 31 December 2026.","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-74a993af-cb6c-414c-9b0d-39fcbb96a03c, which joined rules with different periods. This record holds agreement 198497 (employment, training and outplacement) only. The original keeps its text and history.","The source is a Gazette notice of deposit under art. 25 of the Act of 5 December 1968 (publication of 1 April 2026); it is an administrative notice, not legislation, and does not reproduce the agreement's content or make it generally binding. No new obligation arises from the notice itself.","The agreement is archived as pc124-cao-2026-02-05-employment-training-extension and was declared generally binding by royal decree of 27 August 2026 (archived as pc124-training-extension-cao-2026-02-05-binding-2026-08-27). The content of the extended agreements is not stated here.","The same passage also lists 198498/CO/124 (supplementary allowance for certain older workers, 1 January to 31 December 2026, replacing 197250 of 11 December 2025), which was not researched.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-74a993af-cb6c-414c-9b0d-39fcbb96a03c","evidenceIds":["e2"],"note":"This record holds agreement 198497 (employment, training and outplacement) only."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e3"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3"],"note":"Exclusive. The notice gives validity until 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-5ece8534-1b73-41a0-90b6-c92fa25ea447

- inputSha256: `9108635ce12286556c46d7618eb11f59119e74ff8261bac27d59ef7ce33fa871`
- dependencyDigests: `{}`
- passages: rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (context), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (cited), rsz-catena-chain-declaration-faq/p-4a3ab7931c8e01bcc510ce21 (cited), rsz-catena-chain-declaration-faq/p-268d685b2d06722fbc3dde8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ece8534-1b73-41a0-90b6-c92fa25ea447","kind":"reference","title":"RSZ guidance (not law): until 1 April 2027 a (temporary) partnership can be replaced on the declaration of works by one of its members, for easier access to its registrations in Check in at work","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Om hieraan tegemoet te komen stellen wij een tijdelijke oplossing voor die de impact van deze wijzigingen verzacht tot 1 april 2027."},{"id":"e2","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"In de onlinedienst ‘Aangifte van werken’ kan de (tijdelijke) maatschap op de aangifte vervangen worden door een andere onderneming die deel uitmaakt van de (tijdelijke) maatschap."},{"id":"e3","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Deze wijziging moet aangevraagd worden bij de directie Financiële Analyse en Contractanten (FINACO) van de Rijksdienst voor Sociale Zekerheid (RSZ)"},{"id":"e4","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"met instemming van alle maten die tot de (tijdelijke) maatschap behoren"},{"id":"e5","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Bij de vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ behoudt de (tijdelijke) maatschap de eigen juridische verplichtingen en verantwoordelijkheden."},{"id":"e6","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Deze vervanging is namelijk enkel technisch van aard."},{"id":"e7","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"nieuwe aanwezigheidsregistraties op het ondernemingsnummer van de (tijdelijke) maatschap die werd vervangen, anomalieën genereren."},{"id":"e8","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Alle aangevraagde wijzigingen worden door de directie FINACO bijgehouden, zodat ze vanaf 1 april 2027 weer ongedaan gemaakt kunnen worden in Catena."},{"id":"e9","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-4a3ab7931c8e01bcc510ce21","quote":"De vervangende onderneming heeft toegang tot alle geregistreerde gegevens binnen de onderaannemingsketen van de (tijdelijke) maatschap.\nEnkel de onderneming die de (tijdelijke) maatschap tijdelijk vervangt op de aangifte kan de geregistreerde gegevens raadplegen."},{"id":"e10","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-4a3ab7931c8e01bcc510ce21","quote":"De vervangende onderneming heeft toegang tot de geregistreerde gegevens binnen de onderaannemingsketen van de (tijdelijke) maatschap in ‘Check in at work’, maar niet tot de ketenaangifte in ‘Aangifte van werken’."},{"id":"e11","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-4a3ab7931c8e01bcc510ce21","quote":"De technische aangever behoudt de toegang tot de ketenaangifte in ‘Aangifte van werken’, maar heeft geen toegang tot de geregistreerde gegevens binnen de onderaannemingsketen in ‘Check in at work’."},{"id":"e12","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-4a3ab7931c8e01bcc510ce21","quote":"In dit geval dient een maat van de (tijdelijke) maatschap zich aan te melden met het ondernemingsnummer van de (tijdelijke) maatschap om toegang te krijgen tot deze gegevens."},{"id":"e13","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-4a3ab7931c8e01bcc510ce21","quote":"een van de drie hierboven vermelde voorstellen die van toepassing zullen blijven tot 1 april 2027."}],"actor":{"text":"RSZ, in its chain declaration (declaration of works) FAQ (INSTRUCTION, guidance, not law).","evidenceIds":["e1","e2"]},"action":{"text":"Offers a temporary solution: on request, RSZ replaces the (temporary) partnership on the declaration in 'Aangifte van werken' by another enterprise that is a member of the partnership. The replacement is only technical: the partnership keeps its own legal obligations and responsibilities.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"The change is requested from RSZ (directorate FINACO), with the agreement of all members of the partnership.","evidenceIds":["e3","e4"]},{"text":"If the technical declarant replaces the partnership, only that enterprise can consult the registered data in the partnership's subcontracting chain.","evidenceIds":["e9"]},{"text":"If another member replaces the partnership, that member sees the registered data of the chain in Check in at work but not the chain declaration; the technical declarant keeps access to the chain declaration but not to those registered data.","evidenceIds":["e10","e11"]},{"text":"Without a change, a member signs in with the partnership's enterprise number to get access to the data.","evidenceIds":["e12"]},{"text":"After a replacement, new presence registrations on the enterprise number of the replaced partnership generate anomalies.","evidenceIds":["e7"]}],"timing":[{"text":"Available until 1 April 2027. RSZ keeps the requested changes so that they can be undone in Catena from 1 April 2027.","evidenceIds":["e1","e8","e13"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-562ffea4-ea7d-4b46-a475-82244b0396e9, which joined rules with different periods. This record holds the temporary solution for (temporary) partnerships. The original keeps its text and history.","Source rsz-catena-chain-declaration-faq is an RSZ FAQ page (INSTRUCTION), archived without a recorded effective date; it is guidance, not law.","The access side of this solution is also summarised in lk-b06a29a0-359d-4faf-9976-0df1a477cfe5 (consultation right of art. 14 of the royal decree of 11 February 2014). The FAQ states no start date; it only says that the solution follows technical changes to Check in at work.","For Flie: Flie must not claim any chain declaration or registration without RSZ's positive confirmation.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"INSTRUCTION","relationships":[{"type":"SPLIT_FROM","target":"lk-562ffea4-ea7d-4b46-a475-82244b0396e9","evidenceIds":["e1"],"note":"This record holds the temporary solution for (temporary) partnerships."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The FAQ gives no start date for the temporary solution and has no recorded effective date."},"applicationUntil":{"status":"KNOWN","value":"2027-04-01","evidenceIds":["e1","e13"],"note":"Exclusive. The FAQ offers the solution until 1 April 2027 (RSZ guidance, not law)."},"verifiedOn":"2026-12-24"}}
```

## lk-503aa3b4-e817-4846-ab7d-fac9109ed463

- inputSha256: `998c82403d05366d91322a47f3a0f71f50d7b37e26051675f299875d8d7e0457`
- dependencyDigests: `{}`
- passages: rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (context), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (cited), rsz-catena-chain-declaration-faq/p-4a3ab7931c8e01bcc510ce21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-503aa3b4-e817-4846-ab7d-fac9109ed463","kind":"reference","title":"RSZ guidance (not law): from 1 April 2027 the chain declaration for works in immovable property and the delivery of ready-mixed concrete is made in the online service Catena","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Voor werken in onroerende staat en de levering van stortklaar beton zal er namelijk vanaf 1 april 2027 gebruikgemaakt worden van de onlinediensten ‘Catena’ voor de ketenaangifte en ‘Check in and out at work’ voor aanwezigheidsregistratie. Deze tijdelijke oplossing zal dan niet langer nodig zijn."}],"actor":{"text":"RSZ, in its chain declaration (declaration of works) FAQ (INSTRUCTION, guidance, not law).","evidenceIds":["e1"]},"action":{"text":"Announces that Catena will be used for the chain declaration of works in immovable property and of the delivery of ready-mixed concrete.","evidenceIds":["e1"]},"timing":[{"text":"From 1 April 2027.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-562ffea4-ea7d-4b46-a475-82244b0396e9, which joined rules with different periods. This record holds the use of Catena for the chain declaration. The original keeps its text and history.","Source rsz-catena-chain-declaration-faq is an RSZ FAQ page (INSTRUCTION), archived without a recorded effective date; it is guidance, not law. No archived legal text names Catena or sets 1 April 2027 for it; the declaration of works itself rests on art. 30bis of the Act of 27 June 1969 and art. 30 of the royal decree of 27 December 2007 (other records).","The same sentence announces Check in and out at work for presence registration from that date; that part is held by lk-967f1df8-7ac8-4563-b2f0-690eba381d53. For the IN and OUT start date, RSZ's 1 April 2027 differs from the 1 January 2027 set by the royal decree of 16 September 2026, art. 8 (legislation); see lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","Not settled by any archived text: what data Catena will hold, whether the declaration-of-works identification number stays the key that presence registrations carry (art. 7, 3°, of the royal decree of 11 February 2014 and art. 31ter, § 2, 7°, of the Welfare Act, recorded in lk-36a64107-8337-4258-b03c-b88e9eb77551), and who may see which chain or presence data in Catena.","The present route is held by lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb.","For Flie: the per-site link to the declaration of works and to the official attendance route (ADR 0020) may need a Catena route from 1 April 2027. Flie must not claim any chain declaration or registration without RSZ's positive confirmation.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"INSTRUCTION","relationships":[{"type":"SPLIT_FROM","target":"lk-562ffea4-ea7d-4b46-a475-82244b0396e9","evidenceIds":["e1"],"note":"This record holds the use of Catena for the chain declaration."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-04-01","evidenceIds":["e1"],"note":"Start date announced by RSZ (guidance, not law)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The FAQ gives no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb

- inputSha256: `c38c9f365e099959aa945ffca2a232a11c1af6757d0b37a7e05a31eec6686b00`
- dependencyDigests: `{}`
- passages: rsz-catena-chain-declaration-faq/p-c1c796e0317a5ad8f77d655e (context), rsz-catena-chain-declaration-faq/p-d18a234b5f012e7a559b194f (cited), rsz-catena-chain-declaration-faq/p-35046d0a6f1664eeb93b4e76 (context), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (context), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (cited), rsz-catena-chain-declaration-faq/p-4a3ab7931c8e01bcc510ce21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb","kind":"reference","title":"RSZ guidance (not law): until 1 April 2027 the works in immovable property and their subcontractors must be declared electronically through 'Aangifte van werken' (arts. 30bis and 30ter of the Act of 27 June 1969)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d18a234b5f012e7a559b194f","quote":"De aangifte van de werken en de onderaannemers moeten, in toepassing van de artikelen 30bis en 30ter van de wet van 27/06/1969, verplicht elektronisch gebeuren via de toepassing Aangifte van werken."},{"id":"e2","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Voor werken in onroerende staat en de levering van stortklaar beton zal er namelijk vanaf 1 april 2027 gebruikgemaakt worden van de onlinediensten ‘Catena’ voor de ketenaangifte en ‘Check in and out at work’ voor aanwezigheidsregistratie. Deze tijdelijke oplossing zal dan niet langer nodig zijn."}],"actor":{"text":"RSZ, in its chain declaration (declaration of works) FAQ (INSTRUCTION, guidance, not law).","evidenceIds":["e1"]},"action":{"text":"States that the declaration of the works and of the subcontractors, under arts. 30bis and 30ter of the Act of 27 June 1969, must be made electronically through the application 'Aangifte van werken'.","evidenceIds":["e1"]},"timing":[{"text":"For works in immovable property and the delivery of ready-mixed concrete, Catena takes over the chain declaration from 1 April 2027.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-562ffea4-ea7d-4b46-a475-82244b0396e9, which joined rules with different periods. This record holds the present declaration through 'Aangifte van werken'. The original keeps its text and history.","Source rsz-catena-chain-declaration-faq is an RSZ FAQ page (INSTRUCTION), archived without a recorded effective date; it is guidance, not law. The duty itself rests on art. 30bis of the Act of 27 June 1969 and art. 30 of the royal decree of 27 December 2007 (other records); this record holds only the electronic route that RSZ names.","The end date concerns the works that move to Catena (works in immovable property and the delivery of ready-mixed concrete). The FAQ does not say that declarations under art. 30ter for other activities move to Catena; for those no end date is known.","The route from 1 April 2027 is held by lk-503aa3b4-e817-4846-ab7d-fac9109ed463.","For Flie: Flie must not claim any chain declaration or registration without RSZ's positive confirmation.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"INSTRUCTION","relationships":[{"type":"SPLIT_FROM","target":"lk-562ffea4-ea7d-4b46-a475-82244b0396e9","evidenceIds":["e1"],"note":"This record holds the present declaration through 'Aangifte van werken'."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The FAQ gives no start date for this route and has no recorded effective date."},"applicationUntil":{"status":"KNOWN","value":"2027-04-01","evidenceIds":["e2"],"note":"Exclusive, for works in immovable property and the delivery of ready-mixed concrete: RSZ announces Catena for their chain declaration from 1 April 2027 (guidance, not law)."},"verifiedOn":"2026-12-24"}}
```

## lk-2eab085c-b0dd-4224-921e-5f177ab0b614

- inputSha256: `654323650943ea93e056249d3c7c67c4e4a382f5df8ea194cfbd2b673f485686`
- dependencyDigests: `{}`
- passages: rsz-catena-chain-declaration-faq/p-c1c796e0317a5ad8f77d655e (context), rsz-catena-chain-declaration-faq/p-d18a234b5f012e7a559b194f (cited), rsz-catena-chain-declaration-faq/p-35046d0a6f1664eeb93b4e76 (context), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (context), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (cited), rsz-catena-chain-declaration-faq/p-4a3ab7931c8e01bcc510ce21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2eab085c-b0dd-4224-921e-5f177ab0b614","kind":"reference","title":"RSZ guidance (not law): subcontractors of a concrete plant that are not yet known may be declared approximately in 'Aangifte van werken'; RSZ crosses the declaration with the presence registrations in Checkinatwork (until 1 April 2027)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d18a234b5f012e7a559b194f","quote":"Als u de precieze onderaannemers nog niet kent, kunt u ze bij benadering aangeven."},{"id":"e2","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d18a234b5f012e7a559b194f","quote":"selecteert u de gekende, de potentiële of alle onderaannemers van de betoncentrale op deze lijst."},{"id":"e3","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d18a234b5f012e7a559b194f","quote":"Toch wordt uw aangifte zo aanvaard: de gegevens zullen gekruist worden met de aanwezigheidsregistratie in Checkinatwork om te bepalen welke onderaannemer en werknemers de werken daadwerkelijk uitgevoerd hebben."},{"id":"e4","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Voor werken in onroerende staat en de levering van stortklaar beton zal er namelijk vanaf 1 april 2027 gebruikgemaakt worden van de onlinediensten ‘Catena’ voor de ketenaangifte en ‘Check in and out at work’ voor aanwezigheidsregistratie. Deze tijdelijke oplossing zal dan niet langer nodig zijn."}],"actor":{"text":"RSZ, in its chain declaration (declaration of works) FAQ (INSTRUCTION, guidance, not law).","evidenceIds":["e1","e3"]},"action":{"text":"Accepts a declaration with an approximate list of a concrete plant's subcontractors and crosses the data with the presence registrations in Checkinatwork to determine which subcontractor and workers actually carried out the works.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The declarant does not yet know the precise subcontractors of the concrete plant; without exact data the declarant selects the known, the potential or all subcontractors of the plant from the list in the application.","evidenceIds":["e1","e2"]}],"timing":[{"text":"From 1 April 2027 RSZ uses Catena and Check in and out at work for the delivery of ready-mixed concrete.","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-562ffea4-ea7d-4b46-a475-82244b0396e9, which joined rules with different periods. This record holds the approximate declaration and the cross-check for ready-mixed concrete. The original keeps its text and history.","Source rsz-catena-chain-declaration-faq is an RSZ FAQ page (INSTRUCTION), archived without a recorded effective date; it is guidance, not law.","The FAQ describes this for 'Aangifte van werken' and Checkinatwork. Whether approximate declarations and the cross-check continue in Catena and Check in and out at work is not stated.","For Flie: Flie must not claim any chain declaration or registration without RSZ's positive confirmation.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"INSTRUCTION","relationships":[{"type":"SPLIT_FROM","target":"lk-562ffea4-ea7d-4b46-a475-82244b0396e9","evidenceIds":["e3"],"note":"This record holds the approximate declaration and the cross-check for ready-mixed concrete."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The FAQ gives no start date for this practice and has no recorded effective date."},"applicationUntil":{"status":"KNOWN","value":"2027-04-01","evidenceIds":["e4"],"note":"Exclusive, for the practice in the present services: RSZ announces other services for the delivery of ready-mixed concrete from 1 April 2027 (guidance, not law)."},"verifiedOn":"2026-12-24"}}
```

## lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de

- inputSha256: `d80ccf7be6f0d781926b43e824f419bed1418ae1b5540d0cbea34a9138b9a1c9`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-f37005a40ee49da6d4d16514 (context), chamber-55-3697-016/p-6efea747075135ce631cdd56 (cited), chamber-55-3697-016/p-05128d434c4b56545bff9048 (cited), chamber-55-3697-016/p-7d91a0aaa46810d50b33aed0 (context), programme-act-2023-12-22/p-1fdf486a8dadd09c61a49bb4 (context), programme-act-2023-12-22/p-b15d870a67471abbabd980bf (cited), programme-act-2023-12-22/p-c7c5be139b0d47cb40ba3fc4 (cited), programme-act-2023-12-22/p-d97c3d6c20d33364dec067cd (context), programme-act-2026/p-1dcaaffc59b1487d2d673a1d (context), programme-act-2026/p-b4c9390335fe96c8c31e82a7 (cited), programme-act-2026/p-0c0236ca621fba1a471d84b1 (context), programme-act-2026/p-5d557811a17c9fe49501c949 (cited), programme-act-2026/p-b485fbe809305ad90009620b (cited), programme-act-2026/p-cee52ea1793b1cc34be5cfd7 (context), programme-act-i-2002-12-24/p-870be6df19bb11955f72fcb2 (context), programme-act-i-2002-12-24/p-a6cc3a24a41a34de3741cc2b (cited), programme-act-i-2002-12-24/p-1f2c860d91f2390191bbcb44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de","kind":"threshold","title":"Reduction repealed on 1 July 2026, kept only for schemes introduced before that date: 28-hour minimum for the target-group reduction for collective working-time reduction (Programme Act (I) of 24 December 2002, art. 350, third paragraph)","actor":{"text":"Employer claiming the target-group reduction for collective working-time reduction under art. 350 of the Programme Act (I) of 24 December 2002, for the workers concerned. Since 1 July 2026: only an employer whose scheme was introduced before that date.","evidenceIds":["e1","e5","e9"]},"action":{"text":"Until 30 June 2026 the reduction applied only insofar as the workers' normal average weekly working time was at least 28 hours. From 1 July 2026 arts. 348 to 353 are repealed and no reduction is possible for a scheme introduced from that date.","evidenceIds":["e1","e2","e5","e7","e8","e9"]},"conditions":[{"text":"Normal average weekly working time of at least 28 hours.","evidenceIds":["e2","e5"]}],"timing":[{"text":"The 28-hour condition is in force from 1 January 2024 and applies to working-time reductions introduced from 1 November 2023.","evidenceIds":["e3","e4","e6"]},{"text":"Repealed from 1 July 2026. Employers with a scheme introduced before 1 July 2026 may keep applying the reduction, as it stood on 30 June 2026, for the remaining duration. During that transitional period art. 353ter of the Programme Act (I) of 24 December 2002 cannot be applied (art. 113, second paragraph), so an employer that takes over the business in a legal restructuring cannot continue the reduction of the former employer.","evidenceIds":["e7","e8","e9","e10","e11"]}],"quantities":[{"text":"28 hours per week minimum normal average working time.","evidenceIds":["e2","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence e1 to e4 is parliamentary document DOC 55 3697/016 (draft Programme Act, text adopted by the committees, 18 December 2023): preparatory work, not law; the claims now also quote the adopted text. The adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 90 (p-b15d870a67471abbabd980bf) adds the 28-hour condition to art. 350, third paragraph, with the bill's wording, and art. 91 (p-c7c5be139b0d47cb40ba3fc4) sets entry into force on 1 January 2024 for reductions introduced from 1 November 2023. Current force not certified.","The Programme Act (I) of 24 December 2002 is archived (programme-act-i-2002-12-24), but that consolidated text shows arts. 348 to 353 only as repealed from 1 July 2026 (art. 350: p-0e5a830710ee6fc49cf4f786). The wording of art. 350 before that date is not archived.","Social security contribution reductions are calculated in payroll/DmfA by the employer or its social secretariat; Flie would at most display working-time data, not compute the reduction.","Later repeal: programme-act-2026 art. 111 (p-b4c9390335fe96c8c31e82a7) repeals subsection 6 (arts. 348 to 353) of the Programme Act (I) of 24 December 2002 from 1 July 2026 (art. 114, p-b485fbe809305ad90009620b); art. 113 (p-5d557811a17c9fe49501c949) keeps the reduction for schemes introduced before 1 July 2026. RSZ DmfA instructions 2026/4 (rsz-target-group-reductions, p-eb52083881c35f2ba1668323, not law) describe the same stop with a transition. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-6efea747075135ce631cdd56","quote":"L’article 350, alinéa 3, de la loi-programme(I) du"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-6efea747075135ce631cdd56","quote":"du travail soit d’au moins 28 heures.”."},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-05128d434c4b56545bff9048","quote":"Le présent chapitre entre en vigueur le 1er janvier"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-05128d434c4b56545bff9048","quote":"introduites à partir du 1er novembre 2023."},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-b15d870a67471abbabd980bf","quote":"Artikel 350, derde lid, van de programmawet(I) van 24 december 2002 wordt aangevuld met de woorden \"en voor zover hun normale, gemiddelde wekelijkse arbeidsduur minimaal 28 uur bedraagt.\""},{"id":"e6","sourceId":"programme-act-2023-12-22","passageId":"p-c7c5be139b0d47cb40ba3fc4","quote":"Dit hoofdstuk treedt in werking op 1 januari 2024 en geldt voor de arbeidsduurverminderingen ingevoerd vanaf 1 november 2023."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-b4c9390335fe96c8c31e82a7","quote":"Art. 111. In titel IV, hoofdstuk 7, afdeling 3, van de programmawet (I) van 24 december 2002 wordt onderafdeling 6, die de artikelen 348 tot 353 bevat, gewijzigd bij de wet van 22 december 2023, opgeheven."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-b485fbe809305ad90009620b","quote":"Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-5d557811a17c9fe49501c949","quote":"Voor stelsels van arbeidsduurvermindering en/of vierdagenweek die ingevoerd worden voorafgaand aan 1 juli 2026, behouden werkgevers de mogelijkheid de doelgroepvermindering collectieve arbeidsduurvermindering en vierdagenweek, bedoeld in onderafdeling 6 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 en in titel III, hoofdstuk VI, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, zoals deze golden op 30 juni 2026, voor de resterende looptijd toe te passen."},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-5d557811a17c9fe49501c949","quote":"In de in het voorgaande lid bedoelde overgangsperiode kan geen toepassing worden gemaakt van artikel 353ter van voornoemde programmawet."},{"id":"e11","sourceId":"programme-act-i-2002-12-24","passageId":"p-a6cc3a24a41a34de3741cc2b","quote":"De volgende werkgevers kunnen de in dit hoofdstuk bedoelde doelgroepverminderingen, die de pre-existente juridische structuur genoot, verder blijven genieten:"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Programme Act of 22 December 2023, art. 91: in force 1 January 2024, for working-time reductions introduced from 1 November 2023."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e7","e8","e9"],"note":"Exclusive. Programme Act of 30 May 2026, arts. 111 and 114: arts. 348 to 353 are repealed from 1 July 2026. Art. 113 keeps the reduction for schemes introduced before that date."},"repeal":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e7","e8"],"note":"Repealed by art. 111 of the Programme Act of 30 May 2026, in force 1 July 2026 (art. 114)."},"transitional":[{"text":"For schemes of working-time reduction or a four-day week introduced before 1 July 2026, employers may keep applying the reduction as it stood on 30 June 2026 for the remaining duration (Programme Act of 30 May 2026, art. 113). During that transitional period art. 353ter of the Programme Act (I) of 24 December 2002 cannot be applied (art. 113, second paragraph), so an employer that takes over the business in a legal restructuring cannot continue the reduction of the former employer.","evidenceIds":["e9","e10","e11"]}],"verifiedOn":"2026-12-24"}}
```

## lk-da1ed738-1dc5-438b-9676-17b76ec29844

- inputSha256: `d31b69d7bffd4d2492c4bbe4e9771fffae0f34308cd7f727e1999f62506159bd`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-3c3ca82d92f8af14f8291021 (context), chamber-55-3697-016/p-136e34c3cd8291d12a62817d (cited), chamber-55-3697-016/p-609d1ce284838627f9fd2f6b (cited), chamber-55-3697-016/p-7944ae471592b59c2b5d3553 (context), chamber-55-3697-016/p-2358ca7b1e1de9085fe004d0 (context), chamber-55-3697-016/p-9dac1c6ab9031ebf540c3b16 (cited), chamber-55-3697-016/p-059090954e39b48ec5ed646a (cited), chamber-55-3697-016/p-bd4844c9e4edad93d06c6c83 (context), chamber-55-3697-016/p-225e815ec5d8f770bb3a2564 (context), chamber-55-3697-016/p-5082c6731aa72a61a5334151 (cited), chamber-55-3697-016/p-004840144c13de2c4bedc28a (cited), chamber-55-3697-016/p-1a20cdb9e0c92f55c534680d (context), programme-act-2023-12-22/p-c36b15760155872610608b05 (context), programme-act-2023-12-22/p-05416488b34689daa62ab3c4 (cited), programme-act-2023-12-22/p-d260aad90dabe426d8b8aaa5 (cited), programme-act-2023-12-22/p-9154f1ffffa8fa4dca85ce1d (context), programme-act-2023-12-22/p-3fe3dd764b8f832609699053 (context), programme-act-2023-12-22/p-80f36cd2ea2f1237dc3aaffc (cited), programme-act-2023-12-22/p-16aab71845c2bb6471a5eab9 (cited), programme-act-2023-12-22/p-4fa31a2eeb171420f8845766 (context), flexi-job-amendment-act-2026-06-28/p-6d63e52d6e4c10e7e1cdb7e3 (context), flexi-job-amendment-act-2026-06-28/p-c6f5a0242ba0c52a62d3e73c (cited), flexi-job-amendment-act-2026-06-28/p-15ae8ac41759c97e83b5db08 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da1ed738-1dc5-438b-9676-17b76ec29844","kind":"reference","title":"Past rule, 1 January 2024 to 30 June 2026: sectors outside the flexi-job list could be let in or kept out by royal decree at the unanimous request of the joint committee, filed with RSZ by 30 September (Act of 16 November 2015, art. 2, as amended by the Programme Act of 22 December 2023, art. 182); since 1 July 2026 flexi-jobs are open to all sectors unless excluded","actor":{"text":"Until 30 June 2026: social partners of a joint committee or subcommittee under the Act of 5 December 1968 whose sector was not among the listed flexi-job sectors 1° to 14° or in paragraph 2.","evidenceIds":["e1","e11"]},"action":{"text":"Until 30 June 2026 they could agree to allow flexi-job employment wholly or partly, or to exclude it again wholly or partly. This was done by royal decree deliberated in the Council of Ministers on the unanimous request of the competent joint committee or subcommittee, provided the social partners had concluded a collective agreement on it at that level; the request had to be filed with RSZ/ONSS against acknowledgement of receipt.","evidenceIds":["e1","e2","e3","e4","e11","e12","e13"]},"conditions":[{"text":"The sector had to be delimited by data that RSZ/ONSS can verify, such as the joint committee, the NACE main activity, or the competence of a Fund for Subsistence Security with contributions collected under article 7 of the Act of 7 January 1958.","evidenceIds":["e6","e7","e14"]}],"exceptions":[{"text":"For the year 2024 only: total or partial authorisation or exclusion of sectors was possible on a quarterly basis (Programme Act of 22 December 2023, art. 193).","evidenceIds":["e9","e16"]}],"timing":[{"text":"Request filed by 30 September at the latest, for inclusion in the next royal decree entering into force on 1 January of the following year; authorisations and exclusions entered into force on 1 January of the next calendar year.","evidenceIds":["e4","e5","e8","e13","e15"]},{"text":"In force from 1 January 2024 (Programme Act of 22 December 2023, art. 194).","evidenceIds":["e10","e17"]},{"text":"Replaced from 1 July 2026 by the Act of 28 June 2026 (arts. 5 and 17): the flexi-job chapter applies to all employers and workers under the Act of 27 June 1969 unless excluded, and the social partners can agree to exclude flexi-jobs wholly or partly or to allow them again.","evidenceIds":["e18","e19","e20","e21"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence e1 to e10 is DOC 55 3697/016, the draft Programme Act text (2023-2024 session), i.e. preparatory works, not the act itself; the claims now also quote the adopted text. The adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 182, g) and h) (p-05416488b34689daa62ab3c4, p-d260aad90dabe426d8b8aaa5) match the bill (unanimous request, CAO, filing with RSZ by 30 September, RSZ-verifiable delimitation, 1 January entry into force), art. 193 (p-80f36cd2ea2f1237dc3aaffc) keeps the quarterly rule for 2024 and art. 194 (p-16aab71845c2bb6471a5eab9) the 1 January 2024 entry into force; Justel notes that Constitutional Court judgments 8/2025 and 66/2025 partly annulled art. 194 for flexi-job contracts concluded before publication, as regards arts. 183, 2° and 3°, and 184. Current force not certified.","Cross-check 2026-12-08: the Act of 16 November 2015 is archived as flexi-job-act-2015-11-16 (Justel, text updated to 2 July 2026). Its art. 2, as replaced by the Act of 28 June 2026 (art. 5, in force 1 July 2026 under art. 17; that act is now archived as flexi-job-amendment-act-2026-06-28, p-c6f5a0242ba0c52a62d3e73c, p-0b37c0551110c6976e84df86), applies the flexi-job chapter to all employers and workers subject to the Act of 27 June 1969 unless wholly or partly excluded by royal decree (p-c1e140d997c865da3fc9c4f9). The royal decree of 30 August 2026, in force 1 July 2026, excludes PC 323 domestic workers, PC 320 (in part), PC 144, PC 145 (in part) and PC 143 (in part) (flexi-job-scope-royal-decree-2026-08-30 arts. 1 and 3, p-00a79072881f01be5483358c, p-06c0cf11838503d22d364829), and the royal decree of 29 November 2026 adds PC 121 except pensioners from 1 January 2027 (flexi-job-scope-amendment-royal-decree-2026-11-29 arts. 1 and 2, p-1bd715d5b2304011c02794fe, p-392a583df0eace765e5fdd96). PC 124 is not excluded, so on these archived texts construction falls within the flexi-job scope from 1 July 2026; before that date PC 124 was not among the listed sectors found (Programme Act 2023 art. 182, p-4edbb2d1c613539a59787eae, p-c36b15760155872610608b05). PC 124 agreements of 19 March 2026 and 2 July 2026 on meal vouchers already exclude flexi-job workers (cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6, cao-deposit-notice-2026-08-17 p-d7775e56fefc91e4569c3343); the PC 124 agreements of 16 July 2026 and 15 October 2026 on flexi-jobs partly exclude flexi-job work on construction sites (see the PC 124 cross-check below), but no royal decree including that exclusion was found: the royal decree of 29 November 2026 adds only PC 121. A later exclusion would take effect only by royal decree (art. 2, §§ 2, 5 and 8). Current force not certified. Do not enable flexi-job handling for construction workers on the basis of this proposition alone; the art. 4 conditions and the employer's payroll provider decide each case.","Contradiction: (later amendment) flexi-job-act-2015-11-16 art. 2 as replaced by the Act of 28 June 2026 (in force 1 July 2026, p-c1e140d997c865da3fc9c4f9) no longer has a list of authorised sectors: the chapter applies to all employers and workers under the Act of 27 June 1969, and the social partners of a joint committee may agree to exclude flexi-job work wholly or partly or to readmit it (§ 2). The procedure the claims describe remains: deliberated royal decree on the unanimous request of the joint committee with a CAO, request filed with RSZ by 30 September (§ 5), RSZ-verifiable delimitation and entry into force on 1 January of the next year (§ 8). The actor of this record (joint committees not among the listed sectors 1° to 14°) therefore belongs to the text until 30 June 2026; the royal decree of 30 August 2026, published 9 September 2026, takes effect on 1 July 2026 rather than on 1 January, and its preamble cites art. 15 of the Act of 28 June 2026 (p-77375caa3b277d8ddd9d3de6), which is now archived: flexi-job-amendment-act-2026-06-28 art. 15 (p-d8bf1fc0357583b71a5cc000) let the King, until 31 August 2026 and by way of derogation from art. 2, §§ 2 to 6, turn partial authorisations of the royal decree of 18 April 2024 into partial exclusions and keep its exclusions, and art. 14 (p-6c98ee97b849e4e100b44a4d) allows exclusion or authorisation on a quarterly basis for 2026; art. 11 (p-967d14de05f1eb335f367c4d) repeals the royal decree of 18 April 2024.","Cross-check 2026-12-08: PC 124 collective agreement of 15 October 2026 on flexi-jobs (pc124-cao-2026-10-15-flexi-jobs; deposited 15 October 2026, registered 5 November 2026 as no. 202768/CO/124; it replaces the agreement of 16 July 2026, no. 201194/CO/124, art. 9, p-e94e3231a2fd2049aec1685c) covers PC 124 employers, their manual workers and agency workers placed with them (art. 1, p-e14c380063eee24b2bc23893). It excludes flexi-job employment as a manual worker for works relating to the realisation of the construction on a temporary or mobile construction site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training; all other activities remain open to flexi-job contracts under the Act of 16 November 2015 (art. 3, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038). By way of exception, persons on a statutory or early retirement pension may be hired under a flexi-job contract for that site work if they meet the basic safety training conditions of art. 50bis (art. 4, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36, p-9e5fd1d257cf07c94ef1355c); the replaced July agreement instead required pensioners with at least five years of site experience in the last ten years as manual worker or self-employed (pc124-cao-2026-07-16-flexi-jobs art. 4, p-46efad7be354ad0785ae2117). Flexi-job workers get no sector meal vouchers (art. 5, p-7fba6b603f381e55e7e74f7c) and no sector subsistence-fund contributions or benefits, including loyalty and bad-weather stamps (art. 6, p-aa28c3572e19e38f7dad0588, p-81adee40570179287ab541c3); a union delegation must be informed of flexi-job use (art. 7, p-b8fbfff853629a0e54116226). The agreement runs from 1 July 2026 to 30 June 2027, and its exclusions lapse if no new agreement follows (art. 8, p-43803c41e23c3814476710f5, p-f1240f4a203a0decb3b246ad). The parties intend the exclusion to be taken into a royal decree under art. 2 of the 2015 Act and otherwise want the agreement made generally binding so that the labour inspectorate can enforce it (art. 2, p-2e2a59ea9e9e8f7313ec3eae, p-b58bca995ffbbcec12fc3f6e); neither such a royal decree nor a decree making the agreement generally binding was found in the archive. Whether the agreement binds employers outside the signatory organisations is not established. Current force not certified.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract (p-d52ffc4380a7d16e6c8ff861, p-a23911c037ba3c8ee0e6a138) and rsz-dmfa-flexi-scope (RSZ DmfA instructions 2026/4, p-bf42e845795e588c17b7dfc4, p-360445ae29d66f378a6bf956) confirm that from 1 July 2026 the flexi-job scheme is in principle open to the whole private and public sector, with general function exclusions for artistic functions and employment under the Act of 3 May 2024 (p-def10e3e03c60e253fc4498f). The RSZ list of whole or partial sector opt-outs names only PC 323, PC 320 (in part), PC 144, PC 145 (in part) and PC 143 (in part) (p-370723642dec6a3e1d4aba54); it does not name PC 124 and does not yet show the PC 121 exclusion from 1 January 2027, which is consistent with the archived royal decrees. Liantis (liantis-flexi-job-sector-exclusions, 2 October 2026, p-deb2cae32b43a721a85a259f) states that an exclusion agreed only in a sector CAO and not taken into the royal decree cannot be checked by RSZ, which will accept the flexi-job declaration, that the employer must in principle still observe the CAO, and that it is open whether the labour inspectorate would sanction an employer for breaching it; this leaves the binding effect of the PC 124 agreement of 15 October 2026 open, as stated above. The RSZ instructions also state that seniority and experience conditions in the sector cannot serve as criteria for a partial opt-out (p-b89e5a0d356db49b73c46d42), which bears on the five-years-of-site-experience condition of the replaced July 2026 PC 124 agreement; whether the October agreement's basic-safety-training condition is an RSZ-verifiable criterion is not established. Current force not certified. Re-checked 2026-12-08 against the re-captured Liantis page (p-deb2cae32b43a721a85a259f; the earlier passage ID no longer exists): the statements cited here still appear there.","Contradiction: liantis-flexi-job-sector-exclusions (guidance, 2 October 2026, p-deb2cae32b43a721a85a259f) describes the royal decree with new exclusions as applying 'vanaf 1 oktober 2026' and expected it to restrict PC 121 to pensioners, while the same page says exclusions take effect each year on 1 January; the archived royal decree of 29 November 2026 adds the PC 121 exclusion (except pensioners) from 1 January 2027 (flexi-job-scope-amendment-royal-decree-2026-11-29 arts. 1 and 2, p-1bd715d5b2304011c02794fe, p-392a583df0eace765e5fdd96). The royal decree governs; the Liantis date is not relied on. Re-checked 2026-12-08 against the re-captured page (p-deb2cae32b43a721a85a259f): 'vanaf 1 oktober 2026', the expected PC 121 restriction to pensioners and the yearly 1 January rule still appear there.","Cross-check 2026-12-08 (guidance, not law): rsz-dmfa-flexi-scope (p-db705241c5996aa45b0ad458) confirms the private-sector procedure: a request for exclusion or readmission must reach RSZ by 30 September, against acknowledgement of receipt, to be taken into the next royal decree, in force on 1 January of the following year; until 31 August 2026 a royal decree could turn partial authorisations into partial exclusions and keep existing exclusions; companies must address requests to their sector. The scope must be delimited by RSZ-verifiable criteria (joint committee or subcommittee, employer category, NACE code of the main activity, other criteria agreed with RSZ), and seniority or experience conditions, exceptional increases in work and recruitment difficulties are not admissible as partial opt-out exceptions (p-b89e5a0d356db49b73c46d42). A cap on flexi-job volume as a percentage of total working volume is available only to the welfare and health sector, including childcare (p-b89e5a0d356db49b73c46d42, p-911fa25ed8f1c1f0e3be4805). This matches flexi-job-act-2015-11-16 art. 2, §§ 5 and 8, and flexi-job-amendment-act-2026-06-28 art. 15 as described above. Current force not certified.","Cross-check 2026-12-08 (press releases, not law): news-pc121-flexi-exclusion-2026-10-02 (Council of Ministers, 2 October 2026, p-606a6ec3218f468a22a59a90) reports approval of a draft royal decree amending the royal decree of 30 August 2026 to exclude PC 121 (cleaning) from the flexi-job scope except for pensioners, at the request of PC 121 with a collective agreement, and names no other sector; this matches the published royal decree of 29 November 2026 (flexi-job-scope-amendment-royal-decree-2026-11-29) and gives no sign of a PC 124 exclusion. news-flexi-job-scope-2026-06-22 (Council of Ministers of 20 June 2026, p-f85f7a146ad51b701c895a7e, p-cab3707f2a4dbc3f0b087ef7) describes the draft that became the royal decree of 30 August 2026 as using the delegation, until 31 August 2026, to turn partial authorisations into partial exclusions and keep exclusions for the sectors that wished to keep their regime, with the other sectors of the former royal decree falling wholly within the scope; that matches flexi-job-amendment-act-2026-06-28 art. 15 as described above. The release names the former decree once as 'koninklijk besluit van 18 april 2026' and once as '18 april van 2024'; the act (art. 11) repeals the royal decree of 18 April 2024, so the 2026 date is taken as an error in the release. Both releases describe drafts submitted to the Council of State; the published royal decrees govern. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-09 (bill, committee reports and committee texts, not law; chamber-doc-56-1526-001-flexi-job-bill p-ed5aac4e523984cf21cfcf3f, p-d99833dcbb75025addd61029, p-a718d279b8f77ee535fd24bd; -003-flexi-job-report p-2af97736de32192b53971fae; -004-flexi-job-text-adopted p-d0d1b159fcc3347b7b683f91; -006-flexi-job-second-report p-a0746aaeafc03939e2577b16; -007-flexi-job-text-adopted p-0d0c07ede4097ab910a2c378): the government bill of 7 May 2026 already has the 17 articles and the article numbers of the Act of 28 June 2026. Amendments 1 to 4 were rejected, the text adopted in second reading is declared identical to the articles adopted in first reading (DOC 56 1526/004), and the Dutch text of 004 matches flexi-job-amendment-act-2026-06-28; the bill differs only editorially (e.g. '150 procent' for '150 %'). No bill reading differs in substance from the Act, and commencement is 1 July 2026 in bill art. 17, 004 art. 17 and Act art. 17 (p-0b37c0551110c6976e84df86). Only the preliminary draft annexed to the bill differs: it has arts. 1 to 15 with an art. 7/1 and a start date of 1 April 2026, so article numbers in the Council of State opinion are draft numbers (draft 7/1 = Act art. 8; draft 8 to 14 = Act arts. 9 to 15; draft 15 = Act arts. 16 and 17). Documents 56K1526/008 (amendment after report) and /009 (text adopted in plenary) are not archived; the published Act, not these Chamber documents, is the law. Current force not certified.","Cross-check 2026-12-09 (explanatory memorandum, Council of State opinion and committee reports, not law; chamber-doc-56-1526-001-flexi-job-bill p-c584dc9aaef3e48f1ac56a36, p-8bec07fbb74864c294ec48be, p-c0da2e9fab0f3cfdaaf96843; -003-flexi-job-report p-f6c72f086157f3c0955118e9, p-5d4d503818f6fe857cb9f32f): the memorandum reads art. 14 of the Act of 28 June 2026 (quarterly basis for 2026) as the yearly procedure with a request to RSZ by 30 June 2026 for a royal decree in force on 1 October 2026. This narrows the Liantis contradiction above: 'vanaf 1 oktober 2026' is the date the memorandum expected for a quarterly decree in 2026, not an error against the yearly 1 January rule. It does not settle the law: art. 14 itself (p-6c98ee97b849e4e100b44a4d) names neither 30 June nor 1 October, the Council of State's advice to state the derogation in the text was not followed, and the published royal decree of 29 November 2026 excludes PC 121 from 1 January 2027. The memorandum also reads 'het volgende kalenderjaar' in art. 2, § 8, 2° as the year following the request. The PC 124 agreements of 16 July and 15 October 2026 are both later than 30 June 2026; whether a PC 124 request reached RSZ by 30 September 2026 is not shown by any archived text, and unsettled. The Chamber documents do not mention construction or PC 124: the minister lists as confirmed opt-outs only PC 320, PC 323, Flemish childcare and agriculture and horticulture, and states that required diplomas, attestations or certificates and other norms keep applying to flexi-job workers. That statement of intent bears on the basic safety training of art. 50bis of the royal decree of 25 January 2001 but is no legal rule on PC 124. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This confirms by the Chamber's own statement what the first 2026-12-09 line above inferred from the Dutch text of 004 matching the Act, and replaces that line's statement that documents 56K1526/008 and /009 are not archived: both are now archived. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified.","The text of art. 2 between 1 January 2024 and 30 June 2026 is archived only through amending acts: the Programme Act of 22 December 2023 and the Act of 15 May 2024 (subcontracting-act-2024-05-15), art. 207 (p-e2f4b3dadc2c68ad4b4723c7), in force on 1 July 2024 (art. 208, p-89a011009ff85c12690b0f47). Art. 207 added a paragraph to § 2 on what total or partial authorisation or exclusion for the branch of § 2, first paragraph, 1°, means, and deleted the words \"van de bedrijfstakken\" in § 4, first paragraph, 1°. It did not change the procedure stated here. The Act of 28 June 2026 names an amendment by an Act of 14 January 2026 that is not archived; whether it touched the procedure stated here is unknown."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-136e34c3cd8291d12a62817d","quote":"par la loi du 5 décembre 1968, à l’exception de celles"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-136e34c3cd8291d12a62817d","quote":"bij in Ministerraad overlegd koninklijk besluit op unanieme"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-136e34c3cd8291d12a62817d","quote":"collectieve arbeidsovereenkomst hebben afgesloten op"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-609d1ce284838627f9fd2f6b","quote":"op 30 september aan de Rijksdienst voor sociale zeker-"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-609d1ce284838627f9fd2f6b","quote":"entre en vigueur le 1er janvier de l’année suivante.”;"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-9dac1c6ab9031ebf540c3b16","quote":"des données vérifiables par l’Office national de sécurité"},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-9dac1c6ab9031ebf540c3b16","quote":"een Fonds voor Bestaanszekerheid bevoegd is en waar-"},{"id":"e8","sourceId":"chamber-55-3697-016","passageId":"p-059090954e39b48ec5ed646a","quote":"op 1 januari van het volgende kalenderjaar;"},{"id":"e9","sourceId":"chamber-55-3697-016","passageId":"p-5082c6731aa72a61a5334151","quote":"partielle des secteurs est possible sur base trimestrielle."},{"id":"e10","sourceId":"chamber-55-3697-016","passageId":"p-004840144c13de2c4bedc28a","quote":"Ce chapitre entre en vigueur le 1er janvier 2024."},{"id":"e11","sourceId":"programme-act-2023-12-22","passageId":"p-05416488b34689daa62ab3c4","quote":"Voor wat betreft de bedrijfstakken die ressorteren onder de wet van 5 december 1968, met uitzondering van deze onder de bepalingen onder 1° tot en met 14° of paragraaf 2, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk toe te laten of opnieuw uit te sluiten of gedeeltelijk uit te sluiten."},{"id":"e12","sourceId":"programme-act-2023-12-22","passageId":"p-05416488b34689daa62ab3c4","quote":"De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité."},{"id":"e13","sourceId":"programme-act-2023-12-22","passageId":"p-05416488b34689daa62ab3c4","quote":"De vraag tot een toelating of uitsluiting moet uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt worden om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt."},{"id":"e14","sourceId":"programme-act-2023-12-22","passageId":"p-d260aad90dabe426d8b8aaa5","quote":"1° de afbakening van de bedrijfstakken gebeurt op basis van door de Rijksdienst voor sociale zekerheid controleerbare gegevens, zoals:\na) het paritair comité of subcomité;\nb) de hoofdactiviteiten die beantwoorden aan de omschrijving van NACE codes;\nc) de ondernemingen van een bedrijfstak waarvoor een Fonds voor Bestaanszekerheid bevoegd is en waarvoor de Rijksdienst voor sociale zekerheid een bijdrage int op basis van artikel 7 van de wet van 7 januari 1958"},{"id":"e15","sourceId":"programme-act-2023-12-22","passageId":"p-d260aad90dabe426d8b8aaa5","quote":"een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar;"},{"id":"e16","sourceId":"programme-act-2023-12-22","passageId":"p-80f36cd2ea2f1237dc3aaffc","quote":"Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis."},{"id":"e17","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"Dit hoofdstuk treedt in werking op 1 januari 2024."},{"id":"e18","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"Artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, vervangen bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de wet van 14 januari 2026, wordt vervangen als volgt:"},{"id":"e19","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e20","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten."},{"id":"e21","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Deze wet treedt in werking op 1 juli 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e17"],"note":"Programme Act of 22 December 2023, art. 194: the flexi-job chapter is in force from 1 January 2024. The partial annulment of art. 194 by the Constitutional Court concerns art. 183, 2° and 3°, and art. 184, not this procedure."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e18","e21"],"note":"Exclusive. The Act of 28 June 2026, arts. 5 and 17, replaces art. 2 of the Act of 16 November 2015 from 1 July 2026. A similar procedure to exclude or readmit flexi-jobs exists in the new art. 2."},"transitional":[{"text":"For the year 2024 authorisation or exclusion was possible on a quarterly basis (Programme Act of 22 December 2023, art. 193).","evidenceIds":["e16"]}],"verifiedOn":"2026-12-24"}}
```

## lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71

- inputSha256: `259c879ae16a7dda2d3bb2707540761111433df085aad875f01a565e2cbce0e8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-b5c78c37a7f6e849c665a572 (context), flemish-heritage-government-decree-2014/p-1c8418d57d659b261990bdb2 (cited), flemish-heritage-government-decree-2014/p-6edf155aba8b5f496e6a820b (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (cited), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (context), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (cited), flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (cited), flemish-heritage-government-decree-2014/p-5e6a61260ee2c3beed4d76ce (context), flemish-heritage-government-decree-2014/p-86a085268bce9be2faa47954 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71","kind":"financial","title":"Increased heritage premium of 60% for six categories of protected heritage","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"3° onderwijsgebouwen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw."},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging."},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9eab03632a41c60c0d8d7f41","versionId":"1497978","versionStart":"2025-01-01","quote":"28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert."},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;"},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;"},{"id":"e19","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6edf155aba8b5f496e6a820b","versionId":"1361427","versionStart":"2019-01-01","quote":"§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°."}],"actor":{"text":"Beneficiary of a heritage premium for property in one of the six listed categories","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Receives an increased heritage premium of 60% of the accepted cost estimate, excluding VAT, for the management of the property or for works or services to or in it.","evidenceIds":["e1"]},"conditions":[{"text":"The property falls in at least one of six alternative categories: (1) protected monuments intended for a recognised religion, but Roman Catholic buildings other than cathedrals only if a current church policy plan designates them for a use other than worship (valorisation, shared use, secondary use or a new use); (2) protected property owned by a municipality, autonomous municipal company, OCMW, welfare association or housing company that has a public function, unless its main use is commercial or another use that generates economic returns; a building intended for worship must also meet the conditions of category 1; (3) educational buildings, meaning property that is exempt from property tax (onroerende voorheffing) because of its educational use; (4) mills protected as a monument that are able to grind and are open to the public; (5) ZEN heritage as stated in an approved management plan, meaning protected property, heritage landscapes or independent parts of them that can have no decisive economic use or whose management generates none; (6) recognised open heritage, or heritage being developed into open heritage along the development path in the management plan.","evidenceIds":["e2","e3","e4","e5","e6","e7","e14","e15"]},{"text":"Public function in category 2 means open to the public or meant for common use, even if access is limited to one or more specific categories of persons. Zones accessible only to employees do not count.","evidenceIds":["e8"]},{"text":"For open heritage (category 6), article 11.2.11 adds conditions: heritage under development is recognised as open heritage within six years, starting on the day after the first application for an increased premium was filed; the location keeps meeting the recognition conditions for twelve years, starting on the day after that first application or, for heritage under development, from the recognition; and during those twelve years it is open at least fifty days and three hundred hours a year, unless different opening terms in the approved management plan apply (article 8.1.4, § 2, third paragraph).","evidenceIds":["e9","e16","e17","e18"]}],"exceptions":[{"text":"For a heritage premium via call, the call may set different premium percentages.","evidenceIds":["e10"]},{"text":"In case of force majeure and on a reasoned request, the agency can allow deviations from the six-year and twelve-year terms for open heritage.","evidenceIds":["e19"]}],"quantities":[{"text":"60% of the accepted cost estimate, excluding VAT.","evidenceIds":["e1"]},{"text":"Under the standard procedure, at most EUR 250,000, excluding VAT, of the accepted cost estimate counts. The minister may lower this maximum, but not below EUR 50,000, excluding VAT. Admissible applications filed before such a decision keep the earlier maximum.","evidenceIds":["e11","e12","e13"]}],"limitations":["Draft reading of archived Article 11.2.10. (Codex version 1497983; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","No ministerial decision that lowers the maximum cost estimate is archived, so the maximum now in use is UNKNOWN. The decrees behind the present versions of articles 11.2.10 and 11.2.27/2 are not archived, so the following is unverified (Codex Vlaanderen website, read on 24 December 2026). The version of article 11.2.10 from 1 January 2025 comes from article 5 of the decree of 26 January 2024, which replaced point 1° (religious buildings) and has no transitional rule for applications; how applications filed before 2025 are treated is UNKNOWN. The version of article 11.2.27/2 from 3 December 2026 comes from article 3 of the decree of 16 October 2026, which only deleted the words \"uiterlijk op 1 oktober\"; earlier calls could therefore already set different percentages.","Article 11.2.11 also provides for repayment if the open-heritage conditions are not met; that rule is not stated here. The difference in cost base between the two procedures is in lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f (standard procedure) and lk-e6478aad-e570-43d9-933f-c5af3f683152 (via call). Negative scenario: a protected town hall let mainly as a commercial venue is outside category 2. A school or training building without a property-tax exemption on the ground of its educational use is outside category 3.","Other limits are not stated here. The standard procedure has a ceiling of EUR 500,000 in accepted cost estimates over five consecutive years (article 11.2.14, lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60). Article 11.1.1 (p-23f7b6b1cba91cf89d82053b) excludes some property from all premiums, such as property owned by the Flemish government or a province, with a derogation for, among others, cathedrals and educational buildings. The tax-exemption rules for educational property were not read.","This record is not split, because it states one rate with alternative categories."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e14","e15","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.10, which holds the increased premium of 60%, and of the quoted definitions. The exception for calls that set different percentages is quoted from the version of Art. 11.2.27/2 from 3 December 2026; the earlier version is not archived, so whether a call could already set different percentages before that date is not proven here. An earlier version of Art. 11.2.10 may have applied before 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4

- inputSha256: `0f8da6104e02e0d82ec0e2bf3758c901916434a5fd3cd543e98a20bd115a1421`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b9c4db29fbf26b73d8432dc2 (context), flemish-vlarem-ii-1995/p-a9cfcd2b9dbb68fb6ec57196 (cited), flemish-vlarem-ii-1995/p-6d8a44666367ee5cf66ec5cf (context), flemish-vlarem-ii-1995/p-e061048d245091fd77265e80 (context), flemish-vlarem-ii-1995/p-d73e7686a3c03e67cd8bbc35 (cited), flemish-vlarem-ii-1995/p-fab6b9f990ac15ace468fe25 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4","kind":"obligation","title":"VLAREM II art. 6.8.3.1: installation, maintenance, repair and decommissioning of electrical switchgear containing fluorinated greenhouse gases, and recovery of those gases, may only be done by a technician recognised for electrical switchgear under VLAREL art. 6, 2°, g); a person enrolled in training may work under the supervision of such a technician, who bears full responsibility, for at most one year","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° terugwinning van gefluoreerde broeikasgassen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"ART 6.8.3.1. (vanaf 2016-09-05)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d73e7686a3c03e67cd8bbc35","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° terugwinning van gefluoreerde broeikasgassen."}],"actor":{"text":"Anyone working on electrical switchgear containing fluorinated greenhouse gases (for example SF6 switchgear).","evidenceIds":["e1"]},"action":{"text":"Have installation, maintenance, repair, decommissioning and gas recovery done only by a recognised switchgear technician.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 4.4.8.2 of VLAREM II (version from 5 September 2016) contains the same rule with the same exceptions, so the duty does not depend on which of the two articles applies.","evidenceIds":["e7"]}],"exceptions":[{"text":"A person who holds a proof of enrolment in training for the certificate, working under the supervision of a recognised technician who bears full responsibility, for at most one year from enrolment. The person shows the proof of enrolment when the competent supervisor asks for it. The exemption lapses when the person obtains the recognition as a switchgear technician.","evidenceIds":["e2","e6"]},{"text":"Manufacturing and repair at the manufacturer's sites.","evidenceIds":["e3"]}],"timing":[{"text":"Until 1 July 2017 the rule did not apply to the installation, maintenance, repair and decommissioning of any electrical switchgear containing fluorinated greenhouse gases, nor to the recovery of those gases from switchgear other than high-voltage switches (historical).","evidenceIds":["e4"]}],"limitations":["The example of SF6 is an interpretation; the passage says only 'gefluoreerde broeikasgassen'. Regulation (EU) 2024/573 and later VLAREL changes were not checked.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Art. 6.8.3.1 is in part 6 of VLAREM II (non-classified establishments) and art. 4.4.8.2 in part 4 (classified establishments). The archived text has no part headings, so this division is not proven by a quotation here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-07-01","evidenceIds":["e4","e5"],"note":"First day on which the whole rule applies. The archived version of art. 6.8.3.1 starts on 5 September 2016, but its last paragraph excluded most work until 1 July 2017. From 5 September 2016 the rule covered only the recovery of gases from high-voltage switches."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4

- inputSha256: `9e0867834a343c6523d20acd508ec71bc7aa949ddb0c551d1d8ee8534a89fe2a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f582f247c47f0d254b0b3104 (context), flemish-vlarebo-2007/p-52d56824866ccca2538ae2bf (cited), flemish-vlarebo-2007/p-fdb90dae1fefa34e92585ec3 (context), flemish-vlarebo-2007/p-a0b8ed593422cf191053c48a (context), flemish-vlarebo-2007/p-b9d241edad9e8043c87abc8e (cited), flemish-vlarebo-2007/p-6a4f99ba1f8518db6985d277 (cited), flemish-vlarebo-2007/p-32fe4d9f049133800344ea4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4","kind":"financial","title":"VLAREBO: PFAS descriptive investigation cumulative cap","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-52d56824866ccca2538ae2bf","versionId":"1520645","versionStart":"2025-02-01","quote":"Het gecumuleerde bedrag van de cofinanciering voor het beschrijvend bodemonderzoek voor dezelfde bodemverontreiniging, dat aan een begunstigde toegekend wordt, kan niet meer dan 300.000 euro bedragen."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b9d241edad9e8043c87abc8e","versionId":"1520639","versionStart":"2025-02-01","quote":"Binnen de perken van de beschikbare begrotingskredieten kan de administrateur-generaal van de OVAM op aanvraag cofinanciering toekennen aan de personen, vermeld in artikel 54/15/2, voor de uitvoering van het beschrijvend bodemonderzoek voor bodemverontreiniging met PFAS als gevolg van brandbestrijding of brandblusoefening als vermeld in artikel 54/15/3."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-6a4f99ba1f8518db6985d277","versionId":"1520641","versionStart":"2025-02-01","quote":"De exploitant, gebruiker of eigenaar van de grond waarop de bodemverontreiniging met PFAS als gevolg van brandbestrijding of brandblusoefening tot stand gekomen is, komt in aanmerking voor cofinanciering."}],"actor":{"text":"Beneficiary of cofinancing for a descriptive soil investigation of PFAS contamination caused by firefighting or fire-extinguishing exercises: the operator, user or owner of the land where that contamination arose (art. 54/15/2, which also excludes some of them).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Cumulative cofinancing for the descriptive soil investigation of the same contamination cannot exceed EUR 300,000. The cap concerns only the cofinancing that OVAM can grant under arts. 54/15/1 to 54/15/3 for PFAS contamination caused by firefighting or fire-extinguishing exercises.","evidenceIds":["e1","e2"]},"quantities":[{"text":"EUR 300,000 per beneficiary for the same contamination.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1520645. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 54/15/6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2023-12-22 p-2dd4a0f524dc17038098acf3 (context by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c)

```text
Art. 6. Artikel 5 treedt in werking op 1 januari 2024.
HOOFDSTUK 3. - Wijzigingen betreffende de inkomstenbelastingen
Afdeling 1. - Flexi-jobs
```

### programme-act-2023-12-22 p-32d6b265e3d95330cc2b1051 (cited by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c)

```text
Art. 7. In artikel 38 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 20 november 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, 29°, worden de woorden "voor prestaties door in artikel 2, § 1, eerste tot vijfde lid, van de voormelde wet bedoelde werknemers" ingevoegd tussen de woorden "de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken" en de woorden ", op voorwaarde dat ";
2° in paragraaf 1, eerste lid, 29°, worden de woorden "25 pct." vervangen door de woorden "28 pct.";
3° in paragraaf 1, eerste lid, wordt de bepaling onder 29° aangevuld met de zin:
"Wanneer de werknemer geen gepensioneerde is als bedoeld in artikel 3, 7°, van de voormelde wet van 16 november 2015, geldt deze vrijstelling evenwel slechts ten belope van 12.000 euro per belastbaar tijdperk;";
4° er wordt een paragraaf 5/1 ingevoegd, luidende:
" § 5/1. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling van toepassing maken op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, § 1, zesde tot achtste lid, en § 2, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken onder het toepassingsgebied van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling worden gebracht.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het eerste lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.".
```

### programme-act-2023-12-22 p-734088c120ae4ecd31272cce (context by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c, lk-61c3cedb-5334-49ef-b6d4-6223e6204843)

```text
Art. 8. In artikel 129/1, eerste lid, van hetzelfde Wetboek, ingevoegd bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de programmawet van 26 december 2022, worden de woorden "38, § 1, eerste lid, 9°, c, 14°, a, en 17°, " vervangen door de woorden "38, § 1, eerste lid, 9°, c, 14°, a, 17° en 29°, ".
```

### programme-act-2023-12-22 p-b1c8c255224d22acf1a5c3cc (context by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c, lk-61c3cedb-5334-49ef-b6d4-6223e6204843)

```text
Art. 10. In artikel 178, § 5, 1°, van hetzelfde Wetboek, vervangen bij de wet van 22 december 2009, worden de woorden "in artikel 38/1" vervangen door de woorden "in de artikelen 38, § 1, eerste lid, 29°, en 38/1".
```

### programme-act-2023-12-22 p-c0ba53a7668c085e2d24e8d8 (cited by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c, lk-61c3cedb-5334-49ef-b6d4-6223e6204843)

```text
Art. 11. Artikel 7, 1° en 2°, is van toepassing op de bezoldigingen die worden toegekend vanaf 1 januari 2024.
De artikelen 7, 3°, 8, 9 en 10 zijn van toepassing vanaf aanslagjaar 2025.
Afdeling 2. - Aanpassingen artikelen 54 en 344, § 2, WIB 92 ingevolge het SIAT-arrest
```

### programme-act-2023-12-22 p-aa1db1748652a53cb78cae56 (context by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c, lk-61c3cedb-5334-49ef-b6d4-6223e6204843)

```text
Art. 12. Artikel 54 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 26 december 2015, wordt als volgt vervangen:
"Art. 54. § 1. Interesten, in artikel 90, eerste lid, 11°, bedoelde vergoedingen, die worden betaald als compensatie voor deze intresten, retributies voor de concessie van het gebruik van uitvindingsoctrooien, fabricageprocédés en andere dergelijke rechten, of bezoldigingen voor prestaties of diensten, worden niet als beroepskosten aangemerkt indien zij rechtstreeks of onrechtstreeks worden betaald of toegekend aan een in artikel 227 bedoelde belastingplichtige of aan een buitenlandse inrichting waarmee de in België gevestigde belastingplichtige zich rechtstreeks of onrechtstreeks in een of andere band van wederzijdse afhankelijkheid bevindt en die krachtens de bepalingen van de wetgeving van het land waarin zij zijn gevestigd daar niet onderworpen zijn aan een inkomstenbelasting of voor die inkomsten in kwestie onderworpen zijn aan een belastingregeling dat aanzienlijk voordeliger is dan de regeling waaraan die inkomsten onderworpen zijn in België.
§ 2. Paragraaf 1 is niet van toepassing indien de belastingplichtige kan bewijzen dat de verrichting wordt verricht met een onderneming die onderworpen is aan een effectieve inkomstenbelasting die minstens gelijk is aan de helft van de inkomstenbelasting die verschuldigd zou zijn indien deze onderneming in België gevestigd zou zijn.
§ 3. Paragraaf 1 is niet van toepassing indien de belastingplichtige door elk bewijsmiddel, met uitzondering van een eed, aantoont dat de betaling deel uitmaakt van een authentieke verrichting in die zin dat ze is verricht om geldige zakelijke redenen die de economische realiteit weerspiegelen.".
```

### chamber-doc-56-1526-001-flexi-job-bill p-2077d3578aebf4e77d9fdc0e (context by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c)

```text
Artikel 38 Artikel 38
```

### chamber-doc-56-1526-001-flexi-job-bill p-edf6d67536fbd06108fb0f27 (cited by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c)

```text
§ 1. Vrijgesteld zijn : § 1. Vrijgesteld zijn :
(…) (…)
29° de bezoldigingen betaald of toegekend in uitvoering 29° de bezoldigingen betaald of toegekend in uitvoering
van de flexi-jobarbeidsovereenkomst als bedoeld in artikel van de flexi-jobarbeidsovereenkomst als bedoeld in artikel
3, 4°, van de wet van 16 november 2015 houdende 3, 4°, van de wet van 16 november 2015 houdende
diverse bepalingen inzake sociale zaken voor prestaties diverse bepalingen inzake sociale zaken voor prestaties
door in artikel 2, § 1, eerste tot vijfde lid, van de voormelde door in artikel 2, § 1, […] van de voormelde wet bedoelde
wet bedoelde werknemers, op voorwaarde dat deze werknemers, op voorwaarde dat deze daadwerkelijk zijn
daadwerkelijk zijn onderworpen aan de bijzondere onderworpen aan de bijzondere bijdrage van 28 pct.
bijdrage van 28 pct. bepaald in artikel 38, § 3sexdecies, bepaald in artikel 38, § 3sexdecies, van de wet van 29 juni
van de wet van 29 juni 1981 houdende de algemene 1981 houdende de algemene beginselen van de sociale
beginselen van de sociale zekerheid voor werknemers. zekerheid voor werknemers. Wanneer de werknemer
Wanneer de werknemer geen gepensioneerde is als geen gepensioneerde is als bedoeld in artikel 3, 7°, van
bedoeld in artikel 3, 7°, van de voormelde wet van 16 de voormelde wet van 16 november 2015, geldt deze
november 2015, geldt deze vrijstelling evenwel slechts ten vrijstelling evenwel slechts ten belope van 8.955 euro per
belope van 8.955 euro per belastbaar tijdperk; belastbaar tijdperk;
(…) (…)
§ 5/1. De Koning kan, bij een besluit vastgesteld na § 5/1. De in paragraaf 1, eerste lid, 29°, bedoelde
overleg in de Ministerraad, de in paragraaf 1, eerste lid, vrijstelling is niet van toepassing op de bezoldigingen
29°, bedoelde vrijstelling van toepassing maken op de voor prestaties door werknemers die bij toepassing
```

### chamber-doc-56-1526-001-flexi-job-bill p-05d861baf800c4be6ab41884 (context by lk-b6c4c059-f1b8-479f-add6-077d05fbe67c)

```text
bezoldigingen voor prestaties door werknemers die bij van artikel 2, §§ 2 tot 8, van de wet van 16 november
toepassing van artikel 2, § 1, zesde tot achtste lid, en § 2, 2015 houdende diverse bepalingen inzake sociale
van de wet van 16 november 2015 houdende diverse zaken uitgesloten zijn van de in hoofdstuk 2 van
bepalingen inzake sociale zaken onder het diezelfde wet bedoelde flexi-jobregeling en niet
toepassingsgebied van de in hoofdstuk 2 van diezelfde opnieuw toegelaten zijn.
wet bedoelde flexi-jobregeling worden gebracht.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
68 DOC 56 1526/001
De Koning zal bij de Kamer van volksvertegenwoordigers,
onmiddellijk indien ze in zitting is, zo niet bij de opening
van de eerstvolgende zitting, een wetsontwerp indienen
tot bekrachtiging van de in uitvoering van het eerste lid
genomen besluiten. Deze besluiten worden geacht geen
uitwerking te hebben gehad indien ze niet bij wet zijn
bekrachtigd binnen de twaalf maanden na de datum van
hun bekendmaking in het Belgisch Staatsblad.
(…) (…)
Hoofdstuk 4. - Wijzigingen van de wet van 16 november Hoofdstuk 4. - Wijzigingen van de wet van 16 november
2015 houdende diverse bepalingen inzake sociale zaken 2015 houdende diverse bepalingen inzake sociale zaken
```

### programme-act-2023-12-22 p-ebda1d4317709782a200a747 (cited by lk-61c3cedb-5334-49ef-b6d4-6223e6204843)

```text
Art. 9. Artikel 171/1 van hetzelfde Wetboek, ingevoegd bij de wet van 26 december 2015 en opgeheven bij de wet van 25 december 2016, wordt hersteld als volgt:
"Art. 171/1. Artikel 171 is niet van toepassing op de bezoldigingen die worden betaald of toegekend in uitvoering van de flexi-jobarbeidsovereenkomst als bedoeld in artikel 3, 4°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken maar die niet worden vrijgesteld bij toepassing van artikel 38, § 1, eerste lid, 29°, omwille van het overschrijden van het in diezelfde bepaling vermelde maximumbedrag.".
```

### circular-2026-c-40-overtime-road-rail-works p-596e6752503f43ff94af052a (context by lk-61c3cedb-5334-49ef-b6d4-6223e6204843)

```text
3. In de mate dat
17. Concreet betekent dit dat de verhoging van het plafond van 180 (8) naar 280 uren enkel wordt toegestaan in de mate dat er ook overuren werden gepresteerd die recht geven op een wettelijke overwerktoeslag en die daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(8) Als bedoeld in art. 154bis, derde lid en vierde lid, eerste streepje, WIB 92.
18. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
19. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
20. Een volledige verhoging van het plafond van 180 naar 280 uren is enkel mogelijk indien de werknemer ten minste 100 overuren zou hebben gepresteerd die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
21. Dus niet alle overuren moeten bij de uitvoering van dergelijke wegenwerken of spoorwegwerken zijn gepresteerd.
22. De toepassingsvoorwaarden voor de belastingvermindering worden immers beoordeeld per werknemer, in voorkomend geval over meerdere werkgevers heen. Het feit dat een werknemer van werkgever of sector verandert tijdens een belastbaar tijdperk mag niet beletten dat het overwerk dat hij/zij effectief heeft gepresteerd bij de uitvoering van dergelijke wegenwerken of spoorwegwerken in aanmerking zou komen voor de verhoging van het plafond.
Voorbeelden
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 200 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebuikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 250 overuren van de in totaal 270 gepresteerde overuren. Dit maximum van 250 overuren is als volgt vastgesteld: van de 200 overuren bij werkgever A komen er slechts 180 in aanmerking (200 overuren > begrenzing van 180 overuren), terwijl de 70 overuren bij werkgever B volledig meetellen (180 + 70 overuren < begrenzing van 280 overuren).
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 120 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebruikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 320 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: de 120 overuren bij werkgever A tellen volledig mee (120 overuren < begrenzing van 180 overuren), terwijl de 200 overuren bij werkgever B moeten worden beperkt tot 160 overuren (120 + 200 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-0aed704a21af0181cc9f28b5 (cited by lk-61c3cedb-5334-49ef-b6d4-6223e6204843)

```text
4. Inkomstenjaar 2024, aanslagjaar 2025
23. Voor het inkomstenjaar 2024, aanslagjaar 2025, gaat die verhoging evenwel pas in vanaf 01.06.2024.
24. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
Voorbeeld
Een werknemer is in 2024 tewerkgesteld bij een werkgever die hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
Deze werknemer kan voor het belastbaar tijdperk 2024 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 350 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: enkel de 103 en de 2 overuren komen in beginsel in aanmerking voor de verhoging naar 280 overuren, de 75, 80 en 90 overuren worden beperkt tot 180 overuren (245 overuren > begrenzing van 180 overuren), en vervolgens worden de 105 overuren beperkt tot 100 overuren (180 en 105 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-649b141c8c5c9cf338028392 (context by lk-61c3cedb-5334-49ef-b6d4-6223e6204843)

```text
5. Onderaannemers
25. Eén van de voorwaarden voor de verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is dat het moet gaan om werkgevers voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken.
26. Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt. Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer. Aangezien de hoofdaannemer aansprakelijk is voor al zijn aangestelde onderaannemers werkt deze verplichting dan ook door naar die onderaannemers (onrechtstreekse verplichting). Kortom, om te kunnen voldoen aan deze voorwaarde, moet er op de onderaannemer rechtstreeks of onrechtstreeks een door de overheid opgelegde verplichting rusten om in het weekend, op feestdagen of 's nachts te werken.
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### presence-registration-act-2013-12-08 p-542d885a357180b4099052f8 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Art. 13. In dezelfde afdeling 4 wordt een artikel 31octies ingevoegd luidende :
"Art. 31octies. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### chamber-doc-53-3053-001 p-6c74bc426594fc00257ceb62 (context by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573)

```text
sonnes qui sollicitent ces indépendants doivent leur four- moeten de personen die op deze zelfstandigen een
nir des moyens d’enregistrement compatibles. Il s’agit, beroep doen hen compatibele registratiemiddelen be-
selon le cas, du maître d’œuvre chargé de l’exécution, zorgen. Het gaat hier, al naargelang het geval, om de
de l’entrepreneur ou du sous-traitant, qui a conclu un bouwdirectie belast met de uitvoering, de aannemer
contrat avec cet indépendant. of de onderaannemer die met deze zelfstandige een
overeenkomst heeft gesloten.
Lorsque d ’autres personnes que les personnes Wanneer ook andere personen dan de voormelde
mentionnées ci-dessus sont obligées d’enregistrer leur verplicht worden om hun aanwezigheid te registreren,
présence, la personne qui doit leur fournir le moyen zal de persoon die hen de registratiemiddelen moet
d’enregistrement sera désignée par arrêté royal délibéré bezorgen worden aangeduid bij in Ministerraad overlegd
en Conseil des ministres. Un même arrêté fixera les koninklijk besluit. Bij eenzelfde besluit worden de regels
règles de compatibilité avec le système. inzake de compatibiliteit met het systeem vastgesteld.
```

### chamber-doc-53-3053-001 p-85c2dba64e4410dc3f6f2e86 (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Article 12 Artikel 12
L’article 31septies énumère un certain nombre de Artikel 31septies somt een aantal rechten op voor de
droits pour les inspecteurs sociaux et les institutions de sociale inspecteurs en instellingen voor sociale zeker-
sécurité sociale. Étant donné que les données qui sont heid. Aangezien de gegevens die opgenomen zijn in het
reprises dans le système d’enregistrement sont des registratiesysteem persoonsgegevens zijn, is het van
données personnelles, il est important que la possibilité belang dat de mogelijkheid voor de sociaal inspecteurs
pour les inspecteurs sociaux de consulter ces données, om deze gegevens te raadplegen, uit te wisselen en te
de les échanger et de les utiliser soit reprise dans la loi gebruiken in de wet zelf wordt opgenomen. Uiteraard
même. Ce droit est bien sûr lié aux missions qu’ils ont is dit recht gebonden aan de opdrachten die zij hebben
lors de l’exercice de leur fonction en tant que fonction- bij de uitoefening van hun functie als met het toezicht
naire chargé de la surveillance. En outre, l’échange de belaste ambtenaar. Daarnaast wordt eveneens voor-
données avec des services d’inspection étrangers est zien in de uitwisseling van gegevens met buitenlandse
également prévu. inspectiediensten.
La consultation des données par les personnes De consultatie van de gegevens door personen die
impliquées dans les activités sur le chantier sera réglée betrokken zijn bij de activiteiten op de bouwplaats zal
par arrêté délibéré en Conseil des ministres. Chaque geregeld worden bij in Ministerraad overlegd besluit.
acteur doit en effet pouvoir avoir accès aux données Elke actor moet immers toegang hebben tot gegevens
qui sont importantes pour lui permettre de respecter die van belang zijn voor de uitvoering van zijn eigen
ses propres obligations. verplichtingen.
D’une part, les personnes mentionnées à l’article Enerzijds moeten de personen zoals opgesomd in
```

### chamber-doc-53-3053-001 p-c9ca07d7a9c79f450a1c3afc (cited by lk-c7640fe4-8760-4828-99d5-7bf07ce39fd8, lk-507fbf9d-acac-47e7-a222-9f87a936a573, lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
31bis, § 1er, alinéa premier, doivent avoir accès aux artikel 31bis, § 1, eerste lid toegang hebben tot de gege-
données qui sont importantes pour l’exécution de leurs vens die van belang zijn voor de uitvoering van hun eigen
propres obligations concernant l’enregistrement de verplichtingen betreffende de aanwezigheidsregistratie.
présence.
D’autre part, est fourni au maître d’ouvrage, au Anderzijds wordt aan de opdrachtgever, de bouwdi-
maître d’oeuvre exécution, au maître d’oeuvre contrôle rectie belast met de uitvoering, de bouwdirectie belast
de l’exécution et au coordinateur-réalisation, un accès met de controle op de uitvoering en de coördinator-
aux données concernant les présences et certaines verwezenlijking toegang verleend tot de gegevens
coordonnées des autres intervenants au chantier, pour betreffende de aanwezigheid en betreffende bepaalde
exercer leurs missions concernant l’organisation de la coördinaten van de andere personen die tussenkomen
coordination et de la collaboration en matière de sécurité op de bouwplaats, opdat zij hun opdrachten betreffende
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
20 DOC 53 3053/001
et de santé entre les différents intervenants au chantier de organisatie van de coördinatie en de samenwerking
ou concernant le contrôle du respect des mesures de inzake veiligheid en gezondheid tussen de verschillende
sécurité et de santé applicables sur le chantier. Pour partijen die tussenkomen op de bouwplaats of hun op-
l’exercice de leur fonction en matière de sécurité, drachten betreffende het toezicht op de naleving van
ces personnes ont besoin de pouvoir identifier très de maatregelen inzake veiligheid en gezondheid van
rapidement et très précisément par exemple pour quel toepassing op de bouwplaats zouden kunnen uitvoeren.
employeur travaille tel travailleur ne respectant pas les Om hun functie inzake veiligheid te kunnen uitoefenen,
```

### chamber-doc-53-3053-001 p-6eddf8dc2ad33f508b1def90 (cited by lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
mesures de sécurité ou quel entrepreneur est présent moeten deze personen bijvoorbeeld zeer snel en zeer
sur le chantier. precies kunnen bepalen voor welke werkgever een
bepaalde werknemer, die de veiligheidsmaatregelen
niet naleeft, werkt of welke aannemer aanwezig is op
de bouwplaats.
```

### chamber-doc-53-3053-001 p-515e119f883aea33f7932606 (context by lk-1c4d7244-9aba-4fb7-a00a-7e3c5549fad5)

```text
Article 13 Artikel 13
En application de l’article 19 de la loi du 24 juil- In toepassing van artikel 19 van de wet van
let 1987 sur le travail temporaire, le travail intérimaire 24 juli 1987 betreffende de tijdelijke arbeid, de uitzend-
et la mise de travailleurs à la disposition d’utilisateurs, arbeid en het ter beschikking stellen van werknemers
les obligations qui sont d’application au lieu de travail ten behoeve van gebruikers, worden de verplichtingen
et qui ont trait entre autres à la sécurité et la santé des die van toepassing zijn op de arbeidsplaats en die onder
intérimaires sont mises à charge de l’utilisateur, de sorte meer betrekking hebben op de veiligheid en de gezond-
que les obligations en lien avec l’enregistremenht des heid van de uitzendkrachten ten laste gelegd van de
présences doivent aussi être à charge de l’utilisateur. gebruiker, zodat ook de verplichtingen in verband de
L’article proposé a uniquement pour objectif d’affirmer aanwezigheidsregistratie moeten ten laste zijn van de
ce principe. Dès lors les obligations relatives à l’enre- gebruiker. Het voorgestelde artikel heeft enkel tot doel
gistrement de présence sont donc des obligations de dit principe te bevestigen. De verplichtingen in verband
l’utilisateur et non pas du bureau de travail intérimaire. met de aanwezigheidsregistratie zijn dus verplichtingen
van de gebruiker en niet van het uitzendbureau.
```

### pc124-deposit-notice-2026-04-01 p-ed1aea246f83e2481c787390 (context by lk-63c6d09a-539b-4bd8-9a2a-add099d6575c, lk-03a36d4d-7375-4bf5-8285-e61047eea7a4)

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
Belgisch Staatsblad
Inhoudstafel van 1 april 2026
Numac : 2026200879
2026200879
```

### pc124-deposit-notice-2026-04-01 p-acc3cc21040ffcb18262bd3c (cited by lk-63c6d09a-539b-4bd8-9a2a-add099d6575c, lk-03a36d4d-7375-4bf5-8285-e61047eea7a4)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Recht op tijdskrediet, loopbaanvermindering en landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- vervanging van overeenkomst nummer 194549 van 08/07/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198440/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide werknemers en werknemers met ernstige lichamelijke problemen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198441/CO/1490100.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Landingsbanen 2028-2029
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
```

### pc124-deposit-notice-2026-04-01 p-e29fc59123ca0e308ec90a5c (context by lk-63c6d09a-539b-4bd8-9a2a-add099d6575c, lk-03a36d4d-7375-4bf5-8285-e61047eea7a4)

```text
- registratienummer : 198442/CO/1090000.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Landingsbanen 2026-2027
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198443/CO/1090000.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- niet van toepassing op :
- hoofdstukken II en III: ondernemingen die tenten vervaardigen, behandelen, herstellen, onderhouden, verhuren, plaatsen of er handel in drijven
- onderwerp : Maaltijdcheques
- vervanging van overeenkomst nummer 184851 van 24/11/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 198444/CO/1090000.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Sectorale anciënniteits- en loopbaanverlof
- vervanging van overeenkomst nummer 187390 van 18/04/2024
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 198445/CO/1090000.
```

### pc124-deposit-notice-2026-04-01 p-ae128e204eef00d406019586 (context by lk-63c6d09a-539b-4bd8-9a2a-add099d6575c, lk-03a36d4d-7375-4bf5-8285-e61047eea7a4)

```text
- registratienummer : 198491/CO/2250100.
PARITAIR SUBCOMITE VOOR DE BEDIENDEN VAN DE INRICHTINGEN VAN HET GESUBSIDIEERD VRIJ ONDERWIJS VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 02/03/2026, neergelegd op 03/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- Inrichtingen van het gesubsidieerd vrij onderwijs waarvan de maatschappelijke zetel gevestigd is in het Vlaams Gewest, en inrichtingen gesubsidieerd door de Vlaamse Gemeenschap, waarvan de maatschappelijke zetel in het Brussel Hoofdstedelijk Gewest gevestigd is en die bij de Rijksdienst voor Sociale Zekerheid ingeschreven zijn op de Nederlandse taalrol
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige mindervalide werknemers en werknemers met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 198492/CO/2250100.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- niet van toepassing op :
- Handel in bier en drinkwaters en technische functies in de slagerij, spekslagerij en penserij
- onderwerp : Lonen
- vervanging van overeenkomst nummer 191692 van 15/01/2025
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 198493/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Maaltijdcheques
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### pc124-deposit-notice-2026-04-01 p-83cc8f26ed3a0eb4a76c103f (cited by lk-63c6d09a-539b-4bd8-9a2a-add099d6575c, lk-03a36d4d-7375-4bf5-8285-e61047eea7a4)

```text
- registratienummer : 198494/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Gebruik van de responsabiliseringsbijdrage
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 198495/CO/1190000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978
- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten
- wijziging van overeenkomst nummer 156421 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198496/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Wijziging en verlenging van de cao's over tewerkstelling en opleidingen het sectoraal outplacement
- wijziging van overeenkomst nummer 176761 van 17/11/2022
- verlenging van overeenkomst nummer 176761 van 17/11/2022
- wijziging van overeenkomst nummer 181690 van 26/06/2023
```

### pc124-deposit-notice-2026-04-01 p-47f8677e9bf403c017b835b9 (cited by lk-63c6d09a-539b-4bd8-9a2a-add099d6575c, lk-03a36d4d-7375-4bf5-8285-e61047eea7a4)

```text
- verlenging van overeenkomst nummer 181690 van 26/06/2023
- wijziging van overeenkomst nummer 181689 van 26/06/2023
- verlenging van overeenkomst nummer 181689 van 26/06/2023
- wijziging van overeenkomst nummer 181722 van 26/06/2023
- verlenging van overeenkomst nummer 181722 van 26/06/2023
- wijziging van overeenkomst nummer 181720 van 26/06/2023
- verlenging van overeenkomst nummer 181720 van 26/06/2023
- wijziging van overeenkomst nummer 183902 van 14/09/2023
- verlenging van overeenkomst nummer 183902 van 14/09/2023
- geldigheidsduur : van 01/04/2026 tot 31/12/2026
- registratienummer : 198497/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Toekenning aan sommige oudere arbeiders van een aanvullende vergoeding
- vervanging van overeenkomst nummer 197250 van 11/12/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2026
- registratienummer : 198498/CO/1240000.
PARITAIR SUBCOMITE VOOR DE ERKENDE MAATSCHAPPIJEN VOOR SOCIALE HUISVESTING VAN HET WAALSE GEWEST
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 10/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-63c6d09a-539b-4bd8-9a2a-add099d6575c)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-63c6d09a-539b-4bd8-9a2a-add099d6575c)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-deposit-notice-2026-04-01 p-c250e476cea0fc7eca282abc (context by lk-03a36d4d-7375-4bf5-8285-e61047eea7a4)

```text
- met inbegrip van het directiepersoneel en de kaders
- onderwerp : Minimale toekenning en verhoging van de maaltijdcheques met 2 euro
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198499/CO/3390200.
PARITAIR SUBCOMITE VOOR DE SOCIO-CULTURELE SECTOR VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- werkgevers en werknemers die onder het toepassingsgebied vallen van volgende cao's: cao van 26 februari 2026 inzake de toekenning van een eindejaarspremie, cao van 26 februari 2026 betreffende de toekenning van een eindejaarspremie in de basiseducatie en cao van 26 februari 2026 inzake vastlegging van de arbeidsvoorwaarden in de Nederlandstalige organisaties voor socioprofessionele inschakeling in Brussel
- onderwerp : Fietsmobiliteit
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 198500/CO/3290100.
PARITAIR COMITE VOOR HET TUINBOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- gelegenheidswerknemers
- niet van toepassing op :
- ondernemingen waarvan de hoofdactiviteit bestaat uit het aanleggen en onderhouden van parken en tuinen
- onderwerp : vaststelling van de loon- en arbeidsvoorwaarden voor gelegenheidswerknemers
- vervanging van overeenkomst nummer 191510 van 17/12/2024
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
```

### rsz-catena-chain-declaration-faq p-d82cab9b44277444b636d4dc (context by lk-5ece8534-1b73-41a0-90b6-c92fa25ea447, lk-503aa3b4-e817-4846-ab7d-fac9109ed463, lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb, lk-2eab085c-b0dd-4224-921e-5f177ab0b614)

```text
Moeten werken in opdracht van een natuurlijke persoon voor privédoeleinden gemeld worden?
Ja. Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren. De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969, d.w.z. hij moet geen inhoudingen toepassen t.a.v. zijn aannemer.
Moeten werken uitgevoerd in opdracht van een Belgische onderneming zonder ondernemingsnummer aangegeven worden?
Ja. Werken in opdracht van een Belgische onderneming zonder Belgisch ondernemingsnummer moeten ook aangegeven worden door de aannemer. Deze aannemer moet de gegevens van de onderneming manueel invoeren.
Moeten onderaannemers zonder personeel gemeld worden?
Ja. Als de onderaannemer werken uitvoert die onder het toepassingsgebied vallen, dan maakt het niet uit of hij al dan niet personeel tewerkstelt dat onderworpen is aan de sociale zekerheid.
```

### rsz-catena-chain-declaration-faq p-1955a1c739da6f80118266e8 (cited by lk-5ece8534-1b73-41a0-90b6-c92fa25ea447, lk-503aa3b4-e817-4846-ab7d-fac9109ed463, lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb, lk-2eab085c-b0dd-4224-921e-5f177ab0b614)

```text
Tijdelijke oplossing voor (tijdelijke) maatschappen
Waarom bieden we een tijdelijke oplossing voor (tijdelijke) maatschappen aan?
Na een aantal technische aanpassingen aan de onlinedienst ‘Check in at work’ werd onze aandacht gevestigd op de moeilijkheden waarmee (tijdelijke) maatschappen sindsdien kampen.
Om hieraan tegemoet te komen stellen wij een tijdelijke oplossing voor die de impact van deze wijzigingen verzacht tot 1 april 2027.
Voor werken in onroerende staat en de levering van stortklaar beton zal er namelijk vanaf 1 april 2027 gebruikgemaakt worden van de onlinediensten ‘Catena’ voor de ketenaangifte en ‘Check in and out at work’ voor aanwezigheidsregistratie. Deze tijdelijke oplossing zal dan niet langer nodig zijn.
Wat houdt de tijdelijke oplossing voor (tijdelijke) maatschappen precies in?
In de onlinedienst ‘Aangifte van werken’ kan de (tijdelijke) maatschap op de aangifte vervangen worden door een andere onderneming die deel uitmaakt van de (tijdelijke) maatschap. Deze wijziging moet aangevraagd worden bij de directie Financiële Analyse en Contractanten (FINACO) van de Rijksdienst voor Sociale Zekerheid (RSZ) via e-mail naar finaco@onssrszlss.fgov.be.
Hierbij moet duidelijk de volgende informatie worden meegegeven:
het aangiftenummer waarvoor de wijziging dient te gebeuren,
het ondernemingsnummer van de (tijdelijke) maatschap dat vervangen moet worden, en
het ondernemingsnummer waardoor de tijdelijke maatschap wordt vervangen.
Gelieve meerdere wijzigingen zoveel mogelijk te bundelen en samen, in één aanvraag, door te geven in een overzichtelijke lijst om de administratieve opvolging te vereenvoudigen.
De RSZ zal manueel enkel de wijzigingen doorvoeren die werden aangevraagd. Op deze manier geven ondernemingen zelf de toestemming, met instemming van alle maten die tot de (tijdelijke) maatschap behoren, om de wijziging door te voeren en bepalen zij zelf aan welke maat de toegang verleend wordt. Bovendien kunnen ondernemingen altijd zelf beslissen welke werkmethode ze gebruiken.
Het uitvoeren van de wijziging op de aangifte zal steeds worden vergezeld van een opmerking die verwijst naar deze tijdelijke oplossing. Na het uitvoeren van de aangevraagde wijzigingen zal de aanvrager steeds een bevestiging via e-mail ontvangen.
Alle aangevraagde wijzigingen worden door de directie FINACO bijgehouden, zodat ze vanaf 1 april 2027 weer ongedaan gemaakt kunnen worden in Catena.
Wat zijn de gevolgen van deze tijdelijke oplossing?
Bij de vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ behoudt de (tijdelijke) maatschap de eigen juridische verplichtingen en verantwoordelijkheden. De vervangende onderneming zal deze niet overnemen. Deze vervanging is namelijk enkel technisch van aard. Ze heeft als doel om een onderneming die deel uitmaakt van een (tijdelijke) maatschap, eenvoudiger toegang te geven tot de geregistreerde gegevens in ‘Check in at work’ van die (tijdelijke) maatschap, totdat er kan overgeschakeld worden naar een duurzame oplossing in de nieuwe onlinediensten.
De vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ heeft als gevolg dat (indien van toepassing) nieuwe aanwezigheidsregistraties op het ondernemingsnummer van de (tijdelijke) maatschap die werd vervangen, anomalieën genereren. Het blijft echter van belang om de aanwezigheidsregistraties correct uit te voeren.
Wat zijn de verschillende mogelijkheden?
De (tijdelijke) maatschap vervangen door de technische aangever
```

### rsz-catena-chain-declaration-faq p-4a3ab7931c8e01bcc510ce21 (cited by lk-5ece8534-1b73-41a0-90b6-c92fa25ea447, lk-503aa3b4-e817-4846-ab7d-fac9109ed463, lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb, lk-2eab085c-b0dd-4224-921e-5f177ab0b614)

```text
De vervangende onderneming heeft toegang tot alle geregistreerde gegevens binnen de onderaannemingsketen van de (tijdelijke) maatschap.
Enkel de onderneming die de (tijdelijke) maatschap tijdelijk vervangt op de aangifte kan de geregistreerde gegevens raadplegen. De andere maten hebben zo dus ook geen toegang tot de geregistreerde gegevens van de (tijdelijke) maatschap.
De (tijdelijke) maatschap vervangen, niet door de technische aangever, maar door een andere onderneming die deel uitmaakt van de (tijdelijke) maatschap
De vervangende onderneming heeft toegang tot de geregistreerde gegevens binnen de onderaannemingsketen van de (tijdelijke) maatschap in ‘Check in at work’, maar niet tot de ketenaangifte in ‘Aangifte van werken’.
De technische aangever behoudt de toegang tot de ketenaangifte in ‘Aangifte van werken’, maar heeft geen toegang tot de geregistreerde gegevens binnen de onderaannemingsketen in ‘Check in at work’.
Geen enkele wijziging aanvragen en de huidige situatie behouden
Het blijft mogelijk om zonder de tijdelijke wijzigingen die hierboven worden voorgesteld de toegang tot de geregistreerde gegevens van een (tijdelijke) maatschap te behouden. In dit geval dient een maat van de (tijdelijke) maatschap zich aan te melden met het ondernemingsnummer van de (tijdelijke) maatschap om toegang te krijgen tot deze gegevens.
De wettelijk vertegenwoordiger van de (tijdelijke) maatschap kan de toegang aan andere maten verlenen via het toegangsbeheer van de sociale zekerheid.
Wie deze werkmethode verkiest, dient simpelweg geen aanvraag tot wijziging van de aangifte in bij de RSZ.
Wat moet er gebeuren bij een nieuwe aangifte?
Als u het contract in de onlinedienst ‘Aangifte van werken’ opstelt, kunt u kiezen voor een van de drie hierboven vermelde voorstellen die van toepassing zullen blijven tot 1 april 2027.
Als u kiest voor het eerste of tweede voorstel, dan moet u zowel de RSZ daarvan op de hoogte brengen (via e-mail naar finaco@onssrszlss.fgov.be), alsook de volgende specifieke referentie in het opmerkingenveld toevoegen:
“Tijdelijke oplossing TM: XXXX.XXX.XXX (TM) vervangen door XXXX.XXX.XXX”, of
“Solution temporaire SM : XXXX.XXX.XXX (SM) remplacée par XXXX.XXX.XXX”
```

### rsz-catena-chain-declaration-faq p-268d685b2d06722fbc3dde8a (context by lk-5ece8534-1b73-41a0-90b6-c92fa25ea447)

```text
Aangifte van werken
```

### rsz-catena-chain-declaration-faq p-c1c796e0317a5ad8f77d655e (context by lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb, lk-2eab085c-b0dd-4224-921e-5f177ab0b614)

```text
Contract van onbepaalde duur zonder onderaannemer, jaarlijkse schatting van €25.000 ➔ het drempelbedrag wordt niet bereikt, dus aangifte is niet verplicht;
Contract van onbepaalde duur met onderaannemer, jaarlijkse schatting van €25.000 ➔ het drempelbedrag is bereikt, dus een verklaring is verplicht;
3-jarig contract van bepaalde duur zonder onderaannemer, totale contractwaarde €40.000 ➔ het drempelbedrag is bereikt, dus een verklaring is verplicht.
2 maanden contract van bepaalde duur met twee onderaannemers, totale waarde van het contract is 600 euro ➔ het drempelbedrag is bereikt, dus aangifte is verplicht.
Wanneer moet de bouwpromotor de werken melden?
De bouwpromotor moet de werken melden wanneer hij met de aannemer gelijkgesteld is. Lees aandachtig de interpretatie van §7 alinea 5 a, b, c van art. 30bis van de wet van 27 juni 1969 .pdf - Nieuw venster.
Hoe zit het met buitenlandse aannemers en buitenlandse onderaannemers of werven in het buitenland?
Buitenlandse onderneming
Voor een buitenlandse onderneming die werken uitvoert in België gelden dezelfde regels als voor een Belgisch bedrijf: zij moet ook een werkmelding uitvoeren.
Om werkmeldingen uit te voeren, hebben ook buitenlandse ondernemingen een Belgisch ondernemingsnummer nodig. Buitenlandse firma's die er nog geen hebben, kunnen dit aanvinken in de aangifte. Ze krijgen dan automatisch op het scherm een aanvraagformulier dat ze moeten invullen. De RSZ (initiator van het Belgische ondernemingsnummer) behandelt die aanvraag en kent een nummer toe. Na het toekennen van het ondernemingsnummer kan de buitenlandse ondernemer overgaan tot het melden van de werken.
Buitenlandse onderaannemers
Buitenlandse onderaannemers die de bedoelde werken uitvoeren, moeten ook via de elektronische werfmelding aangegeven worden. Voor Belgische onderaannemers is de invoering van hun ondernemingsnummer verplicht. Voor buitenlandse onderaannemers kan de aangifte gedaan worden met of zonder Belgisch ondernemingsnummer.
Als u aangifte doet zonder Belgisch ondernemingsnummer, dan kunt u het intracommunautair btw-nummer invoeren voor ondernemingen gevestigd in de lidstaten van de EU, en het identificatienummer van het land van oorsprong invoeren voor ondernemingen gevestigd in landen die geen lid zijn van de EU.
Als de buitenlandse onderaannemer niet over een intracommunautair btw-nummer beschikt, moeten alle verplichte gegevens in de elektronische werfmelding ingevoerd worden.
Werf in het buitenland
Werken in het buitenland moeten niet gemeld worden aan de Belgische sociale zekerheid, maar eventueel aan de bevoegde instanties van het betrokken land.
```

### rsz-catena-chain-declaration-faq p-d18a234b5f012e7a559b194f (cited by lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb, lk-2eab085c-b0dd-4224-921e-5f177ab0b614)

```text
Hoe de werken melden?
Wanneer moet een contract gemeld worden?
Onder "contract" wordt verstaan een mondelinge of schriftelijke verbintenis waarmee de aannemer zich tegen een bepaalde prijs ertoe verbindt om werken in naam en voor rekening van een opdrachtgever uit te voeren. Het is op dit contractueel niveau dat de werkmelding moet gebeuren en het komt aan deze aannemer toe om het contract en alle onderaannemers die in het kader van dit contract optreden of zullen optreden, te melden.
Een ander type van contract is een mondelinge of schriftelijke overeenkomst waarmee een aannemer zich tegen een bepaalde prijs ertoe verbindt om werken, een deel van een werk uit te voeren voor rekening van een andere aannemer. Dit type van contract wordt aangegeven via de melding van de onderaannemers en de reproductie van de keten van de relaties tussen de optredende partijen.
Het contract kan betrekking hebben op diverse tussenkomsten (van geviseerde werken) gedurende een periode en volgens een periodiciteit die in het contract zijn omschreven.
Langs welke weg (welk kanaal) kan een aangifte 30bis of 30ter gebeuren?
De aangifte van de werken en de onderaannemers moeten, in toepassing van de artikelen 30bis en 30ter van de wet van 27/06/1969, verplicht elektronisch gebeuren via de toepassing Aangifte van werken.
Vanaf 01/01/2010 voorziet de RSZ de mogelijkheid voor ondernemingen die een groot aantal meldingen 30 bis moeten uitvoeren om deze per lot in te dienen.
Hoe voeg ik onderaannemers toe aan mijn aangifte?
U kunt onderaannemers op twee manieren toevoegen:
onmiddellijk na de verzending van de aangifte, of
bij een latere raadpleging van een bestaande aangifte.
U kunt dus geen onderaannemers toevoegen zonder eerst een aangifte te verzenden. Ter herinnering: er wordt een aangiftenummer toegekend aan elke verstuurde aangifte.
Hoe voegt u een onderaannemer toe aan een aangifte waarvan de aannemer het identificatienummer van de werkplaats niet kent?
Als de aannemer beschikt over een gebruikersnaam en wachtwoord voor de beveiligde zone van de portaalsite van de sociale zekerheid kiest hij voor “Historiek van uw meldingen”. Hij krijgt dan een lijst van zijn ingediende aangiftes waaruit hij de werkmelding die hij zoekt kan selecteren.
Hij kan ook opteren om een meer geavanceerde zoekopdracht uit te voeren door te klikken op “Uitgebreid zoeken”.
Deze laatste mogelijkheid heeft hij ook in de onbeveiligde zone.
Ik ken de onderaannemers van een betoncentrale nog niet. Hoe geef ik ze aan?
Als u de precieze onderaannemers nog niet kent, kunt u ze bij benadering aangeven. U krijgt in de Aangifte van Werken een lijst op maat van elke betoncentrale en haar vestigingseenheden (postcode). Bij gebrek aan gegevens voor een exacte aangifte, selecteert u de gekende, de potentiële of alle onderaannemers van de betoncentrale op deze lijst. Het blijft ook mogelijk om onderaannemers op de traditionele manier toe te voegen.
De realiteit op het terrein zal op die manier waarschijnlijk niet overeenstemmen met de keten van onderaanneming in uw Aangifte van Werken. Toch wordt uw aangifte zo aanvaard: de gegevens zullen gekruist worden met de aanwezigheidsregistratie in Checkinatwork om te bepalen welke onderaannemer en werknemers de werken daadwerkelijk uitgevoerd hebben.
```

### rsz-catena-chain-declaration-faq p-35046d0a6f1664eeb93b4e76 (context by lk-ee9636bf-39b0-45c4-ad86-6ae7b5d37beb, lk-2eab085c-b0dd-4224-921e-5f177ab0b614)

```text
Ik ben een betoncentrale. Hoe geef ik mijn lijsten van onderaannemers door aan de RSZ?
De onlinedienst Aangifte van Werken heeft een nieuwe functionaliteit voor de aangifte van leveringen van stortklaar beton, uit te voeren door de aangevende aannemer. Voor die functionaliteit maakt de onlinedienst gebruik van lijsten die de actieve onderaannemers tonen per betoncentrale. Als betoncentrale kunt u uw lijst met onderaannemers (hoofdzakelijk betonleveranciers) elk kwartaal op vrijwillige basis bezorgen via het beveiligde webformulier voor betoncentrales Nieuw venster.
14 werkdagen voor het begin van ieder kalenderkwartaal start de RSZ met de controle en behandeling van de ingevoerde lijsten. Het aanbrengen van verbeteringen en rechtzettingen van deze lijsten neemt 10 werkdagen in beslag. Na deze periode worden de lijsten gepubliceerd en blijven ze ongewijzigd tot de volgende bijwerking.
Het template voor de lijst invullen:
Uw lijsten moeten het .csv-formaat hebben: download de template voor de lijst van onderaannemers .zip - Nieuw venster.
Let bij het invullen van de template op het volgende:
Gebruik geen kommapunt ';'.
Identificatienummers voor de centrale en de onderaannemer zijn verplicht.
Voor het ondernemingsnummer zijn de volgende formaten toegestaan: BE 0xxx.xxx.xxx ; BE0xxxxxxxxx ; BE.0xxx.xxx.xxx ; xxx.xxx.xxx ; xxxxxxxxx
Landcode en postcode verwijzen naar het land en de gemeente waarin de vestiging van de centrale zich bevindt. Ze worden gebruikt voor de groepering van de onderaannemers.
Landcode is verplicht. Formaat: 2 letters. Voorbeeld: BE voor België.
Postcode is verplicht. Formaat: 4 cijfers in het geval van België. Voorbeeld: 1000 voor Brussel.
Vul het ondernemingsnummer of het BTW-nummer in, maar niet alle twee tegelijk voor dezelfde onderneming. Het BTW-nummer gebruikt u enkel voor buitenlandse ondernemingen of vestigingen.
Verwijder de lege of ongebruikte kolommen niet (wijzig het bestandsformaat niet).
Kies altijd één van beide acties: INSERT of DELETE.
Als betoncentrale hebt u de volledige verantwoordelijk over de gegevens die u aanlevert. Wilt u meer informatie? Neem dan contact op met de RSZ.
Het webformulier gebruiken:
Het webformulier is beveiligd. U moet zich aanmelden met een digitale sleutel (zoals uw elektronische identiteitskaart of itsme) om het te gebruiken.
Om vlot aan te melden:
Gebruik de browser Google Chrome
```

### chamber-55-3697-016 p-f37005a40ee49da6d4d16514 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 89 Art. 89
Dans le livre 2, chapitre 1er, section 5, du Code pénal In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal
social, il est inséré un article 137/5 rédigé comme suit: Strafwetboek, wordt een artikel 137/5 ingevoegd, luidende:
“Art. 137/5. L’utilisation du système de caisse “Art. 137/5. Het gebruik van het geregistreerde
enregistreuse kassasysteem
Est puni d’une sanction de niveau 3, l’employeur, son Met een sanctie van niveau 3 wordt bestraft, de werk-
préposé ou son mandataire qui n’a pas utilisé ou n’a pas gever, zijn aangestelde of zijn lasthebber die het gere-
utilisé correctement le système de caisse enregistreuse gistreerde kassasysteem zoals bedoeld in het koninklijk
visé à l’arrêté royal du 30 décembre 2009 fixant la besluit van 30 december 2009 tot het bepalen van de
définition et les conditions auxquelles doit répondre un definitie en de voorwaarden waaraan een geregistreerd
système de caisse enregistreuse dans le secteur Horeca kassasysteem in de horecasector moet voldoen, niet of
alors que les dispositions fiscales l’exigent. niet correct heeft gebruikt, terwijl de fiscale bepalingen
dit vereisen.
L’infraction est punie d’une sanction de niveau 5 Wanneer de inbreuk wetens en willens is gepleegd,
lorsqu’elle a été commise sciemment et volontairement.”. wordt ze met een sanctie van niveau 5 bestraft.”.
CHAPITRE 2 HOOFDSTUK 2
Réduction groupe-cible réduction Doelgroepvermindering collectieve
collective du temps de travail arbeidsduurvermindering
```

### chamber-55-3697-016 p-6efea747075135ce631cdd56 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 90 Art. 90
L’article 350, alinéa 3, de la loi-programme(I) du Artikel 350, derde lid, van de programmawet(I) van
24 décembre 2002, est complété par les mots “et pour 24 december 2002, wordt aangevuld met de woorden
autant que leur durée hebdomadaire moyenne normale “en voor zover hun normale, gemiddelde wekelijkse
du travail soit d’au moins 28 heures.”. arbeidsduur minimaal 28 uur bedraagt.”.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 65
```

### chamber-55-3697-016 p-05128d434c4b56545bff9048 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 91 Art. 91
Le présent chapitre entre en vigueur le 1er janvier Dit hoofdstuk treedt in werking op 1 januari 2024 en
2024 et s’applique aux réductions du temps de travail geldt voor de arbeidsduurverminderingen ingevoerd
introduites à partir du 1er novembre 2023. vanaf 1 november 2023.
CHAPITRE 3 HOOFDSTUK 3
Cotisation d’activation Activeringsbijdrage
```

### chamber-55-3697-016 p-7d91a0aaa46810d50b33aed0 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 92 Art. 92
À l’article 38, § 3septdecies, de la loi du 29 juin 1981 In artikel 38, § 3septdecies, van de wet van 29 juni
établissant les principes généraux de la sécurité sociale 1981 houdende de algemene beginselen van de sociale
des travailleurs salariés, inséré par la loi du 25 décembre zekerheid voor werknemers, ingevoegd bij de wet van
2017, et modifié en dernier lieu par la loi du 26 décembre 25 december 2017, en laatst gewijzigd bij de wet van
2022, les modifications suivantes sont apportées: 26 december 2022, worden de volgende wijzigingen
aangebracht:
a) à l’alinéa 1er, les mots “qui ne fournissent aucune a) in het eerste lid, worden de woorden “geen enkele
prestation durant un trimestre complet auprès du même prestatie leveren tijdens een volledig kwartaal bij dezelfde
employeur” sont remplacés par les mots “qui, auprès werkgever” vervangen door de woorden “bij dezelfde
du même employeur, durant un trimestre complet, ne werkgever tijdens een volledig kwartaal geen enkele
fournissent aucune prestation ou qui fournissent moins prestatie leveren of prestaties leveren die overeenkomen
que des prestations équivalentes à un tiers de la durée met minder dan een derde van de wekelijkse arbeidstijd
hebdomadaire de travail des travailleurs à temps plein van de voltijdse werknemers van dezelfde categorie in
de la même catégorie dans l’entreprise”; het bedrijf”;
b) à l’alinéa 4, les mots “de toute prestation” sont b) in het vierde lid, worden de woorden “van elke
remplacés par les mots “pour plus de 2/3 de ses pres- prestatie” vervangen door de woorden “voor meer dan
tations”, les mots “20 p.c.” sont remplacés par les mots 2/3 van zijn prestaties”, worden de woorden “20 pct.”
“50 p.c.” , les mots “15 p.c.” sont remplacés par les telkens vervangen door de woorden “50 pct.”, worden
mots “45 p.c.” et les mots “10 p.c.” sont remplacés par de woorden “15 pct.” vervangen door de woorden “45
```

### programme-act-2023-12-22 p-1fdf486a8dadd09c61a49bb4 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 89. In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal Strafwetboek, wordt een artikel 137/5 ingevoegd, luidende:
"Art. 137/5. Het gebruik van het geregistreerde kassasysteem
Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die het geregistreerde kassasysteem zoals bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, niet of niet correct heeft gebruikt, terwijl de fiscale bepalingen dit vereisen.
Wanneer de inbreuk wetens en willens is gepleegd, wordt ze met een sanctie van niveau 5 bestraft.".
HOOFDSTUK 2. - Doelgroepvermindering collectieve arbeidsduurvermindering
```

### programme-act-2023-12-22 p-b15d870a67471abbabd980bf (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 90. Artikel 350, derde lid, van de programmawet(I) van 24 december 2002 wordt aangevuld met de woorden "en voor zover hun normale, gemiddelde wekelijkse arbeidsduur minimaal 28 uur bedraagt.".
```

### programme-act-2023-12-22 p-c7c5be139b0d47cb40ba3fc4 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 91. Dit hoofdstuk treedt in werking op 1 januari 2024 en geldt voor de arbeidsduurverminderingen ingevoerd vanaf 1 november 2023.
HOOFDSTUK 3. - Activeringsbijdrage
```

### programme-act-2023-12-22 p-d97c3d6c20d33364dec067cd (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 92. In artikel 38, § 3septdecies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, ingevoegd bij de wet van 25 december 2017, en laatst gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "geen enkele prestatie leveren tijdens een volledig kwartaal bij dezelfde werkgever" vervangen door de woorden "bij dezelfde werkgever tijdens een volledig kwartaal geen enkele prestatie leveren of prestaties leveren die overeenkomen met minder dan een derde van de wekelijkse arbeidstijd van de voltijdse werknemers van dezelfde categorie in het bedrijf";
b) in het vierde lid worden de woorden "van elke prestatie" vervangen door de woorden "voor meer dan 2/3 van zijn prestaties", worden de woorden "20 pct." telkens vervangen door de woorden "50 pct.", worden de woorden "15 pct." vervangen door de woorden "45 pct." en worden de woorden "10 pct." vervangen door de woorden "40 pct.";
c) in het vijfde lid worden de woorden "de verplichting had om een opleiding te volgen die georganiseerd wordt door zijn werkgever voor tenminste 15 dagen gedurende een periode van vier opeenvolgende kwartalen" vervangen door de woorden "de verplichting had om gedurende de vier eerste kwartalen een outplacementbegeleiding te volgen van 60 uur overeenkomend met de waarde van een twaalfde van de jaarlijkse bezoldiging voor het kalenderjaar voorafgaand aan de vrijstelling van prestaties en met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro, en die beantwoordt aan de kwaliteitscriteria, bepaald in artikel 11/4 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers";
d) in het achtste lid worden de woorden "de voornoemde opleiding" vervangen door de woorden "de outplacementbegeleiding of de opleiding bedoeld in de vorige leden";
e) het negende, tiende en elfde lid worden opgeheven.
```

### programme-act-2026 p-1dcaaffc59b1487d2d673a1d (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 110. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 4. - Stopzetting collectieve arbeidsduurvermindering en vierdagenweek
```

### programme-act-2026 p-b4c9390335fe96c8c31e82a7 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 111. In titel IV, hoofdstuk 7, afdeling 3, van de programmawet (I) van 24 december 2002 wordt onderafdeling 6, die de artikelen 348 tot 353 bevat, gewijzigd bij de wet van 22 december 2023, opgeheven.
```

### programme-act-2026 p-0c0236ca621fba1a471d84b1 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 112. In titel III van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen wordt hoofdstuk VI, dat de artikelen 21 tot 28 bevat, gewijzigd bij het koninklijk besluit van 21 januari 2004, opgeheven.
```

### programme-act-2026 p-5d557811a17c9fe49501c949 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 113. Voor stelsels van arbeidsduurvermindering en/of vierdagenweek die ingevoerd worden voorafgaand aan 1 juli 2026, behouden werkgevers de mogelijkheid de doelgroepvermindering collectieve arbeidsduurvermindering en vierdagenweek, bedoeld in onderafdeling 6 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 en in titel III, hoofdstuk VI, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, zoals deze golden op 30 juni 2026, voor de resterende looptijd toe te passen.
In de in het voorgaande lid bedoelde overgangsperiode kan geen toepassing worden gemaakt van artikel 353ter van voornoemde programmawet.
```

### programme-act-2026 p-b485fbe809305ad90009620b (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 114. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 5. - Wijzigingen betreffende een toekomstigbestendige digitalisering van de sociale zekerheid
```

### programme-act-2026 p-cee52ea1793b1cc34be5cfd7 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 115. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt een artikel 21/2 ingevoegd, luidende:
"Art. 21/2. Met ingang van 1 januari 2027 kan iedere werkgever, onverminderd de kwartaalaangifte in uitvoering van artikel 21, in ieder geval minstens maandelijks en uiterlijk de veertiende kalenderdag die volgt op de maand waarop de gegevensoverdracht betrekking heeft, de door de wet voorgeschreven loon- en prestatiegegevens die nodig zijn voor de toepassing van de sociale zekerheid overmaken aan de Rijksdienst voor Sociale Zekerheid door middel van een door deze Rijksdienst goedgekeurde elektronische techniek.
Met ingang van 1 januari 2028 wordt de in het eerste lid bedoelde gegevensoverdracht voor alle werkgevers verplicht.
De Koning kan de voorwaarden en nadere regels voor de in het eerste lid bedoelde gegevensoverdracht nader bepalen.".
```

### programme-act-i-2002-12-24 p-870be6df19bb11955f72fcb2 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
De Vlaamse Regering bepaalt wat onder persoon zonder recente, duurzame werkervaring als vermeld in het eerste lid, moet worden verstaan.
De Vlaamse Regering bepaalt de leeftijd van de persoon waarvoor een doelgroepvermindering kan worden toegekend.]1
----------
(1)<Ingevoegd bij DVR 2023-03-03/03, art. 6, 105; Inwerkingtreding : 01-10-2023>
Art. 353bis/18_VLAAMS_GEWEST. [1 VDAB treedt op als de verwerkingsverantwoordelijke van persoonsgegevens als vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de verwerking van persoonsgegevens in het kader van de afbakening van de doelgroep, het beheer van de loopbaangegevens op het elektronisch platform, vermeld in artikel 353bis/17, vierde lid, de toekenning van de doelgroepvermindering, vermeld in artikel 353bis/17, en de gegevensstroom, vermeld in artikel 353bis/19, eerste lid.]1
----------
(1)<Ingevoegd bij DVR 2023-03-03/03, art. 7, 105; Inwerkingtreding : 01-10-2023>
Art. 353bis/19_VLAAMS_GEWEST.[1 VDAB bezorgt in het kader van de doelgroepvermindering, vermeld in artikel 353bis/17, de volgende gegevens via elektronische weg aan de instelling die belast is met de inning en de invordering van de socialezekerheidsbijdragen:
1° het INSZ-nummer van de persoon zonder recente, duurzame werkervaring;
2° de naam van de doelgroepvermindering;
3° de [2 begindatum van de periode]2 waarin de persoon zonder recente, duurzame werkervaring recht geeft op de doelgroepvermindering, opdat de instelling op een geautomatiseerde manier het recht op de doelgroepvermindering voor personen zonder recente, duurzame werkervaring kan beoordelen.
In dit artikel wordt verstaan onder INSZ-nummer: het identificatienummer van de sociale zekerheid in België.
De Vlaamse Regering kan nadere regels bepalen over de uitvoering van de rechten van de persoon zonder recente, duurzame werkervaring op grond van de algemene verordening gegevensbescherming en de raadpleging van gegevensbronnen.]1
----------
(1)<Ingevoegd bij DVR 2023-03-03/03, art. 8, 105; Inwerkingtreding : 01-10-2023>
(2)<DVR 2023-12-22/12, art. 78, 109; Inwerkingtreding : 01-07-2024>
Art. 353bis/20_VLAAMS_GEWEST. [1 Met behoud van de toepassing van de noodzakelijke bewaring van de persoonsgegevens voor de latere verwerking met het oog op archivering in het algemeen belang, voor wetenschappelijk of historisch onderzoek of voor statistische doeleinden, vermeld in artikel 89 van de algemene verordening gegevensbescherming, worden de persoonsgegevens bewaard gedurende de strikt noodzakelijke duur voor de toekenning van de doelgroepvermindering, vermeld in artikel 353bis/17, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijke behoren, en in voorkomend geval, de definitieve beëindiging van de gerechtelijke, administratieve en buitengerechtelijke procedures en beroepen die voortvloeien uit de verwerking van die gegevens.]1
----------
(1)<Ingevoegd bij DVR 2023-03-03/03, art. 9, 105; Inwerkingtreding : 01-10-2023>
Afdeling 3bis. - (Verder zetten van de doelgroepvermindering in geval van herstructurering of juridische wijziging van de werkgever.) <W 2008-12-22/33, art. 200, 029; Inwerkingtreding : 01-01-2009>
```

### programme-act-i-2002-12-24 p-a6cc3a24a41a34de3741cc2b (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 353ter.[1 De volgende werkgevers kunnen de in dit hoofdstuk bedoelde doelgroepverminderingen, die de pre-existente juridische structuur genoot, verder blijven genieten:
1° de onderneming die de begunstigde is van één van de juridische herstructureringsoperaties gelijkaardig aan de situaties omschreven in de artikelen 12:2 tot 12:10 en 12:103 van het Wetboek van vennootschappen en verenigingen of die omgezet wordt in een erkende CVSO of een CV erkend als SO zoals bepaald door de artikelen 14:37 tot 14:45 van hetzelfde Wetboek;
2° de onderneming zonder winstuitkeringsdoel waarvan het patrimonium geheel of gedeeltelijk afkomstig is van het netto actief van één of meerdere ondernemingen zonder winstuitkeringsdoel;
3° de onderneming die de begunstigde is van een inbreng, zoals bedoeld in artikel 12:101 van het Wetboek van vennootschappen en verenigingen.
De voortzetting van de doelgroepvermindering is enkel toegestaan indien er tussen de betreffende ondernemingen een schriftelijke overeenkomst werd afgesloten waarin de overgang, zoals bedoeld in het eerste lid, 1° tot 3°, is opgenomen en de opvolgende werkgever aan de Rijksdienst voor Sociale Zekerheid de door deze laatste opgestelde modelverklaring met aanvraag tot voortzetting overmaakt, waarin de opvolgende werkgever ten aanzien van de Rijksdienst verklaart hoofdelijk aansprakelijk te zijn voor de eventuele sociale schulden van de pre-existente werkgever.
De Rijksdienst voor Sociale Zekerheid wordt gelijkgesteld met een derde in verhouding tot een herstructureringsoperatie zoals bedoeld door het Wetboek van vennootschappen en verenigingen en deze operatie doet geen afbreuk aan de rechten van vernoemde Rijksdienst om na te gaan of de voorwaarden voor de toekenning en het behoud van de bijdragenverminderingen voor doelgroepen vervuld zijn in hoofde van de onderneming die de uiteindelijke begunstigde is.
Om te vermijden dat de verderzetting van de doelgroepvermindering toegepast in uitvoering van hoofdstuk 7, afdeling 3, onderafdeling 4 leidt tot de toepassing van de vermindering voor verschillende werknemers van dezelfde rang bij dezelfde werkgever of binnen een simultane technische bedrijfseenheid, werkt de Koning een regeling uit waardoor dit dubbelgebruik wordt vermeden.]1
----------
(1)<W 2021-12-27/01, art. 128, 098; Inwerkingtreding : 01-01-2022>
```

### programme-act-i-2002-12-24 p-1f2c860d91f2390191bbcb44 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 353quater.[1 De werkgever die de doelgroepverminderingen bij toepassing van artikel 353ter voortzet, is hoofdelijk aansprakelijk voor alle op het ogenblik van de voortzetting gekende en nog niet gekende sociale schulden van de pre-existente werkgever.]1
----------
(1)<W 2021-12-27/01, art. 129, 098; Inwerkingtreding : 01-01-2022>
Afdeling 4. - Wijzigende en schorsende bepalingen.
```

### chamber-55-3697-016 p-3c3ca82d92f8af14f8291021 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
et électroménagers (NACE 77.293); huishoudelijke benodigdheden (NACE 77.293);
n) location et location-bail de tentes (NACE 77.392); n) verhuur en lease van tenten (NACE 77.392);
o) location et location-bail d’autres machines, équi- o) verhuur en lease van andere machines en werk-
pements et biens matériels (NACE 77.399). tuigen en andere materiële goederen (NACE 77.399).
Seules les activités liées au code NACE visés à l’ali- Enkel de functies die verbonden zijn aan een NACE-
néa précédent et dont les fonctions sont directement code zoals bedoeld in het vorige lid en die rechtsreeks
liées à l’organisation d’un évènement sont éligibles verband houden met de organisatie van een evenement
aux flexi-jobs.”; zelf komen in aanmerking voor flexi-jobs.”;
f) dans l’actuel dernier alinéa, les mots “compléter f) in het huidige laatste lid worden de woorden “het
l’alinéa précédent par” sont remplacés par les mots vorig lid aanvullen met” vervangen door de woorden “de
“remplacer le 24° par une référence à”; bepaling onder 24° vervangen door een verwijzing naar”;
g) le paragraphe 1er, tel qu’inséré par le a), est com- g) paragraaf 1, zoals ingevoegd bij de bepaling onder
plété par cinq alinéas rédigés comme suit: a), wordt aangevuld met vijf leden, luidende:
“Le présent chapitre s’applique également aux em- “Dit hoofdstuk is eveneens van toepassing op private
ployeurs publics ou privés et aux travailleurs qu’ils of publieke werkgevers en de werknemers die zij tewerk-
emploient en tant que maîtres-nageurs dans des pis- stellen in functie van redder in publiek toegankelijke
cines et des étangs de natation accessibles au public zwembaden en zwemvijvers of op het strand, en alleen
ou sur la plage, et uniquement aux salariés titulaires voor werknemers die een diploma van redder hebben.
d’un certificat de maître-nageur sauveteur.
En ce qui concerne les branches d’activité visées Voor wat betreft de bedrijfstakken onder de bepalingen
```

### chamber-55-3697-016 p-136e34c3cd8291d12a62817d (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
aux 14/1° à 24° inclus, les partenaires sociaux peuvent onder 14/1° tot en met 24° kunnen de sociale partners
convenir d’exclureen tout ou en partie l’emploi via flexi- overeenkomen om in zijn geheel of gedeeltelijk flexi-job
jobs, et, après cette décision, de les autoriser à nouveau tewerkstelling uit te sluiten en ze, na deze beslissing,
en tout ou en partie. opnieuw in zijn geheel of gedeeltelijk toe te laten.
En ce qui concerne les branches d’activité couvertes Voor wat betreft de bedrijfstakken die ressorteren
par la loi du 5 décembre 1968, à l’exception de celles onder de wet van 5 december 1968, met uitzondering
visées aux 1° à 14° ou au paragraphe 2, les partenaires van deze onder de bepalingen onder 1° tot en met 14° of
sociaux peuvent convenir en tout ou en partie d’autori- paragraaf 2, kunnen de sociale partners overeenkomen
ser, d’exclure ou exclure en partie l’emploi via flexi-job. om flexi-job tewerkstelling geheel of gedeeltelijk toe te
laten of opnieuw uit te sluiten of gedeeltelijk uit te sluiten.
L’autorisation ou l’exclusion totale ou partielle se fait De gehele of gedeeltelijke uitsluiting of toelating gebeurt
par arrêté royal, délibéré en Conseil de ministres, à la bij in Ministerraad overlegd koninklijk besluit op unanieme
demande unanime de la commission ou sous-commission vraag van het bevoegde paritair comité of subcomité
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 123
paritaire compétente et à condition que les partenaires en op voorwaarde dat de sociale partners hierover een
sociaux aient conclu une convention collective de travail collectieve arbeidsovereenkomst hebben afgesloten op
à ce sujet au niveau de la commission ou sous-com- het niveau van het paritair comité of subcomité.
mission paritaire.
La demande d’autorisation ou d’exclusion doit être De vraag tot een toelating of uitsluiting moet uiterlijk
```

### chamber-55-3697-016 p-609d1ce284838627f9fd2f6b (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
déposée à l’Office national de sécurité sociale au plus op 30 september aan de Rijksdienst voor sociale zeker-
tard le 30 septembre contre accusé de réception pour heid tegen ontvangstbevestiging overgemaakt worden
ensuite être reprise dans le prochain arrêté royal qui om te kunnen worden opgenomen in het eerstvolgende
entre en vigueur le 1er janvier de l’année suivante.”; koninklijk besluit dat op 1 januari van het daaropvol-
gende jaar in werking treedt.”;
h) l’article est complété par les paragraphes 2, 3 et 4, h) het artikel wordt aangevuld met de paragrafen 2,
rédigés comme suit: 3 en 4, luidende:
“§ 2. L’application de ce chapitre peut également être “§ 2. De toepassing van dit hoofdstuk kan tevens
autorisée ou exclue pour: worden toegelaten of uitgesloten voor:
1° travailleurs et aux employeurs qui ressortissent de 1° werknemers en werkgevers die ressorteren onder
la commission paritaire pour le secteur flamand de l’aide het paritair comité voor de Vlaamse welzijns- en gezond-
sociale et des soins de santé (CP 331) dont l’activité heidssector (PC 331) met als hoofdactiviteit kinderopvang
principale est la garde d’enfant (NACE 88.91) ou, en (NACE 88.91), of voor wat de werkgevers betreft die niet
ce qui concerne les employeurs ne relevant pas de la onder dezelfde wet van 5 december 1968 ressorteren,
même loi du 5 décembre 1968, dont l’activité principale als hoofdactiviteit kinderopvang hebben (NACE 88.91);
est la garde d’enfant (NACE 88.91);
2° l’enseignement officiel et les membres du per- 2° het officieel onderwijs en het gesubsidieerd per-
sonnel subventionné occupés par les établissements soneel van het door de gemeenschap gesubsidieerd
d’enseignement libre subventionnés par la communauté; vrij onderwijs;
3° les travailleurs et les employeurs du secteur du 3° de werknemers en de werkgevers uit de sport-
```

### chamber-55-3697-016 p-7944ae471592b59c2b5d3553 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
sport et de la culture, pour autant que les employeurs en cultuursector, voor zover de werkgevers niet onder
ne relèvent pas de la même loi du 5 décembre 1968 et dezelfde wet van 5 december 1968 ressorteren en hun
leur activité principale corresponde à la description d’un hoofdactiviteit beantwoordt aan de omschrijving van
des codes NACE sous la catégorie 93.1 ou 90. één van de NACE-codes onder categorie 93.1 of 90.
L’autorisation ou l’exclusion totale ou partielle des De gehele of gedeeltelijke toelating of uitsluiting naar
branches d’activités se fait par arrêté royal, délibéré en de in het vorig lid genoemde bedrijfstakken gebeurt bij
Conseil de ministres, à la demande de l’entité fédérée. een in Ministerraad overlegd koninklijk besluit op vraag
La demande n’est prise en considération par le gouver- van de gefedereerde entiteit. De vraag wordt enkel in
nement fédéral qu’à la condition que: overweging genomen door de federale overheid op
voorwaarde dat:
1° la demande a été concertée au préalable au sein 1° de vraag voorafgaandelijk werd overlegd in het
du Comité de concertation; Overlegcomité;
2° la demande ne concerne que la partie du secteur 2° de vraag enkel betrekking heeft op dit deel van de
sur laquelle l’entité fédérée démontre qu’il s’agit de bedrijfstak waarover de gefedereerde entiteit aantoont
services exécutés par ou au nom du gouvernement dat het gaat om diensten die door of namens de over-
dans le cadre de sa mission publique (services d’intérêt heid worden uitgevoerd in het kader van haar publieke
général), ou en ce qui concerne la garde d’enfants, les taak (diensten algemeen belang) of wat kinderopvang
établissements et les services agréés et/ou subvention- betreft, de inrichtingen en diensten die door de Vlaamse
nés par la Communauté flamande ou la Commission Gemeenschap of de Vlaamse Gemeenschapscommissie
communautaire flamande. worden erkend en/of gesubsidieerd.
```

### chamber-55-3697-016 p-2358ca7b1e1de9085fe004d0 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
§ 3. Sont exclues dans tous les cas les fonctions § 3. In alle gevallen worden de volgende functies
suivantes: uitgesloten:
1° des fonctions artistiques, artistiques-techniques 1° de artistieke, artistiek-technische en artistiek-
et de soutien artistique qui comprennent des activités ondersteunende functies die activiteiten omvatten zoals
telles que déterminées par la loi du 16 décembre 2022 bepaald door de wet van 16 december 2022 tot oprichting
portant création de la Commission du travail des arts et van de Kunstwerkcommissie en tot verbetering van de
améliorant la protection sociale des travailleurs des arts; sociale bescherming van kunstwerkers;
2° des fonctions qui comprennent des tâches entrant 2° functies die taken omvatten behorend tot het ma-
dans le champ d’application matériel de la loi coordonnée teriële toepassingsgebied van de gecoördineerde wet
du 10 mai 2015 relative à l’exercice des professions des van 10 mei 2015 betreffende de uitoefening van de
soins de santé. gezondheidszorgberoepen.
```

### chamber-55-3697-016 p-9dac1c6ab9031ebf540c3b16 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
§ 4. L’autorisation ou l’exclusion totale ou partielle de § 4. Het geheel of gedeeltelijk toelaten of uitsluiten
branches d’activité doit répondre aux conditions suivantes: van bedrijfstakken voldoet steeds aan de volgende
voorwaarden:
1° la délimitation des branches d’activités s’appuie sur 1° de afbakening van de bedrijfstakken gebeurt op
des données vérifiables par l’Office national de sécurité basis van door de Rijksdienst voor sociale zekerheid
sociale, telles que: controleerbare gegevens, zoals:
a) la commission paritaire ou la sous-commission a) het paritair comité of subcomité;
paritaire;
b) l’activité principale qui correspond à la description b) de hoofdactiviteiten die beantwoorden aan de
des codes NACE; omschrijving van NACE codes;
c) les entreprises d’une branche d’activité pour les- c) de ondernemingen van een bedrijfstak waarvoor
quelles un Fonds de sécurité d’existence est compétent een Fonds voor Bestaanszekerheid bevoegd is en waar-
et pour lesquelles l’Office national de sécurité sociale voor de Rijksdienst voor sociale zekerheid een bijdrage
perçoit une cotisation sur base de l’article 7 de la loi int op basis van artikel 7 van de wet van 7 januari 1958
du 7 janvier 1958 concernant les Fonds de sécurité betreffende de Fondsen voor bestaanszekerheid;
d’existence;
d) d’autres critères convenus d’un commun accord d) andere criteria die in onderling akkoord afgespro-
avec l’Office national de sécurité sociale; ken worden met de Rijksdienst voor sociale zekerheid;
2° un arrêté royal fixe la date d’entrée en vigueur de 2° een koninklijk besluit bepaalt de datum van in-
l’exclusion ou de l’autorisation. Les modifications corres- werkingtreding van de toelating of uitsluiting telkens
```

### chamber-55-3697-016 p-059090954e39b48ec5ed646a (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
pondantes seront incluses dans l’arrêté royal et entreront op 1 januari van het volgende kalenderjaar;
en vigueur le 1er janvier de l’année civile suivante;
3° un arrêté royal regroupe plusieurs autorisations et 3° het koninklijk besluit groepeert alle toelatingen en
exclusions qui entrent en vigueur l’année civile suivante.”. uitsluitingen die het volgende kalenderjaar in werking
treden.”.
```

### chamber-55-3697-016 p-bd4844c9e4edad93d06c6c83 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 183 (ancien art. 180) Art. 183 (vroeger art. 180)
À l’article 4, § 1er, de la même loi, modifié en dernier In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd
lieu par la loi du 1er avril 2022, les modifications suivantes door de wet van 1 april 2022, worden de volgende wij-
sont apportées: zigingen aangebracht:
1° le a) est remplacé par ce qui suit: 1° de bepaling onder a) wordt vervangen als volgt:
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 125
“a) n’est pas employé auparavant ou en plus dans le “a) niet voorafgaandelijk, noch bijkomend is tewerk-
cadre d’un autre contrat de travail ou une affectation sta- gesteld onder een andere arbeidsovereenkomst of
tutaire avec l’employeur pour lequel il exerce le flexi-job;”; statutaire aanstelling bij de werkgever bij wie hij de
flexi-job uitoefent;”;
2° il est complété par le e), rédigé comme suit: 2° er wordt aangevuld met de bepaling onder e),
luidende:
“e) n’est pas employé par une entreprise affiliée, “e) niet is tewerkgesteld bij een onderneming die
au sens de l’article 1.20 du Code des sociétés et des verbonden is, zoals gedefinieerd in artikel 1.20 van het
associations, à l’entreprise avec laquelle il a un contrat Wetboek van Vennootschappen en Verenigingen, aan
de travail pour un emploi d’au moins 4/5e d’un temps de onderneming waarbij men een arbeidsovereenkomst
plein d’une personne de référence du secteur.”; heeft voor een tewerkstelling van minimaal 4/5e van een
voltijdse job van een referentiepersoon van de sector.”;
3° Le paragraphe 1er est complété par un alinéa rédigé 3° Paragraaf 1 wordt aangevuld met één lid, luidende:
```

### chamber-55-3697-016 p-225e815ec5d8f770bb3a2564 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
§ 2. En outre, une évaluation de cette extension a lieu § 2. Daarnaast gebeurt twee jaar na de inwerkingtre-
deux ans après son entrée en vigueur afin de vérifier s’il ding van deze uitbreiding een evaluatie om na te gaan
est fait un usage abusif des flexi-jobs dans le secteur of er oneigenlijk gebruik gemaakt wordt van flexi-jobs
événementiel. in de eventsector.
Section 7 Afdeling 7
Disposition transitoire Overgangsbepaling
```

### chamber-55-3697-016 p-5082c6731aa72a61a5334151 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 193 (ancien art. 190) Art. 193 (vroeger art. 190)
En 2024, une autorisation (ou exclusion) totale ou Voor het jaar 2024 is een gehele of gedeeltelijke toela-
partielle des secteurs est possible sur base trimestrielle. ting (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Section 8 Afdeling 8
Entrée en vigueur Inwerkingtreding
```

### chamber-55-3697-016 p-004840144c13de2c4bedc28a (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 194 (ancien art. 191) Art. 194 (vroeger art. 191)
Ce chapitre entre en vigueur le 1er janvier 2024. Dit hoofdstuk treedt in werking op 1 januari 2024.
TITRE 11 TITEL 11
Justice Justitie
CHAPITRE UNIQUE ENIG HOOFDSTUK
Modification de la loi du 3 avril 1953 Wijziging van de wet van 3 april 1953
d’organisation judiciaire betreffende de rechterlijke inrichting
```

### chamber-55-3697-016 p-1a20cdb9e0c92f55c534680d (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 195 (ancien art. 192) Art. 195 (vroeger art. 192)
Dans le tableau “III. Tribunaux de première instance” In de tabel “III. Rechtbanken van eerste aanleg” ge-
annexé à la loi du 3 avril 1953 d’organisation judiciaire, voegd bij de wet van 3 april 1953 betreffende de rech-
remplacé par la loi du 1er décembre 2013 et modifié par terlijke inrichting, vervangen bij de wet van 1 december
les lois des 6 janvier 2014, 25 avril 2014 et 1er juillet 2016, 2013 en gewijzigd bij de wetten van 6 januari 2014,
les modifications suivantes sont apportées à la colonne 25 april 2014 en 1 juli 2016, worden in de kolom met
intitulée “Cadre parquet Substituts”: als opschrift “Kader Parket Substituten” de volgende
wijzigingen aangebracht:
1° le chiffre “21” en regard de “Bruxelles néerlando- 1° het cijfer “21” dat voorkomt tegenover “Brussel
phone” est remplacé par le chiffre “22”; Nederlandstalig” wordt vervangen door het cijfer “22”;
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 131
2° le chiffre “98” en regard de “Bruxelles francophone” 2° het cijfer “98” dat voorkomt tegenover “Brussel
est remplacé par le chiffre “102”. Franstalig” wordt vervangen door het cijfer “102”.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
132 DOC 55 3697/016
ANNEXES AU PROJET DE LOI
Annexe I – Modification de l’Annexe VII, Titre 1, Chapitre 9 de la loi du 20 juillet 2006
relative à la création et au fonctionnement de l'Agence fédérale des médicaments et des
produits de santé
```

### programme-act-2023-12-22 p-c36b15760155872610608b05 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
18° onder het paritair comité voor de landbouw (PC 144);
19° onder het paritair comité voor het tuinbouwbedrijf (PC 145);
20° onder het aanvullend paritair comité voor bedienden (PC 200) met als hoofdactiviteit autorijscholen zoals omschreven in NACE-code 85.531;
21° onder het paritair comité voor het beheer van gebouwen, vastgoedmakelaars en dienstboden (PC 323);
22° onder het paritair subcomité voor de verhuizing (PSC 140.05);
23° onder het paritair subcomité voor de autobussen en de autocars (PSC 140.01);
24° onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, en wiens hoofdactiviteit in de evenementensector bestaat uit één van de volgende activiteiten:
a) de beoefening van uitvoerende kunsten, waaronder wordt verstaan de beoefening van uitvoerende kunsten door zelfstandig werkende artiesten (NACE 90.011) alsook de beoefening van uitvoerende kunsten door artistieke ensembles (NACE 90.012);
b) het ontwerp en bouw van podia (NACE 90.022);
c) de gespecialiseerde beeld-, verlichtings- en geluidstechnieken (NACE 90.023);
d) ondersteunende activiteiten voor de uitvoerende kunsten (NACE 90.029);
e) de beoefening van scheppende kunsten (NACE 90.031);
f) ondersteunende activiteiten voor scheppende kunsten (NACE 90.032);
g) de exploitatie van schouwburgen, theaters, concertzalen, music-halls, cabarets en andere accomodaties voor podiumkunst (NACE 90.041);
h) de exploitatie van geluidsopnamestudio's voor rekening van derden (NACE 90.041);
i) het beheer en exploitatie van culturele centra en multifunctionele zalen ten behoeve van culturele evenementen (NACE 90.042);
j) de organisatie van congressen en beurzen (NACE 82.300);
k) de organisatie van sportevenementen (NACE 93.199);
l) verhuur en lease van televisietoestellen en andere audio- en videoapparatuur (NACE 77.292);
m) verhuur en lease van vaat- en glaswerk, keuken- en tafelgerei, elektrische huishoudapparaten en andere huishoudelijke benodigdheden (NACE 77.293);
```

### programme-act-2023-12-22 p-05416488b34689daa62ab3c4 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
n) verhuur en lease van tenten (NACE 77.392);
o) verhuur en lease van andere machines en werktuigen en andere materiële goederen (NACE 77.399).
Enkel de functies die verbonden zijn aan een NACE-code zoals bedoeld in het vorige lid en die rechtsreeks verband houden met de organisatie van een evenement zelf komen in aanmerking voor flexi-jobs.";
f) in het huidige laatste lid worden de woorden "het vorig lid aanvullen met" vervangen door de woorden "de bepaling onder 24° vervangen door een verwijzing naar";
g) paragraaf 1, zoals ingevoegd bij de bepaling onder a), wordt aangevuld met vijf leden, luidende:
"Dit hoofdstuk is eveneens van toepassing op private of publieke werkgevers en de werknemers die zij tewerkstellen in functie van redder in publiek toegankelijke zwembaden en zwemvijvers of op het strand, en alleen voor werknemers die een diploma van redder hebben.
Voor wat betreft de bedrijfstakken onder de bepalingen onder 14/1° tot en met 24° kunnen de sociale partners overeenkomen om in zijn geheel of gedeeltelijk flexi-job tewerkstelling uit te sluiten en ze, na deze beslissing, opnieuw in zijn geheel of gedeeltelijk toe te laten.
Voor wat betreft de bedrijfstakken die ressorteren onder de wet van 5 december 1968, met uitzondering van deze onder de bepalingen onder 1° tot en met 14° of paragraaf 2, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk toe te laten of opnieuw uit te sluiten of gedeeltelijk uit te sluiten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
De vraag tot een toelating of uitsluiting moet uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt worden om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt.";
h) het artikel wordt aangevuld met de paragrafen 2, 3 en 4, luidende:
" § 2. De toepassing van dit hoofdstuk kan tevens worden toegelaten of uitgesloten voor:
1° werknemers en werkgevers die ressorteren onder het paritair comité voor de Vlaamse welzijns- en gezondheidssector (PC 331) met als hoofdactiviteit kinderopvang (NACE 88.91), of voor wat de werkgevers betreft die niet onder dezelfde wet van 5 december 1968 ressorteren, als hoofdactiviteit kinderopvang hebben (NACE 88.91);
2° het officieel onderwijs en het gesubsidieerd personeel van het door de gemeenschap gesubsidieerd vrij onderwijs;
3° de werknemers en de werkgevers uit de sport- en cultuursector, voor zover de werkgevers niet onder dezelfde wet van 5 december 1968 ressorteren en hun hoofdactiviteit beantwoordt aan de omschrijving van één van de NACE-codes onder categorie 93.1 of 90.
De gehele of gedeeltelijke toelating of uitsluiting naar de in het vorig lid genoemde bedrijfstakken gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van de gefedereerde entiteit. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat:
1° de vraag voorafgaandelijk werd overlegd in het Overlegcomité;
2° de vraag enkel betrekking heeft op dit deel van de bedrijfstak waarover de gefedereerde entiteit aantoont dat het gaat om diensten die door of namens de overheid worden uitgevoerd in het kader van haar publieke taak (diensten algemeen belang) of wat kinderopvang betreft, de inrichtingen en diensten die door de Vlaamse Gemeenschap of de Vlaamse Gemeenschapscommissie worden erkend en/of gesubsidieerd.
§ 3. In alle gevallen worden de volgende functies uitgesloten:
1° de artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald door de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers;
```

### programme-act-2023-12-22 p-d260aad90dabe426d8b8aaa5 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
2° functies die taken omvatten behorend tot het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen.
§ 4. Het geheel of gedeeltelijk toelaten of uitsluiten van bedrijfstakken voldoet steeds aan de volgende voorwaarden:
1° de afbakening van de bedrijfstakken gebeurt op basis van door de Rijksdienst voor sociale zekerheid controleerbare gegevens, zoals:
a) het paritair comité of subcomité;
b) de hoofdactiviteiten die beantwoorden aan de omschrijving van NACE codes;
c) de ondernemingen van een bedrijfstak waarvoor een Fonds voor Bestaanszekerheid bevoegd is en waarvoor de Rijksdienst voor sociale zekerheid een bijdrage int op basis van artikel 7 van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
d) andere criteria die in onderling akkoord afgesproken worden met de Rijksdienst voor sociale zekerheid;
2° een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar;
3° het koninklijk besluit groepeert alle toelatingen en uitsluitingen die het volgende kalenderjaar in werking treden.".
```

### programme-act-2023-12-22 p-9154f1ffffa8fa4dca85ce1d (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 183. In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd door de wet van 1 april 2022, worden de volgende wijzigingen aangebracht:
1° de bepaling onder a) wordt vervangen als volgt:
"a) niet voorafgaandelijk, noch bijkomend is tewerkgesteld onder een andere arbeidsovereenkomst of statutaire aanstelling bij de werkgever bij wie hij de flexi-job uitoefent;";
2° er wordt aangevuld met de bepaling onder e), luidende:
"e) niet is tewerkgesteld bij een onderneming die verbonden is, zoals gedefinieerd in artikel 1.20 van het Wetboek van Vennootschappen en Verenigingen, aan de onderneming waarbij men een arbeidsovereenkomst heeft voor een tewerkstelling van minimaal 4/5e van een voltijdse job van een referentiepersoon van de sector.";
3° paragraaf 1 wordt aangevuld met één lid, luidende:
"Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1.".
```

### programme-act-2023-12-22 p-3fe3dd764b8f832609699053 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 192.
<Opgeheven bij W 2026-06-28/03, art. 12, 005; Inwerkingtreding : 01-07-2026>
Afdeling 7. - Overgangsbepaling
```

### programme-act-2023-12-22 p-80f36cd2ea2f1237dc3aaffc (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 193. Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Afdeling 8. - Inwerkingtreding
```

### programme-act-2023-12-22 p-16aab71845c2bb6471a5eab9 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024.
(NOTA : bij arrest nr. 8/2025 van 30 januari 2025 (<AGH 2025-01-30/17, art. M; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad;
- verwerpt het beroep voor het overige.
(NOTA : bij arrest nr. 66/2025 van 24 april 2025 (<AGH 2025-04-24/04, art. 1; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat artikel 183, 3°, van die wet van toepassing is op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad)
TITEL 11. - Justitie
ENIG HOOFDSTUK. - Wijziging van de wet van 3 april 1953 betreffende de rechterlijke inrichting
```

### programme-act-2023-12-22 p-4fa31a2eeb171420f8845766 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 195. In de tabel "III. Rechtbanken van eerste aanleg" gevoegd bij de wet van 3 april 1953 betreffende de rechterlijke inrichting, vervangen bij de wet van 1 december 2013 en gewijzigd bij de wetten van 6 januari 2014, 25 april 2014 en 1 juli 2016, worden in de kolom met als opschrift "Kader Parket Substituten" de volgende wijzigingen aangebracht:
1° het cijfer "21" dat voorkomt tegenover "Brussel Nederlandstalig" wordt vervangen door het cijfer "22";
2° het cijfer "98" dat voorkomt tegenover "Brussel Franstalig" wordt vervangen door het cijfer "102".
(Beeld niet opgenomen om technische redenen, zie B.St. van 29-12-2023, p. 124044)
```

### flexi-job-amendment-act-2026-06-28 p-6d63e52d6e4c10e7e1cdb7e3 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 4. Artikel 38, § 5/1, van hetzelfde Wetboek, ingevoegd bij de programmawet van 22 december 2023, wordt vervangen als volgt:
"De in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling is niet van toepassing op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, §§ 2 tot 8, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken uitgesloten zijn van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling en niet opnieuw toegelaten zijn."
HOOFDSTUK 4. - Wijzigingen van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### flexi-job-amendment-act-2026-06-28 p-c6f5a0242ba0c52a62d3e73c (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5. Artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, vervangen bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de wet van 14 januari 2026, wordt vervangen als volgt:
"Art. 2. § 1. Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van artikel 1ter, behoudens gehele of gedeeltelijke uitsluiting zoals bepaald in dit artikel.
§ 2. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die ressorteren onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
§ 3. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 1 en § 3, 1°, van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, kunnen de bevoegde ministers van de federale of gefedereerde entiteiten vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van de bevoegde ministers van de federale of gefedereerde entiteiten. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat de vraag voorafgaandelijk werd onderhandeld in het onderhandelingscomité, dat opgericht werd in uitvoering van Titel III van het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of, voor het geval van de autonome overheidsbedrijven
[... 3817 characters after]
```

### flexi-job-amendment-act-2026-06-28 p-15ae8ac41759c97e83b5db08 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 6. In artikel 4, van dezelfde wet, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
a) In de Franse tekst van paragraaf 1, eerste lid, worden de woorden "travailleur salarié" telkens vervangen door het woord "travailleur";
b) Paragraaf 1, eerste lid, a), wordt aangevuld met de volgende zin:
"Deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.";
c) In paragraaf 1 wordt tussen het eerste en het tweede lid, een lid ingevoegd, luidende:
"De bepaling voorzien in het eerste lid, e), is evenwel niet van toepassing indien de werknemer die tewerkgesteld is bij een verbonden onderneming reeds een reguliere voltijdse tewerkstelling heeft bij die verbonden onderneming of bij één of meer andere, al dan niet verbonden ondernemingen.";
d) In paragraaf 3, worden de woorden "T-2" vervangen door het woord "T".
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-b5c78c37a7f6e849c665a572 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.19, eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op da dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1c8418d57d659b261990bdb2 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 1. Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:
1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;
2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;
3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;
```

### flemish-heritage-government-decree-2014 p-6edf155aba8b5f496e6a820b (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
...
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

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

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-5e6a61260ee2c3beed4d76ce (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister stelt de modellen van het herkenningsteken voor beschermde archeologische sites, beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde stads- en dorpsgezichten vast.
De minister bepaalt de modaliteiten voor het verplicht aanbrengen van het herkenningsteken.
```

### flemish-heritage-government-decree-2014 p-86a085268bce9be2faa47954 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 3. Als de locatie niet erkend wordt als open erfgoed binnen de termijn, vermeld in paragraaf 1, 1°, wordt het verschil tussen verhoogde en gewone premie, inclusief de al toegekende premies, verrekend bij de eindafrekening en betaalt de premienemer eventueel te veel toegekende bedragen, vermeerderd met de wettelijke intresten, terug. De wettelijke intresten beginnen te lopen vanaf de dag na het verstrijken van de termijn, vermeld in paragraaf 1, 1°.
Als de locatie minder dan twaalf jaar voldoet aan de erkenningsvoorwaarden voor open erfgoed, vermeld in paragraaf 1, 2°, wordt het verschil tussen de verhoogde en de gewone premie, verminderd met 8% voor elk jaar dat volledig verstreken is, inclusief de al toegekende premies, verrekend bij de eindafrekening. De premienemer betaalt eventueel te veel toegekende bedragen, vermeerderd met de wettelijke intresten, terug. De wettelijke intresten beginnen te lopen vanaf het moment dat de locatie niet meer voldoet aan de erkenningsvoorwaarden.
```

### flemish-vlarem-ii-1995 p-b9c4db29fbf26b73d8432dc2 (context by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.2.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-a9cfcd2b9dbb68fb6ec57196 (cited by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.3.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995 p-6d8a44666367ee5cf66ec5cf (context by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.4.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat, mag alleen uitgevoerd worden door een erkende technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/4, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor apparatuur die oplosmiddelen bevat. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

### flemish-vlarem-ii-1995 p-e061048d245091fd77265e80 (context by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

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

### flemish-vlarem-ii-1995 p-d73e7686a3c03e67cd8bbc35 (cited by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 4.4.8.2. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan de hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995 p-fab6b9f990ac15ace468fe25 (context by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 4.4.8.3. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat, mag alleen uitgevoerd worden door een erkende technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/4, 2°, van het VLAREL, op voorwaarde dat hij de terugwinning uitvoert onder toezicht van een erkende technicus voor apparatuur die oplosmiddelen bevat. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.".
```

### flemish-vlarebo-2007 p-f582f247c47f0d254b0b3104 (context by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
Het percentage van de cofinanciering voor kosten als vermeld in artikel 54/15/4 is als volgt:
1° voor ondernemingen: 35%;
2° voor niet-ondernemingen andere dan natuurlijke personen: 50%;
3° voor niet-ondernemingen natuurlijke personen: 95%. In elk geval bedraagt de eigen bijdrage maximaal 500 euro.
```

### flemish-vlarebo-2007 p-52d56824866ccca2538ae2bf (cited by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
Het gecumuleerde bedrag van de cofinanciering voor het beschrijvend bodemonderzoek voor dezelfde bodemverontreiniging, dat aan een begunstigde toegekend wordt, kan niet meer dan 300.000 euro bedragen.
```

### flemish-vlarebo-2007 p-fdb90dae1fefa34e92585ec3 (context by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
Een aanvraag tot cofinanciering wordt elektronisch bij de OVAM ingediend met een volledig ingevuld, gedateerd en ondertekend aanvraagformulier. Het model van het aanvraagformulier wordt vastgesteld bij besluit van de administrateur-generaal van de OVAM en voorziet in ieder geval in de opvraging van de volgende gegevens:
1° de ligging van de grond;
2° een aan de OVAM tegenstelbare akte waaruit blijkt dat de aanvrager van de cofinanciering exploitant, gebruiker of eigenaar van de grond is;
3° voor de cofinanciering van kosten als vermeld in artikel 54/15/4, 1°, en 2°, a): een kopie van de facturen voor de kosten voor het beschrijvend bodemonderzoek. De facturen worden opgenomen in een rekeningstaat, en een gedetailleerde vorderingsstaat en een betalingsbewijs worden bijgevoegd. De administrateur-generaal van de OVAM kan een model van vorderings- en rekeningstaat vastleggen, en vormvereisten voor de facturen opleggen.
Voor kosten als vermeld in artikel 54/15/4, 1°, en 2°, a), kunnen maximaal twee aanvragen tot cofinanciering bij de OVAM worden ingediend.
Een aanvraag tot cofinanciering die niet voldoet aan de vereisten, vermeld in het eerste en tweede lid, is niet ontvankelijk.
```

### flemish-vlarebo-2007 p-a0b8ed593422cf191053c48a (context by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen :
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van de bodemsaneringswerken.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-b9d241edad9e8043c87abc8e (cited by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
Binnen de perken van de beschikbare begrotingskredieten kan de administrateur-generaal van de OVAM op aanvraag cofinanciering toekennen aan de personen, vermeld in artikel 54/15/2, voor de uitvoering van het beschrijvend bodemonderzoek voor bodemverontreiniging met PFAS als gevolg van brandbestrijding of brandblusoefening als vermeld in artikel 54/15/3.
De cofinanciering wordt toegekend met inachtneming van de verordening (EU) verordening (EU) nr. 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de de-minimissteun.
```

### flemish-vlarebo-2007 p-6a4f99ba1f8518db6985d277 (cited by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
De exploitant, gebruiker of eigenaar van de grond waarop de bodemverontreiniging met PFAS als gevolg van brandbestrijding of brandblusoefening tot stand gekomen is, komt in aanmerking voor cofinanciering.
De volgende personen, vermeld in het eerste lid, komen niet in aanmerking voor cofinanciering:
1° de exploitant, gebruiker of eigenaar die vrijgesteld is van de saneringsplicht;
2° de exploitant, gebruiker of eigenaar die als onderneming niet voldoet aan de voorwaarden voor de-minimissteunverlening;
3° de exploitant, gebruiker of eigenaar ten laste van wie een proces-verbaal of een verslag van vaststelling werd opgesteld wegens schending van het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-32fe4d9f049133800344ea4a (context by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
De uitvoering van het beschrijvend bodemonderzoek komt in aanmerking voor cofinanciering als aan de drie volgende voorwaarden voldaan is:
1° het beschrijvend bodemonderzoek heeft betrekking op bodemverontreiniging met PFAS als gevolg van brandbestrijding of blandblusoefening waarvoor de OVAM heeft beslist dat conform het Bodemdecreet een beschrijvend bodemonderzoek moet worden uitgevoerd;
2° het beschrijvend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 38, §2, van het Bodemdecreet;
3° het beschrijvend bodemonderzoek wordt of werd uitgevoerd op kosten van de persoon, vermeld in artikel 54/15/2, die de aanvraag tot cofinanciering heeft ingediend.
```

