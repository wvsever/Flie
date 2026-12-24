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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-77b839a7-7467-4aeb-8349-afc3137451eb

- inputSha256: `1faa5acea194364e452bf7f1d2bc3ca976b208567d2c37aef058684aca412977`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-273e8ffee38d7aad92867bb5 (cited), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77b839a7-7467-4aeb-8349-afc3137451eb","kind":"obligation","title":"Cleaning registration device: online transmission, secured RSZ/BOSA channel, non-falsification; data stored temporarily in the device is not proof of registration","actor":{"text":"Registration device used for cleaning presence registration under the decree.","evidenceIds":["e1"]},"action":{"text":"Must allow online electronic transmission of the art. 9 and 10 data, communicate only through a channel secured by RSZ or FOD BOSA identification and authentication, and guarantee non-falsification and security of the collected information. Data temporarily stored in the device do not constitute proof of correct registration of start, end and rest breaks (art. 4, fifth paragraph): a rule on evidential value, not an exception to the device requirements.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The device may be connected to a geolocation system (permission, not an obligation).","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Relevant to offline design: the text says temporarily stored device data are not proof; it does not itself regulate later transmission of buffered data. Do not infer that an offline queue replayed later satisfies the obligation.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged. The art. 4 statement on buffered data moves from exceptions (it derogates from nothing) into the action; exceptions are now empty."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie."},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Beleid en Ondersteuning."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen."},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes van een bepaalde persoon."},{"id":"e6","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-93775fe1-ceef-4825-9d10-0a111c8e9360

- inputSha256: `7655ffafb85a4e2390d6f183aa4ee85cfe0f738adb20f692d1c1d7c9d858edd3`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (cited), cleaning-attendance-royal-decree-2024/p-347c4f7d87d464b6cf420a08 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93775fe1-ceef-4825-9d10-0a111c8e9360","kind":"deadline","title":"Royal decree of 15 May 2024 on cleaning presence registration enters into force on 1 September 2024","actor":{"text":"The royal decree of 15 May 2024 executing arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022.","evidenceIds":["e1","e3","e2"]},"action":{"text":"Enters into force on the stated date.","evidenceIds":["e1","e2"]},"timing":[{"text":"1 September 2024.","evidenceIds":["e1","e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Do not transpose this decree to construction sites without a separate instrument.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Entry into force of the decree is distinct from the entry into force of the cleaning chapter of the Programme Act itself (art. 48 of that Act); see the regulatory register and open question Q-89d39355-56ff-4e16-8cec-2414df53de89.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) says registration of the start and end of activities and rest breaks has been mandatory since 1 September 2024 for each person carrying out certain cleaning activities, matching art. 13 of this decree; it names programme-act-2022-12-26 title 4, chapter 1, arts. 22 to 48 and chapter 2, art. 49 as legal basis (passage p-bf2d5860fa9e4739d2bb0668). Current force not certified.","Contradiction (guidance against law): rsz-checkinatwork-faq-2025-10-15 (passage p-704ad14f90013fc9041292c9; RSZ FAQ of 15 October 2025) says a tolerance period ran to 30 April 2025 and that the measure 'definitively enters into force' on 1 May 2025. cleaning-attendance-royal-decree-2024 art. 13 gives 1 September 2024. A tolerance period is enforcement practice; it does not move a commencement date."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Art. 13. Dit besluit treedt in werking op 1 september 2024."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5818f45a79f5b339e9ffdf82","quote":"Uitvoering van artikel 24"},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a5c735e6-512e-4d89-8d46-95ee073a3342

- inputSha256: `c00e0cdc66f23cd47c667f9bc95567cd17d9678e9e3187b0f4b2f3a88e940852`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-95932d6cf94cbe1ff6d35a8d (context), cleaning-attendance-royal-decree-2024/p-55e01744a8f9f2e5db68f3ca (cited), cleaning-attendance-royal-decree-2024/p-d766a665bd65894d18c75b62 (cited), cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5c735e6-512e-4d89-8d46-95ee073a3342","kind":"definition","title":"Data to communicate with each cleaning presence registration (CBSS identification number or L1, enterprise number, declaration-of-works number, RSZ timestamp)","actor":{"text":"Each cleaning presence registration under the decree.","evidenceIds":["e1"]},"action":{"text":"Communicate: one of the identification numbers of art. 8 § 1 of the CBSS Act (replaceable by the L1 receipt number for posted foreign workers or self-employed subject to Limosa notification); the enterprise number of the enterprise for which the work is done (or of the self-employed person's own or helped enterprise); the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007; and the registration time, being the RSZ timestamp on receipt of a formally valid registration of the start and end of the activities on the workplace and of rest breaks (for each person of art. 23, 1° of the Programme Act of 26 December 2022) or of the arrival on and departure from the workplace (for each person of art. 23, 2° and 3° of that Act).","evidenceIds":["e1","e2","e3","e4","e5","e6","e8","e9"]},"conditions":[{"text":"Art. 10 lists the information derived from those identifiers (identity, workplace location, capacity, employer or principal details, database registration time).","evidenceIds":["e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. The decree is not the regime for ordinary attendance registration on temporary or mobile construction sites, which stays under chapter V, section 4 of the Welfare Act and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","The legal time of registration is the RSZ timestamp, not the device or app time. The declaration-of-works reference links this regime to art. 30bis declarations; check how RSZ applies it to cleaning sites without a declaration.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged. Action: art. 9, 4° now says which events carry the RSZ timestamp for which category of person."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"Bij elke registratie dienen de volgende gegevens te worden meegedeeld:"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"Voor buitenlandse werknemers die in Belgi"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht"},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e6","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige registratie van:"},{"id":"e7","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-d766a665bd65894d18c75b62","quote":"De inlichtingen voortvloeiend uit de in artikel 9 vermelde unieke identificatienummers zijn:"},{"id":"e8","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1"},{"id":"e9","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-55e01744a8f9f2e5db68f3ca","quote":"de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2"},{"id":"e10","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e10"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 9, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91

- inputSha256: `e1892ff7ae5c1858499ec23e02eb5f7570cfbc680881abc7eb9359656ccee6b0`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-5208533ad9be31af313c2377 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (cited), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91","kind":"obligation","title":"Cleaning presence registration by another automatic method must use the RSZ electronic interface and give guarantees equivalent to on-site registration","actor":{"text":"User of an alternative automatic registration method (other than a registration device at the workplace) for presence registration under the Programme Act of 26 December 2022.","evidenceIds":["e1","e2"]},"action":{"text":"Register through the RSZ-provided electronic interface, immediately and under the user's responsibility, using secured applications requiring prior RSZ or FOD BOSA identification, with data identical to arts. 9 and 10, a positive acknowledgement of receipt, the same form and coherence checks and a link to an authenticated sender.","evidenceIds":["e1","e3","e4","e5","e6"]},"conditions":[{"text":"Devices outside the workplace may be used only if they meet the same functional, technical and security requirements as the device and means of arts. 4 and 5 used at the workplace.","evidenceIds":["e2"]}],"timing":[{"text":"Registration at the moment the art. 23, 1° person begins and ends activities and rest breaks, or the art. 23, 2° and 3° person arrives at and leaves the workplace; immediate entry in the database.","evidenceIds":["e1","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Do not transpose this decree to construction sites without a separate instrument.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Whether a third-party application such as Flie could qualify as an 'other automatic registration method' depends on RSZ's interface and acceptance; this proposition does not establish that any product qualifies.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (not archived: only VAT Code arts. 48, 49, 53 and 60 are registered). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning"},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;"},{"id":"e6","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze worden gelinkt aan de identiteit van een geauthentificeerde verzender"},{"id":"e7","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-06dcbc67-54ba-4c67-bff5-e5abfce56883

- inputSha256: `a513757ace4162f6442b78910f8a7f45aedc70d2d1e3a31f09c6aa6ec36ab329`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (cited), collective-agreements-act-1968/p-25af1a0f9166f7f0d871dec5 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06dcbc67-54ba-4c67-bff5-e5abfce56883","kind":"obligation","title":"New employer on transfer of an undertaking must respect the collective agreement binding the former employer","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-f7af872a5b2e30a00d83a99b","quote":"Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"4. alle werknemers van een gebonden werkgever."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"The new employer after a full or partial transfer of an undertaking.","evidenceIds":["e1"]},"action":{"text":"Must respect the collective agreement that bound the former employer until that agreement ceases to have effect.","evidenceIds":["e1"]},"conditions":[{"text":"The agreement bound the former employer (art. 19 lists who is bound, including all employees of a bound employer).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Until the agreement ceases to have effect.","evidenceIds":["e1"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Interaction with NAR CAO no. 32bis on transfer of undertakings is not researched here.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20, Art. 19."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf

- inputSha256: `62514afc00a3de2d1d517e5c60fca4e1b2add068a31f7c6ba5f34ae81b44ea66`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-e64f2b303cd1218bcf6c32ec (context), collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (cited), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf","kind":"reference","title":"Individual contract tacitly modified by a collective agreement stays unchanged after the agreement ends","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-03e4b22bcc9d54648c854b1d","quote":"De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Employer and employee whose individual employment contract was tacitly modified by a collective agreement.","evidenceIds":["e1"]},"action":{"text":"The individual contract keeps the modified terms when the collective agreement ceases to have effect.","evidenceIds":["e1"]},"exceptions":[{"text":"The collective agreement itself may stipulate otherwise.","evidenceIds":["e1"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Which clauses are 'tacitly incorporated' is a matter of case law and doctrine not researched here. For Flie: an expired agreement's rate or condition may survive in individual contracts; do not drop it automatically when an agreement ends.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 23."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cd667035-d177-4513-9c71-46c59c7edbbd

- inputSha256: `1920636b8a629c51c9e94d6fe73bbe059c90b423f3a38ccc0834ea499628ba1d`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (cited), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd667035-d177-4513-9c71-46c59c7edbbd","kind":"obligation","title":"Mandatory contents of a collective labour agreement, including entry-into-force date and amended agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"In de overeenkomst moet het volgende voorkomen :"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"7. de datum waarop de overeenkomst wordt gesloten;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>"}],"actor":{"text":"Parties concluding a collective labour agreement.","evidenceIds":["e1"]},"action":{"text":"Must state in the agreement: the organisations, the joint body, the signatories, the scope (persons, sector, undertakings, territory), duration or termination terms, the entry-into-force date if different from conclusion, the conclusion date, signatures, enterprise numbers for company agreements, and the date and registration number of agreements it amends, extends or repeals.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Scope need not be stated where the agreement applies to all employers and employees under the joint body that concluded it.","evidenceIds":["e2"]}],"exceptions":[{"text":"An agreement that does not meet art. 16 (or arts. 13 and 14) is refused for deposit.","evidenceIds":["e7"]}],"timing":[{"text":"If no separate date is stated, the agreement enters into force on its conclusion date.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Useful for Flie's agreement metadata (registration number, conclusion date, entry into force, duration, amended agreements). The art. 16 items are read from the agreement text itself; Gazette deposit notices (art. 25) only summarise them. Deposit is refused for non-compliance (art. 18, para. 2).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-03-01","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 18, Art. 16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33

- inputSha256: `4589c2275e1cdbfc27c77b66196be810edf1041b3fafb0f99441c14a71dbbf7b`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33","kind":"deadline","title":"Normative clauses of a joint-committee agreement bind all employers in its scope 15 days after Gazette notice, unless a written individual clause departs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Employers and employees in the joint committee's remit and in the agreement's scope who are not bound under art. 19 (not signatories or members of signatory organisations).","evidenceIds":["e1"]},"action":{"text":"The clauses on individual employer-employee relations of a joint-body agreement bind them.","evidenceIds":["e1"]},"conditions":[{"text":"The employer belongs to the joint body's remit and falls within the agreement's scope as defined in the agreement.","evidenceIds":["e1"]}],"exceptions":[{"text":"A written clause in the individual employment contract that conflicts with the agreement prevails; in the art. 51 hierarchy the written individual agreement ranks above a non-generally-binding joint-body agreement for an unaffiliated employer.","evidenceIds":["e2","e5","e6"]}],"timing":[{"text":"Applies fifteen days after publication of the notice in the Belgian Official Gazette under art. 25 (subject, date, duration, scope, place of deposit).","evidenceIds":["e3","e4"]}],"quantities":[{"text":"15 days after the Gazette notice.","evidenceIds":["e3"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","This is the mechanism by which the Gazette deposit notices (e.g. cao-deposit-notice-2023-12-15, cao-deposit-notice-2026-04-23) matter: the 15-day period runs from the notice. Day-counting conventions are not verified. Generally binding royal decrees (arts. 28-34) are a separate mechanism and override written individual clauses in the art. 51 hierarchy.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 26, Art. 25, Art. 51."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-da8edebf-af44-46a8-a617-c79fa71e159c

- inputSha256: `fcb1da8fc02f64b597777ad179a3895438a3bc89d3700930c0a0e27949e4d143`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (context), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da8edebf-af44-46a8-a617-c79fa71e159c","kind":"obligation","title":"Accession to a collective agreement requires consent of all parties and must be written","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-0515610c7e946541a576bd85","quote":"Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-0515610c7e946541a576bd85","quote":"Toetreding geschiedt, op straffe van nietigheid, schriftelijk."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Organisations and employers that did not conclude the agreement.","evidenceIds":["e1"]},"action":{"text":"May accede to the agreement with the consent of all its parties; accession must be in writing on pain of nullity, and binds the acceding party from accession.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The agreement may provide otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Bound from the date of accession.","evidenceIds":["e3"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Accession is also deposited under art. 18.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 17, Art. 19."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e9e2edd6-2348-40be-80e8-20c20f4fed19

- inputSha256: `d846cb1422232b7a41077061ed910d5a644ec0d17dea88109c602e1185594445`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-bfc5ba70d9236c2d317a7fe8 (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (cited), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (context), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (cited), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9e2edd6-2348-40be-80e8-20c20f4fed19","kind":"obligation","title":"Duration of a collective agreement and written termination on pain of nullity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Opzegging geschiedt, op straffe van nietigheid, schriftelijk."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Each party to a collective agreement.","evidenceIds":["e2"]},"action":{"text":"May terminate an open-ended agreement or a fixed-term agreement with renewal clause, unless the agreement provides otherwise; termination must be in writing on pain of nullity and is deposited under art. 18.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"The agreement is concluded for a fixed term, an indefinite term, or a fixed term with renewal clause.","evidenceIds":["e1"]}],"exceptions":[{"text":"Partial termination only where the agreement expressly allows it.","evidenceIds":["e3"]},{"text":"The agreement itself may exclude or regulate termination.","evidenceIds":["e2"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Notice periods and modalities depend on each agreement (art. 16, 5°). For Flie: an agreement's end date or termination must be checked against the agreement and its deposit, not assumed.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-03-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 18, Art. 15. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f890a0ca-8581-4808-9127-ba506aff45c4

- inputSha256: `096b53a7888aa0d66381f4b69d17e006670287ff2a482e41a88b5a568926a9bf`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-8462a02d0ef836167a2befdd (context), collective-agreements-act-1968/p-dd2d9e3842ad989d3b7346ad (cited), collective-agreements-act-1968/p-eeac7a0af724ca73ebcc1af7 (cited), collective-agreements-act-1968/p-773bce9afb1625f27c693bdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f890a0ca-8581-4808-9127-ba506aff45c4","kind":"definition","title":"Personal scope of the collective agreements act: employees, employers, organisations, assimilated persons and exclusions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"3. Deze wet is niet van toepassing op :"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"(4. werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.)"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"<W 2022-12-26/27, art. 3, 034; Inwerkingtreding : 06-02-2023>"}],"actor":{"text":"Employees, employers and organisations; persons working under the authority of another person other than under an employment contract are assimilated to employees, and those who employ them to employers.","evidenceIds":["e1","e2"]},"action":{"text":"The Act applies to them; nullity of the employment contract cannot be invoked against its application in the cases listed in art. 2, para. 2.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Assimilation excludes the persons covered by the Act of 18 July 2018 (economic recovery, associative work) where art. 26 of that Act is met, and persons earning the remuneration of art. 90, first para., 1° bis Income Tax Code.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 2, para. 3 excludes, among others, staff of the State, Communities, Regions, provinces, municipalities and their public institutions (with listed exceptions), staff of foreign public authorities (with exceptions), trainees in vocational training centres, subsidised staff of free education, PWA workers and certain persons employed under art. 17 of the royal decree of 28 November 1969.","evidenceIds":["e4","e5","e6"]},{"text":"The King may extend the Act wholly or partly to excluded public-sector persons by deliberated royal decree.","evidenceIds":["e7"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","For a private construction employer the exclusions are unlikely to apply, but the employer's own category is not verified here. Footnote 7 deletions ('[7 ...]7') are not reproduced in the archived text.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-06","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-db28f869-44f3-4ffa-ac97-b79c43071bfc

- inputSha256: `3b0c4c9c06c9ac5d2516b00b7aa58ca76ee101dfa07cc660cc69e073fb20599b`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-7744be163d22f8d3dce2fd99 (context), dimona-royal-decree-2002/p-c9add839c3a5e69398edb453 (cited), dimona-royal-decree-2002/p-383c723c1867d3d705485d7c (context), dimona-royal-decree-2002/p-ceebf788a16547c797f1671e (context), dimona-royal-decree-2002/p-f125515e82f072faaa76d961 (cited), dimona-royal-decree-2002/p-85480e90dbf748cb10295dcc (context), dimona-royal-decree-2002/p-45118158c16774ab680d4ca8 (context), dimona-royal-decree-2002/p-afcc666280f409bcce311959 (cited), dimona-royal-decree-2002/p-059f4452a729911af3bc6887 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db28f869-44f3-4ffa-ac97-b79c43071bfc","kind":"reference","title":"The King may change the Dimona scope and the declared data by deliberated royal decree","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het toepassingsgebied wijzigen."},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"de in de artikelen 4 tot en met 9 bedoelde gegevens wijzigen en bepalen dat bijkomende gegevens in de aangifte moeten worden opgenomen."},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-f125515e82f072faaa76d961","quote":"In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen."},{"id":"e4","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"<Ingevoegd bij W 2002-12-24/31, art. 206; Inwerkingtreding : 01-01-2003>"},{"id":"e5","sourceId":"dimona-royal-decree-2002","passageId":"p-afcc666280f409bcce311959","quote":"Inwerkingtreding : 1 januari 2003"}],"actor":{"text":"The King, by royal decree deliberated in the Council of Ministers.","evidenceIds":["e1"]},"action":{"text":"May change the scope and the data referred to in arts. 4 to 9, and require additional data.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Inserted by Act of 24 December 2002, in force 1 January 2003. Any implementing decree after 31 March 2022 is not in the archive; the data set must be taken from the current official Dimona contract.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12ter, Art. 14. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a

- inputSha256: `c0a0b14b8bf9a33751470424dfe1207b8f6efb73e966edbc46fa3e2643901d8d`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-cb5fed4974108b53302c68de (context), dimona-royal-decree-2002/p-e2065431f26a0d48fc7dde59 (cited), dimona-royal-decree-2002/p-d3c39f5d951b9639cf9a23fe (context), dimona-royal-decree-2002/p-98327094f52e4ba9f19b720b (context), dimona-royal-decree-2002/p-32343b9ac5a45ae8f23be148 (cited), dimona-royal-decree-2002/p-f73e2a1eea659b4830be85f8 (context), dimona-royal-decree-2002/p-df488782640fee1bf1dbb84f (context), dimona-royal-decree-2002/p-6c1e111815a9cc647d72a4f7 (cited), dimona-royal-decree-2002/p-1a7c4230f3c9646a2f203401 (context), dimona-royal-decree-2002/p-45118158c16774ab680d4ca8 (context), dimona-royal-decree-2002/p-afcc666280f409bcce311959 (cited), dimona-royal-decree-2002/p-059f4452a729911af3bc6887 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a","kind":"deadline","title":"Dimona entry declaration due at the latest when the worker starts work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-e2065431f26a0d48fc7dde59","quote":"De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat."},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-32343b9ac5a45ae8f23be148","quote":"Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat."},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-6c1e111815a9cc647d72a4f7","quote":"Na ontvangst van de aangifte van indiensttreding, bedoeld in de artikelen 4 tot en met 8, deelt de instelling onmiddellijk een Dimona-nummer mee aan de werkgever."},{"id":"e4","sourceId":"dimona-royal-decree-2002","passageId":"p-afcc666280f409bcce311959","quote":"Inwerkingtreding : 1 januari 2003"}],"actor":{"text":"Employer declaring an entry into service.","evidenceIds":["e1"]},"action":{"text":"Must communicate the entry data at the latest at the moment the worker starts performing work; the institution then immediately gives a Dimona number.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"At the latest at the start of the worker's performance.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative arts. 8 and 10 (passages p-e2065431f26a0d48fc7dde59 and p-6c1e111815a9cc647d72a4f7, neighbouring) read with the report passage. For Flie: a check-in cannot itself be a Dimona; show missing Dimona as unknown/unconfirmed, never as filed.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 8, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1632c950-82b8-460c-a6ee-a6130e87be84

- inputSha256: `d2a54735c9c51869d013e22bc6eb326c21ab3b2bf7b006f3246102e1b067e19e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (context), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (cited), employment-contracts-act-1978/p-4d23906ceec946edee0900ec (context), employment-contracts-act-1978/p-b1bb079d828144efa40a1912 (context), employment-contracts-act-1978/p-b501366fff4b81727ff0aaee (cited), employment-contracts-act-1978/p-b4588adc6f6c492c1cfe8cb1 (cited), employment-contracts-act-1978/p-2f23e22860dc770fe9c88976 (context), employment-contracts-act-1978/p-6e84e365305c5a137ed37b5f (context), employment-contracts-act-1978/p-2400fd446a6de41f5c360b48 (cited), employment-contracts-act-1978/p-9f8478b4d71842e23bc0c19b (cited), employment-contracts-act-1978/p-b94c2313351d6a3e81d08133 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1632c950-82b8-460c-a6ee-a6130e87be84","kind":"financial","title":"White-collar employee keeps the wage for the first thirty days of incapacity, subject to the exceptions of arts. 70, 73 and 73/1 and the refusal grounds of art. 31 §§ 3/1 and 4","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-b4588adc6f6c492c1cfe8cb1","quote":"van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-b4588adc6f6c492c1cfe8cb1","quote":"(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-9f8478b4d71842e23bc0c19b","quote":"(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-9f8478b4d71842e23bc0c19b","quote":"is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-b4588adc6f6c492c1cfe8cb1","quote":"<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>"},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-9f8478b4d71842e23bc0c19b","quote":"<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Employer of a white-collar employee (bediende) hired for an indefinite period, or for at least three months, or for a defined job normally requiring at least three months.","evidenceIds":["e1"]},"action":{"text":"Continues to pay the wage for the first thirty days of incapacity due to illness or accident.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 70, third paragraph: a white-collar employee employed under art. 17 § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, and in compliance with all the conditions laid down in art. 17 of that royal decree, has no right to wage for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, unless a collective agreement declared generally binding by the King provides it.","evidenceIds":["e2","e3"]},{"text":"Art. 73 § 1, first paragraph: for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, the art. 70 wage is not owed again when a new incapacity occurs within the first eight weeks after the end of a period of incapacity for which the art. 70 or 71 wage was paid. The words 'eight weeks' were inserted by the Act of 19 December 2025 (W 2025-12-19/20, art. 38), in force 1 January 2026 per the archived footnote; that Act and any transitional rules are not archived.","evidenceIds":["e4","e7"]},{"text":"Art. 73 § 1, second paragraph (exception to the relapse rule): the wage is nevertheless owed (1°) for the remaining part of the thirty-day period if the first period of incapacity did not give rise to payment of the wage for the whole thirty days, and (2°) if the employee produces a medical certificate showing that the new incapacity is due to another illness or another accident.","evidenceIds":["e5","e6"]},{"text":"Art. 73 § 2: for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, the art. 70 wage is not owed to the employee (a) who had an accident during physical exercise in a sports competition or exhibition for which the organiser charges admission and the participants receive pay in any form, or (b) whose incapacity results from a serious fault (zware fout) the employee committed.","evidenceIds":["e8","e9","e10"]},{"text":"Art. 73/1: by derogation from the preceding provisions of the chapter, no wage is payable by the employer during the period of performing adapted or other work under art. 100 § 2 of the coordinated Health Insurance Act of 14 July 1994 for incapacity due to an illness other than an occupational disease, or an accident other than a work accident or commuting accident, that arose during that period. The words 'tijdens de periode van uitvoering' were inserted by W 2025-12-19/20, art. 41, in force 1 January 2026 per the archived footnote. This exclusion is also stated in lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a.","evidenceIds":["e11","e12"]},{"text":"Art. 31 § 3/1 (inserted by W 2013-12-26/08, art. 61, in force 1 January 2014 per the archived footnote): the right to the art. 70 wage may be refused (the text uses the passive 'kan ... worden ontzegd', a discretionary refusal, not an automatic loss) for the days of incapacity preceding the day of the notification, submission or control, when the employee, contrary to art. 31 § 2, first paragraph, and save force majeure, fails to inform the employer immediately of the incapacity; or, contrary to art. 31 § 2, third paragraph, fails to submit the medical certificate within the prescribed period; or, contrary to art. 31 § 3, and save legitimate reason, evades the medical control. Any one of the three grounds suffices. The notification and certificate duties themselves are stated in lk-5a9b2e15-d768-4124-95d3-d6ce682831ea.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Art. 31 § 4, third sentence: from the date of the first control examination to which the employee was invited, or of the control doctor's first home visit, the right to the art. 70 wage may be refused, except for the period of incapacity that is not disputed. Art. 31 § 6: without prejudice to § 4, the wage is owed for the period for which the employee was recognised as unfit for work following the settlement of the medical dispute (arbitration under art. 31 § 5).","evidenceIds":["e18","e19"]}],"timing":[{"text":"First 30 days of incapacity.","evidenceIds":["e1"]}],"quantities":[{"text":"Wage for 30 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 70. Article 71 (short employee contracts) and 73 were not read. Bereavement-day counting is in a separate proposition.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns pay kept during a white-collar employee's incapacity, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","LR5 improvement 2026-12-11: after the reviews in package lp-87cd247232a376b63cf73938, arts. 73 (p-b501366fff4b81727ff0aaee) and 73/1 (p-b4588adc6f6c492c1cfe8cb1) of the archived consolidated text were read and their limits on the art. 70 wage added as exceptions with verbatim quotes (e4-e12); the art. 70, third paragraph exception now states its condition of compliance with all conditions of art. 17 of the royal decree of 28 November 1969 (e3); the title no longer presents that exception as the only one. The Act of 19 December 2025 (W 2025-12-19/20), which set the eight-week relapse window in art. 73 § 1 and amended art. 73/1 from 1 January 2026, is not archived: its wording of the former rule and any transitional rules (for example for incapacities or earlier guaranteed-wage periods before 1 January 2026) are unverified and stay unknown. Earlier limitation 'Article 71 (short employee contracts) and 73 were not read' is superseded for art. 73; art. 71 remains outside this proposition. Existing quotes e1 and e2 are unchanged.","LR5 improvement 2026-12-11: after the reviews in package lp-b8b2e2e71d662febcac0f2ed, art. 31 §§ 3/1, 4 and 6 of the archived consolidated text (p-2400fd446a6de41f5c360b48, p-9f8478b4d71842e23bc0c19b) were read and added as limits on the art. 70 wage with verbatim quotes (e13-e19); the title now names them. Both are refusal powers ('kan ... worden ontzegd'), not automatic exclusions; whether a refusal is justified in a given case (force majeure, legitimate reason, the prescribed certificate period set by collective agreement or work rules) is a fact to be established and stays unknown here. Other limits may exist outside the articles read (for example art. 71 for short contracts, art. 31/2 on incapacity during annual holiday, collective agreements); the listed exceptions are not exhaustive."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e20","e21","e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 73, Art. 73/1, Art. 70, Art. 31. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955

- inputSha256: `c455afe957ad37d595b5c075c7ccf8bf83d1798eccbaf88e54b6b7f993fa2d63`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (context), employment-contracts-act-1978/p-9a274f2adab4901f1697823c (cited), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955","kind":"obligation","title":"Leave for compelling reasons (at least ten working days a year) and care leave of up to five days for serious medical reasons","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"Dit attest mag de medische reden zelf niet vermelden."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"en eindigt een maand na de opname ervan"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"stelt zijn werkgever hier vooraf van in kennis."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employee.","evidenceIds":["e1"]},"action":{"text":"May be absent for compelling reasons as set by NAR agreement or royal decree; within that, up to five days a year of care leave for a household or family member with a serious medical reason, supported by a doctor's certificate that must not state the medical reason.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Care leave: prior notice and a certificate as soon as possible.","evidenceIds":["e4","e7","e8"]}],"timing":[{"text":"Dismissal protection for care leave from notice until one month after the leave.","evidenceIds":["e6"]}],"quantities":[{"text":"At least 10 working days per year for compelling reasons; care leave max 5 days, counted against them.","evidenceIds":["e2","e3","e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Pay during compelling-reason leave is set elsewhere (NAR CAO no. 45, not read). For Flie: store only the fact of a certificate, never a medical reason.","No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (prior notice, certificate as soon as possible). No claim text changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-33499f3f-cf77-478a-965e-f6251b246055

- inputSha256: `1158d44b640567de5c8580e74e4514bb274f044ee3410fa24b4c410cb1f87065`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-4cd7c04021223aecd74b5524 (context), employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (cited), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (context), employment-contracts-act-1978/p-f1402f477e596ee006c5045d (context), employment-contracts-act-1978/p-e900bc22f5372b9d493768e1 (cited), employment-contracts-act-1978/p-08ecacc5661819c036aa87de (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33499f3f-cf77-478a-965e-f6251b246055","kind":"threshold","title":"Arbitration clause valid only for senior employees above an indexed annual wage threshold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e900bc22f5372b9d493768e1","quote":"De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"<KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer and white-collar employee.","evidenceIds":["e1"]},"action":{"text":"An arbitration clause, otherwise excluded by article 13, is valid only for an employee earning above the threshold who is in charge of day-to-day management or has comparable management responsibility for a division or business unit.","evidenceIds":["e1","e3","e4"]},"quantities":[{"text":"Annual wage above EUR 32,200 (indexed; last archived note EUR 66,441 from 1 January 2016).","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 69. Article 13 was not read. Current indexed amount not verified.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Opus, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns arbitration clauses in employment contracts of senior white-collar employees, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Art. 13 (no prior agreement to arbitrate disputes arising from the contract) is saved and now quoted, and the division or business-unit management alternative of art. 69 is quoted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-01-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 69, Art. 13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-36cf8ff6-4247-4299-a506-3d23fee72fc5

- inputSha256: `fdc0c77641efa6aa634b23b3dfa77ce02399be705535e6039089d0993a620497`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-97304b50e9d72a9b5122165e (context), employment-contracts-act-1978/p-0db8b87f75a395f4ba491d6b (cited), employment-contracts-act-1978/p-bd67086c57570ba91f50d38d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36cf8ff6-4247-4299-a506-3d23fee72fc5","kind":"reference","title":"Employment contract signed with eID-level electronic signature equals a handwritten paper contract; neither party can be forced to use it; archiving for five years after the contract ends","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-0db8b87f75a395f4ba491d6b","quote":"wordt gelijkgesteld met een papieren arbeidsovereenkomst ondertekend door middel van een handgeschreven handtekening."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-0db8b87f75a395f4ba491d6b","quote":"De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten in te voeren."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-0db8b87f75a395f4ba491d6b","quote":"De werknemer kan niet worden verplicht om een arbeidsovereenkomst door middel van een elektronische handtekening aan te gaan."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-0db8b87f75a395f4ba491d6b","quote":"Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-0db8b87f75a395f4ba491d6b","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-0db8b87f75a395f4ba491d6b","quote":"<W 2007-06-03/81, art. 5, 068; Inwerkingtreding : 02-08-2007>"}],"actor":{"text":"Employer and employee concluding an employment contract electronically.","evidenceIds":["e1"]},"action":{"text":"A contract signed with the eID electronic signature (or one with equal security guarantees) is equivalent to a handwritten paper contract; a copy is stored with an electronic archiving service provider.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Neither the employer nor the employee can be obliged to use electronic contracting.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Archiving free of charge for the employee until five years after the contract ends.","evidenceIds":["e4"]}],"quantities":[{"text":"Five years.","evidenceIds":["e4"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The archiving provider must meet the qualified electronic archiving conditions of Book XII Code of Economic Law. For Flie: Flie is not a qualified archiving service; do not present in-app acceptance as a signed employment contract. Justel flags an amendment of art. 3bis with undetermined entry into force.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-02","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 3bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### cleaning-attendance-royal-decree-2024 p-273e8ffee38d7aad92867bb5 (cited by lk-77b839a7-7467-4aeb-8349-afc3137451eb)

```text
Art. 4. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens bedoeld in artikelen 9 en 10 mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Beleid en Ondersteuning.
De gegevens met betrekking tot het tijdstip van de elektronische registraties kunnen worden uitgevoerd via meerdere interactieve elektronische applicaties die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes van een bepaalde persoon.
```

### cleaning-attendance-royal-decree-2024 p-598e2e53e1da91a14f50da5c (context by lk-77b839a7-7467-4aeb-8349-afc3137451eb)

```text
Art. 5. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het moet ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens.
Het betreft:
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door de Rijksdienst voor Sociale Zekerheid om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem en de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen
```

### cleaning-attendance-royal-decree-2024 p-930ded451a7a0f02c3f5c921 (context by lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-a5c735e6-512e-4d89-8d46-95ee073a3342, lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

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
Dossiernummer : 2024051511
Naar boven
Naar boven
```

### cleaning-attendance-royal-decree-2024 p-dbf311161c031ea68e7eb3f6 (cited by lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-a5c735e6-512e-4d89-8d46-95ee073a3342, lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Titel
2024200512
15 MEI 2024. - Koninklijk besluit tot uitvoering van de artikelen 24, § 1, tweede lid, 25, § 3, 31 en 37, vijfde lid van de programmawet van 26 december 2022
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 3 juni 2024
Nummer: 2024200512
bladzijde: 69792
Dossiernummer: 2024-05-15/11
Inwerkingtreding : 1 september 2024
```

### cleaning-attendance-royal-decree-2024 p-5818f45a79f5b339e9ffdf82 (cited by lk-77b839a7-7467-4aeb-8349-afc3137451eb, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-a5c735e6-512e-4d89-8d46-95ee073a3342, lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Inhoudstafel
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (context by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### cleaning-attendance-royal-decree-2024 p-347c4f7d87d464b6cf420a08 (context by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 1-2
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### cleaning-attendance-royal-decree-2024 p-95932d6cf94cbe1ff6d35a8d (context by lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Art. 8. De Rijksdienst voor Sociale Zekerheid bewaart de gegevens gedurende minstens 3 jaar en hoogstens 11 jaar in geval van fraude en staat garant voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-55e01744a8f9f2e5db68f3ca (cited by lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Art. 9. Bij elke registratie dienen de volgende gegevens te worden meegedeeld:
1° één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
Voor buitenlandse werknemers die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers.
Voor buitenlandse zelfstandigen die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken zelfstandige, actieve vennoot, zaakvoerder, meewerkende echtgenoot of helper het voorwerp moet zijn van de in artikel 153 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde zelfstandigen;
2° het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht of, in het geval van een zelfstandige, een actieve vennoot, een zaakvoerder, een meewerkende echtgenoot of een helper, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;
3° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
4° het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige registratie van:
- het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022;
- de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet.
De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden.
De Rijksdienst voor Sociale Zekerheid behoudt zich het recht voor andere beschikbare gegevens te raadplegen of te combineren mits dit het mogelijk maakt er rechtstreeks of onrechtstreeks krachtens dit besluit vereiste gegevens uit af te leiden.
```

### cleaning-attendance-royal-decree-2024 p-d766a665bd65894d18c75b62 (cited by lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Art. 10. De inlichtingen voortvloeiend uit de in artikel 9 vermelde unieke identificatienummers zijn:
1° voor de identificatiegegevens van de natuurlijke persoon: naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats: naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de werkplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de werkplaats.
Volgende hoedanigheden worden in aanmerking genomen: werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever of gelijkgesteld;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is: het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of één van de nummers bedoeld in artikel 8, § 1 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
HOOFDSTUK III. - Uitvoering van artikel 31 van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-c592341104ba9553ccff9876 (context by lk-a5c735e6-512e-4d89-8d46-95ee073a3342)

```text
Art. 11. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om:
1° de in artikel 23, 2°, van de programmawet van 26 december 2022 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 23 van de programmawet van 26 december 2022 bedoelde natuurlijke personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die vaststellen dat de sociale persoonsgegevens niet op nauwkeurige, volledige of juiste wijze zijn opgeslagen, kunnen een aanvraag tot rechtzetting indienen bij de Rijksdienst voor Sociale Zekerheid.
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die hun recht tot rechtzetting uitoefenen, zullen, ter ondersteuning van hun aanvraag, alle bewijsstukken die in aanmerking kunnen worden genomen, moeten indienen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK IV. - Uitvoering van artikel 37, vijfde lid, van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-5208533ad9be31af313c2377 (context by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Tekst
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-c33a7a892909be8feb206fc3 (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Artikel 1. De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022 evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### cleaning-attendance-royal-decree-2024 p-5970ab0a19f991b3d6ce4724 (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Art. 2. De registraties uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats:
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 9 en 10;
3° ze worden uitgevoerd op het ogenblik dat:
- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;
- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.
Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 9, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender, dit wil zeggen een verzender die de procedure van authenticatie gevolgd heeft, bepaald in het kader van het gebruik van applicaties die ter beschikking worden gesteld op de portaalsite van de sociale zekerheid, opdat hij zich daarna kan authentifieren wanneer hij meldingen doet via de ter beschikking gestelde beveiligde kanalen.
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (cited by lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-da8edebf-af44-46a8-a617-c79fa71e159c)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-25af1a0f9166f7f0d871dec5 (context by lk-06dcbc67-54ba-4c67-bff5-e5abfce56883)

```text
Art. 21. De werkgever, wiens lidmaatschap van een door een overeenkomst gebonden organisatie een einde neemt, blijft door die overeenkomst gebonden totdat een wijziging erin wordt aangebracht die een aanmerkelijke verandering in de daaruit voortspruitende verplichtingen tot gevolg heeft.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (cited by lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-06dcbc67-54ba-4c67-bff5-e5abfce56883, lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### collective-agreements-act-1968 p-e64f2b303cd1218bcf6c32ec (context by lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf)

```text
Art. 22. Wanneer een door een overeenkomst gebonden organisatie ontbonden wordt, blijven de ingevolge die overeenkomst geregelde individuele betrekkingen tussen werkgever en werknemer van toepassing op de leden van die organisatie, totdat een wijziging in de overeenkomst wordt aangebracht die een aanmerkelijke verandering in die betrekkingen tot gevolg heeft.
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (cited by lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-0b0d6e78-56cf-4318-8c5a-3b84443ff9cf, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-70eb1d9c62e2200d41a2baf9 (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 15. De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen. Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt.
Opzegging geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-7e3db4a46db79635f21cedba (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 16.In de overeenkomst moet het volgende voorkomen :
1. de benaming van de organisaties die de overeenkomst aangaan;
2. de benaming van het paritair orgaan, indien de overeenkomst in zulk orgaan wordt aangegaan;
3. de identiteit van de personen die de overeenkomst sluiten en, indien zij buiten een paritair orgaan wordt aangegaan, de hoedanigheid waarin die personen optreden en eventueel de functie die zij in hun organisatie bekleden;
4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt, tenzij deze toepassing vindt op alle werkgevers en werknemers die ressorteren onder het paritair orgaan waarin de overeenkomst is gesloten;
5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging van de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding;
6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;
7. de datum waarop de overeenkomst wordt gesloten;
8. de handtekening van de personen die overeenkomstig artikel 14 tot ondertekenen bevoegd zijn of de in dit artikel bedoelde vermelding;
[1 9. het ondernemingsnummer of de ondernemingsnummers voor overeenkomsten gesloten voor een onderneming of voor een groep van ondernemingen;
de vestigingseenheidsnummers van de entiteiten waar de overeenkomst van toepassing is, in de gevallen dat de onderneming of de ondernemingen uit meerdere zelfstandige entiteiten bestaat.]1
[2 10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven.]2
----------
(1)<W 2010-04-28/01, art. 109, 023; Inwerkingtreding : 10-05-2010>
(2)<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>
```

### collective-agreements-act-1968 p-0515610c7e946541a576bd85 (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-da8edebf-af44-46a8-a617-c79fa71e159c, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 17. Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt.
Toetreding geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### collective-agreements-act-1968 p-bfc5ba70d9236c2d317a7fe8 (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 14. De overeenkomst wordt ondertekend door de personen die ze namens hun organisatie of in eigen naam aangaan. Deze handtekeningen kunnen worden vervangen door :
1. de vermelding dat de voorzitter en de secretaris van het paritair orgaan de door de leden goedgekeurde notulen van de vergadering hebben ondertekend;
2. de handtekening van een lid van elke organisatie die vertegenwoordigd is in het paritair orgaan waarin de overeenkomst is gesloten;
3. de handtekening van degene die de partijen bij een arbeidsgeschil heeft verzoend en die bevestigt dat de partijen hun instemming met het protocol van verzoening hebben betuigd.
```

### collective-agreements-act-1968 p-8462a02d0ef836167a2befdd (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Artikel 1. In deze wet wordt verstaan onder :
1. de overeenkomst : de collectieve arbeidsovereenkomst;
2. de Minister : de Minister tot wiens bevoegdheid de arbeid behoort;
3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;
4. organisatie : de in artikel 3 bedoelde representatieve werknemers- en werkgeversorganisaties.
```

### collective-agreements-act-1968 p-dd2d9e3842ad989d3b7346ad (cited by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 2.§ 1. Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties.
Voor de toepassing van deze wet worden gelijkgesteld met :
1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [3 , behoudens de personen in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]3 [7 ...]7;
2. werkgevers : de personen die de onder 1 bedoelde personen te werk stellen;
3. een arbeidsovereenkomst : de arbeidsverhoudingen tussen de met werknemers en werkgevers gelijkgestelde personen;
4. een bedrijfstak : de groepen van met werkgever gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
5. een onderneming : de inrichtingen van de met werkgevers gelijkgestelde personen;
[4 6. de handtekening : [8 de gekwalificeerde elektronische handtekening]8, in de zin van artikel 3, § 12, van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG.]4
§ 2. De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet, wanneer arbeid wordt verricht :
1. ingevolge een arbeidsovereenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2. in speelzalen;
[6 3° door een werknemer die zich prostitueert.]6
§ 3. Deze wet is niet van toepassing op :
1. [9 degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten, de daaronder ressorterende openbare instellingen en de instellingen van openbaar nut met uitzondering van de hieronder opgesomde rechtspersonen:
a) Federale Participatie- en Investeringsmaatschappij, Autoriteit voor Financiële Diensten en Markten, Delcredere en Nationale Bank van België;
b) N.V. Nationale Loterij;
c) Vlaamse Instelling voor Technologisch Onderzoek en de maatschappijen voor sociale huisvesting erkend overeenkomstig de huisvestingscodes van de Gewesten;
d) naamloze vennootschappen van publiek recht "Brussels South Charleroi Airport-Security" en "Liège-Airport-Security";
e) "Société Wallonne des Aéroports", "B.E.FIN", "Société wallonne de Financement complémentaire des Infrastructures", "Société publique d'aide à la qualité de l'environnement", "Société Publique de Gestion de l'Eau", "NewCO", New Samusocial et finance&invest.brussels.]9
De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot die personen of bepaalde categorieën ervan;
```

### collective-agreements-act-1968 p-eeac7a0af724ca73ebcc1af7 (cited by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
(De in het tweede lid bedoelde bevoegdheden van de Koning verstrijken de dag waarop de regeling, ingevoerd bij de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel toepasselijk wordt verklaard op de betrokken personen, die in dienst zijn van de Staat, de provincies, de gemeenten, de openbare instellingen en de instellingen van openbaar nut.) <KB 1984-09-28/30, art. 94, 002>
[2 1/1. degenen die in dienst zijn van buitenlandse openbare overheden, met uitzondering van de diplomatieke zendingen, de missies bij internationale organisaties die hun zetel hebben in België, de consulaire posten en de buitenlandse diplomatieke of consulaire ambtenaren, wat betreft hun personeel dat niet geniet van een geprivilegieerd statuut krachtens de Verdragen van Wenen van 18 april 1961 inzake diplomatiek verkeer en van 24 april 1963 inzake consulair verkeer of ieder ander toepasselijk internationaal instrument.]2
2. (Degenen die tewerkgesteld zijn in centra voor beroepsopleiding met toepassing van de wetgeving betreffende de arbeidsbemiddeling of beroepsopleiding van werkzoekenden;) <W 1989-12-22/31, art. 235, 003; Inwerkingtreding : 01-08-1990> <Volgens het art. 238, " De Koning bepaalt de datum van inwerkingtreding van dit hoofdstuk. " cfr. CN : 1990-03-26/32>
3. (de door het Rijk gesubsidieerde personeelsleden die in dienst zijn van de gesubsidieerde inrichtingen van het vrij onderwijs.) <W 11-7-1973, art. 18>
(4. werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.)
[7 5° de personen die worden tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, in zoverre het overeenkomsten betreft die het recht op opleiding regelen of loontoeslagen voorzien voor avond-, nacht- en zondagsarbeid.]7 <W 1999-04-07/32, art. 24, 012; Inwerkingtreding : 01-01-2000>
----------
(1)<W 2012-03-29/01, art. 54, 025; Inwerkingtreding : 09-04-2012>
(2)<W 2018-01-15/02, art. 2, 028; Inwerkingtreding : 15-02-2018>
(3)<W 2018-07-18/03, art. 32, 029; Inwerkingtreding : 20-02-2018>
(4)<KB 37 2020-06-24/10, art. 1, 030; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-24/08, art. 48, 031; Inwerkingtreding : 01-01-2021>
(6)<W 2022-02-21/06, art. 4, 032; Inwerkingtreding : 31-03-2022>
(7)<W 2022-03-17/11, art. 8, 033; Inwerkingtreding : 01-01-2022>
(8)<W 2022-12-26/27, art. 2, 034; Inwerkingtreding : 06-02-2023>
(9)<W 2022-12-26/27, art. 3, 034; Inwerkingtreding : 06-02-2023>
```

### collective-agreements-act-1968 p-773bce9afb1625f27c693bdb (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 3.Voor de toepassing van deze wet worden als representatieve werknemers- en werkgeversorganisaties aangemerkt :
1. de interprofessionele organisaties van werknemers en van werkgevers, die voor het gehele land zijn opgericht en die in de Centrale Raad voor het bedrijfsleven en in de Nationale Arbeidsraad vertegenwoordigd zijn; [1 ...]1;
2. de vakorganisaties die aangesloten zijn bij of deel uitmaken van een onder 1 genoemde interprofessionele organisatie;
3. de vakorganisaties van werkgevers die de Koning, op advies van de Nationale Arbeidsraad, als representatief in een bepaalde bedrijfstak erkent.
[2 Worden bovendien als representatieve werkgeversorganisaties aangemerkt de overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's erkende interprofessionele organisaties en beroepsorganisaties die representatief zijn voor de zelfstandigen, de kleine en middelgrote ondernemingen, het ambachtswezen en de vrije en intellectuele beroepen.]2
----------
(1)<W 2009-12-30/01, art. 93, 022; Inwerkingtreding : 01-01-2010>
(2)<W 2018-01-15/02, art. 3, 028; Inwerkingtreding : 15-02-2018>
```

### dimona-royal-decree-2002 p-7744be163d22f8d3dce2fd99 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 51�, 009; Inwerkingtreding : 01-07-2011>
HOOFDSTUK V. - Slotbepalingen.
```

### dimona-royal-decree-2002 p-c9add839c3a5e69398edb453 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12ter. <Ingevoegd bij W 2002-12-24/31, art. 206; Inwerkingtreding : 01-01-2003> De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het toepassingsgebied wijzigen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in de artikelen 4 tot en met 9 bedoelde gegevens wijzigen en bepalen dat bijkomende gegevens in de aangifte moeten worden opgenomen.
```

### dimona-royal-decree-2002 p-383c723c1867d3d705485d7c (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002 p-ceebf788a16547c797f1671e (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt de veralgemening van de Onmiddellijke Aangifte van Tewerkstelling zoals deze werd ingevoerd door middel van twee Koninklijke Besluiten :
1. het Koninklijk Besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, dat de onmiddellijke aangifte invoerde voor de bouwsector en de sector van het personenvervoer;
2. het Koninklijk Besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Oorspronkelijk was de Dimona-aangifte slechts verplicht voor bepaalde werknemers binnen deze sectoren.
Het initi�le toepassingsgebied van de Dimona-aangifte werd inmiddels geleidelijk verder uitgebreid, zodat de aangifte nu bestaat voor alle werknemers in de bouwsector, de sector van het vervoer, en de uitzendsector, en voor de werknemers die in dienst zijn van werkgevers die op vrijwillige basis in het systeem ingestapt zijn.
De geleidelijke uitbreiding ging gepaard met een gerichte informatie- en sensibiliseringscampagne naar de werkgevers toe.
Voorliggend ontwerp vormt de volgende stap in deze geleidelijke uitbreiding : de veralgemening van de Dimona-aangifte tot alle werknemers en werkgevers.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
Ook de veralgemening van de Dimona-aangifte kadert in dit project, dat tot doel heeft tegen 1 januari 2003 de administratieve verplichtingen voor werkgevers op het vlak van de sociale zekerheid drastisch te vereenvoudigen via een doorgedreven informatisering van het beheer van de sociale zekerheid.
De veralgemeende Dimona-aangifte garandeert immers een juiste en snelle identificatie van werknemers en stelt op ondubbelzinnige en uniforme wijze de band vast tussen een werknemer en diens werkgever. Beide elementen zijn onontbeerlijk in een gemoderniseerd beheer van de sociale zekerheid.
Bovendien laat de veralgemening van de Dimona-aangifte toe dat een aantal verplichtingen op het vlak van sociale documenten worden vereenvoudigd.
Zo kunnen worden gerealiseerd :
- de afschaffing van het personeelsregister;
- de afschaffing van het individueel document;
- de vereenvoudiging van het speciaal personeelsregister;
- de afschaffing van de verplichting tot het toezenden van een kopie van de arbeidsovereenkomst voor studenten aan de Inspectie van de sociale wetten.
In welbepaalde sectoren is het om technische redenen nodig de invoering van de onmiddellijke aangifte uit te stellen. Dit is het geval voor de tijdelijke werknemers in de tuinbouwsector en de gelegenheidswerknemers in de horeca.
```

### dimona-royal-decree-2002 p-f125515e82f072faaa76d961 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Concrete oplossingen voor de betrokken sectoren zullen geen afbreuk doen aan het principe van de veralgemening van de onmiddellijke aangifte.
In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen.
Tenslotte laat de veralgemeende Dimona-aangifte, door het vaststellen van de relatie tussen een werknemer en een werkgever, toe dat er een interactief gegevensverkeer ontstaat tussen de werkgever en de instellingen van sociale zekerheid.
Nu reeds kan een werkgever die de aangifte verricht het resultaat van deze aangifte on-line consulteren via het internet. Andere interactieve toepassingen worden in het vooruitzicht gesteld.
Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer.
Onderzoek van de artikelen :
Artikelen 1, 2 en 3. Deze artikelen bepalen het toepassingsgebied van de verplichting tot Onmiddellijke Aangifte van Tewerkstelling.
De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de priv�-sector als in de publieke sector.
De gelijkstellingen, opgesomd in artikel 2, zijn ge�nt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt.
De uitzonderingen waarin artikel 3 voorziet betreffen personen die niet aan de toepassing van de sociale zekerheid der werknemers onderworpen zijn, of situaties waar de invoering van de onmiddellijke aangifte op geen enkele wijze de vooropgestelde doelstellingen zou dienen.
Meer bepaald worden uit het toepassingsgebied uitgesloten :
- de mijnwerkers;
- de zeelieden ter koopvaardij;
- werknemers die occasionele arbeid verrichten, zoals dit gedefinieerd wordt in het Koninklijk Besluit van 28 november 1969 dat het toepassingsgebied van de sociale zekerheid voor werknemers regelt;
- werknemers die arbeidsprestaties verrichten in het kader van een P.W.A.-arbeidsovereenkomst;
- werknemers die minder dan 25 dagen per jaar zijn tewerkgesteld in de socio-culturele sector;
- vrijwilligers, zoals gedefinieerd in het voornoemd Besluit van 1969;
- niet-inwonende dienstboden met beperkte prestaties;
- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst.
Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca, conform het advies van de Nationale Arbeidsraad. In deze sectoren is het immers om technische redenen niet haalbaar de aangifteverplichting in te voeren v��r 1 januari 2004.
```

### dimona-royal-decree-2002 p-85480e90dbf748cb10295dcc (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002 p-45118158c16774ab680d4ca8 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc, lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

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
Dossiernummer : 2002110542
Naar boven
Naar boven
```

### dimona-royal-decree-2002 p-afcc666280f409bcce311959 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc, lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Titel
2002022901
5 NOVEMBER 2002. - Koninklijk besluit tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels (NOTA : Raadpleging van vroegere versies vanaf 20-11-2002 en tekstbijwerking tot 31-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 20 november 2002
Nummer: 2002022901
bladzijde: 51778
Dossiernummer: 2002-11-05/42
Inwerkingtreding : 1 januari 2003
Opheffing : 1 januari 2005 (ART. 3,�1,3$
22 gearchiveerde versies
13 uitvoeringbesluiten
```

### dimona-royal-decree-2002 p-059f4452a729911af3bc6887 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc, lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### dimona-royal-decree-2002 p-cb5fed4974108b53302c68de (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, � 1, eerste lid, 1� en 3� tot en met 7�, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1� ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, � 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2� de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3� de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, � 1, eerste lid, 2�, of in het derde lid, 1� en 2�, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002 p-e2065431f26a0d48fc7dde59 (cited by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002 p-d3c39f5d951b9639cf9a23fe (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 9.Uiterlijk de eerste werkdag die volgt op de be�indiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :
1� het nummer dat de aangifte van indiensttreding identificeert, bedoeld in artikel 10, of, indien dit nummer niet bestaat, de gegevens bedoeld in artikel 4, a) tot en met c) ;
2� de datum van uitdiensttreding van de werknemer.
De werkgever bedoeld in de artikelen 4, (5bis,) [1 6, 7 [2 , 7/1 en 7/2]2]1 verricht deze aangifte evenwel niet indien de datum bedoeld in 2� niet verschilt van de datum die reeds werd aangegeven met toepassing van [1 artikel 4, 6�, artikel 6, 2�, artikel 5bis, � 2, 2� en � 3, eerste lid, 1�, artikel 7, 3�, [2 artikel 7/1, of artikel 7/2]2]1. <KB 2005-10-14/38, art. 5, 007; Inwerkingtreding : 01-07-2006>
----------
(1)<KB 2016-12-13/02, art. 2, 017; Inwerkingtreding : 19-12-2016>
(2)<KB 2021-12-23/09, art. 6, 022; Inwerkingtreding : 01-01-2022>
HOOFDSTUK III. - Nadere regels betreffende de aangifte.
```

### dimona-royal-decree-2002 p-98327094f52e4ba9f19b720b (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector.
De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft. De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten.
```

### dimona-royal-decree-2002 p-32343b9ac5a45ae8f23be148 (cited by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
De aangifte van een uitdiensttreding wordt beschreven in een volgende afdeling.
```

### dimona-royal-decree-2002 p-f73e2a1eea659b4830be85f8 (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Artikel 9 bepaalt dat de aangifte dient te gebeuren ten laatste op de werkdag die volgt op deze waarop de werknemer uit dienst treedt. De aangifte van uitdiensttreding dient echter niet te worden verricht indien de werkgever de datum van de uitdiensttreding reeds heeft medegedeeld naar aanleiding van de aangifte van indiensttreding.
De Dimona-aangifte moet verricht worden langs elektronische weg.
```

### dimona-royal-decree-2002 p-df488782640fee1bf1dbb84f (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 9octies.
<Opgeheven bij KB 2013-11-12/06, art. 7, 013; Inwerkingtreding : 01-10-2013>
```

### dimona-royal-decree-2002 p-6c1e111815a9cc647d72a4f7 (cited by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 10. Na ontvangst van de aangifte van indiensttreding, bedoeld in de artikelen 4 tot en met 8, deelt de instelling onmiddellijk een Dimona-nummer mee aan de werkgever.
```

### dimona-royal-decree-2002 p-1a7c4230f3c9646a2f203401 (context by lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a)

```text
Art. 11. Uiterlijk tien werkdagen na ontvangst van de aangifte wordt door de instelling een bericht opgesteld met het nummer, bedoeld in artikel 10, en met de geregistreerde gegevens.
Indien de werkgever de in dit bericht vermelde gegevens niet betwist binnen vijf werkdagen na de toezending van het bericht, worden deze definitief, behoudens materi�le vergissing, en gelden zij als bewijs van de aangifte.
De berichten worden aan de werkgever ter beschikking gesteld in de vorm en volgens de nadere regelen bepaald door de instelling.
HOOFDSTUK IV. - Toezicht.
```

### employment-contracts-act-1978 p-c9caaca4f9d198e00dbe85e2 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-4d23906ceec946edee0900ec (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, � � 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978 p-b1bb079d828144efa40a1912 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, � 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978 p-b501366fff4b81727ff0aaee (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 73.� 1. In geval van arbeidsongeschiktheid wegens ziekte, ander dan een beroepsziekte, of wegens ongeval, ander dan arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald.
Het in de artikelen 70 en 71 bedoelde loon is echter verschuldigd :
1� voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen; <KB465 1986-10-01/30, art. 4, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2� als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten.
� 2. In geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :
a) die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
b) wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
----------
(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-b4588adc6f6c492c1cfe8cb1 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 73/1.[1 In afwijking van de voorgaande bepalingen van dit hoofdstuk is [3 tijdens de periode van uitvoering]3 van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 5, 084; Inwerkingtreding : 09-01-2017>
(2)<W 2022-10-30/03, art. 5, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-2f23e22860dc770fe9c88976 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 74. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte gelden de bepalingen van artikel 54, � 2, eerste en tweede lid, voor het loon waarop de bediende als bedoeld in artikel 70, recht heeft.
```

### employment-contracts-act-1978 p-6e84e365305c5a137ed37b5f (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
indien de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
� 6. Voor de toepassing van dit artikel wordt onder langdurige pleegzorg verstaan : pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven.
De Koning kan voor de toepassing van dit artikel de begrippen onthaal en langdurige pleegzorg verder verduidelijken.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978 p-2400fd446a6de41f5c360b48 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84; excerpt; retrieve the complete passage with source.passages)

```text
[... 1856 characters before]
rknemer niet weigeren een door de werkgever gemachtigd en betaald arts die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde, hierna controlearts genoemd, te ontvangen, noch zich door deze te laten onderzoeken. Behoudens wanneer diegene die het geneeskundig getuigschrift aan de werknemer heeft afgeleverd oordeelt dat zijn gezondheidstoestand hem niet toelaat zich naar een andere plaats te begeven, moet de werknemer zich desgevraagd bij de controlearts aanbieden. De reiskosten van de werknemer zijn ten laste van de werkgever.
[1 Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comit� of subcomit�, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.]1
De controlearts gaat na of de werknemer werkelijk arbeidsongeschikt is, verifieert de waarschijnlijke duur van de arbeidsongeschiktheid en, in voorkomend geval, de andere medische gegevens voorzover die noodzakelijk zijn voor de toepassing van de bepalingen van deze wet; alle andere vaststellingen blijven onder het beroepsgeheim.
De controlearts oefent zijn opdracht uit overeenkomstig de bepalingen van artikel 3 van de wet van 13 juni 1999 betreffende de controlegeneeskunde.
[1 � 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.]1
� 4. De controlearts overhandigt zo spoedig mogelijk, eventueel na raadpleging van diegene die het in � 2 bedoelde geneeskundig getuigschrift heeft afgeleverd, zijn bevindingen schriftelijk aan de werknemer. Indien de werknemer op dat ogenblik kenbaar maakt dat hij niet akkoord gaat met de bevindingen van de controlearts, wordt dit door deze laatste vermeld op voornoemd geschrift. Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is.
� 5. Onverminderd de bevoegdheid van de hoven en rechtbanken worden de geschillen van medische aard welke rijzen tussen de werknemer en de controlearts bij wijze van scheidsrechterlijke procedure beslecht. De beslissing die voortvloeit uit deze scheidsrechterlijke procedure is definitief en bindt de partijen.
Binnen twee werkdagen na de overhandiging van de in � 4 bedoelde bevindingen door de controlearts, kan de meest gerede partij met het oog op het beslechten van het medisch geschil een arts-scheidsrechter aanwijzen die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde en voorkomt op de lijst die in uitvoering van voornoemde wet werd vastgesteld, voorzover over de aanwijzing van de arts-scheidsrechter binnen voornoemde termijn geen akkoord kon worden bereikt. De werkgever kan de controlearts en de werknemer diegene die hem het geneeskundig getuigschrift overhandigd heeft, uitdrukkelijk machtiging geven om de arts-scheidsrechter aan te wijzen.
De arts-scheidsrechter voert het medisch onderzoek uit en beslist in het medisch geschil binnen drie werkdagen na zijn aanwijzing. Alle andere vaststellingen blijven onder het beroepsgeheim.
De kosten van deze procedure, alsmede de eventuele verplaatsingskosten van de werknemer, vallen ten laste van de verliezende partij. De Koning bepaalt de kosten van de procedure.
```

### employment-contracts-act-1978 p-9f8478b4d71842e23bc0c19b (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
De arts-scheidsrechter brengt diegene die het geneeskundig getuigschrift heeft afgeleverd en de controlearts op de hoogte van zijn beslissing. De werkgever en de werknemer worden schriftelijk bij een ter post aangetekende brief verwittigd.
� 6. Onverminderd het bepaalde in � 4, is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil.
� 7. De Koning kan na advies van het bevoegd paritair orgaan een scheidsrechterlijke procedure instellen die afwijkt van het bepaalde in � 5.
� 8. Voor de werkgevers en hun werknemers die niet vallen onder de bepalingen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s, kan de Koning een procedure instellen die afwijkt van het bepaalde in � 2.
----------
(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-30/03, art. 2, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-b94c2313351d6a3e81d08133 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 31/1. [1 � 1. De uitvoering van de arbeidsovereenkomst wordt niet geschorst wanneer de werknemer, die als arbeidsongeschikte werknemer is erkend overeenkomstig artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, en die de toelating heeft gekregen om het werk te hervatten overeenkomstig deze bepalingen, tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert.
� 2. De arbeidsrelatie die bestond v��r de uitvoering van het aangepast of ander werk wordt op weerlegbare wijze vermoed te zijn behouden, ondanks de uitvoering van het aangepast of ander werk of het sluiten of uitvoeren van de bijlage bedoeld in paragraaf 3.
Tijdens de uitvoering van het aangepast of ander werk behoudt de werknemer alle bij de werkgever verworven voordelen verbonden aan de arbeidsrelatie bedoeld in het eerste lid, behoudens andersluidende bepalingen overeengekomen tussen werkgever en werknemer met toepassing van paragraaf 3.
� 3. Voor de periode van het uitvoeren van het aangepast of ander werk kunnen de werknemer en de werkgever, als daar reden toe is, een bijlage bij de arbeidsovereenkomst afsluiten die de nadere regels bevat die ze hebben overeengekomen met betrekking tot bijvoorbeeld de volgende punten :
- het volume van het aangepast of ander werk;
- de uurroosters van het aangepast of ander werk;
- de aard van het aangepast of ander werk;
- het loon voor het aangepast of ander werk;
- de duur van de geldigheid van de bijlage.
De bijlage eindigt onmiddellijk wanneer de werknemer niet langer voldoet aan de voorwaarden bepaald bij artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994. Van zodra de werknemer niet meer voldoet aan deze voorwaarden informeert hij zijn werkgever over deze toestand.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 2, 084; Inwerkingtreding : 09-01-2017>
```

### employment-contracts-act-1978 p-32c9c58e199dddc19d845599 (context by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955)

```text
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het [4 brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.]2
[4 Voor de toepassing van deze paragraaf wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]4
[4 � 5. Wanneer de werknemer wiens werkgever op de hoogte is van de geboorte van een kind voor wie de werknemer gerechtigd is op geboorteverlof als bedoeld in paragraaf 2, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de geboorte van het kind.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de geboorte van het kind, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]4
----------
(1)<W 2011-04-13/09, art. 5, 072; Inwerkingtreding : 20-05-2011>
(2)<W 2011-06-11/17, art. 2, 074; Inwerkingtreding : 30-07-2011>
(3)<W 2020-12-20/09, art. 63, 098; Inwerkingtreding : 01-01-2021>
(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (cited by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 � 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 � 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1� gezinslid: elke persoon die samenwoont met de werknemer;
2� familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3� een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4� zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (context by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> � 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 � 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5� of artikel 361-5, 4� van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij � 1, eerste lid.]5
� 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978 p-4cd7c04021223aecd74b5524 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 68. (opgeheven) <W 1985-01-22/30, art. 63, 009>
```

### employment-contracts-act-1978 p-f1402f477e596ee006c5045d (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-e900bc22f5372b9d493768e1 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 13. De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen.
```

### employment-contracts-act-1978 p-08ecacc5661819c036aa87de (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 14.De nietigheid van de overeenkomst kan niet worden ingeroepen ten aanzien van de rechten van de werknemer die voortvloeien uit de toepassing van deze wet wanneer arbeid wordt verricht :
1� ingevolge een overeenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2� in de speelzalen;
[1 3� door een werknemer die zich prostitueert.]1
----------
(1)<W 2022-02-21/06, art. 7, 101; Inwerkingtreding : 31-03-2022>
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-97304b50e9d72a9b5122165e (context by lk-36cf8ff6-4247-4299-a506-3d23fee72fc5)

```text
Art. 3. De arbeidsovereenkomst voor bedienden is de overeenkomst waarbij een werknemer, de bediende, zich verbindt, tegen loon, onder gezag, (...) van een werkgever in hoofdzaak hoofdarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978 p-0db8b87f75a395f4ba491d6b (cited by lk-36cf8ff6-4247-4299-a506-3d23fee72fc5)

```text
Art. 3bis.<W 2007-06-03/81, art. 5, 068; Inwerkingtreding : 02-08-2007> Een arbeidsovereenkomst ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met een papieren arbeidsovereenkomst ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van dit artikel worden verstaan onder :
1� " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2� " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van dit artikel wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.
----------
(1)<W 2016-07-21/40, art. 35, 083; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### employment-contracts-act-1978 p-bd67086c57570ba91f50d38d (context by lk-36cf8ff6-4247-4299-a506-3d23fee72fc5)

```text
Art. 3ter.<Ingevoegd bij W 2007-06-03/81, art. 17; Inwerkingtreding : 02-08-2007> � 1. [2 In het kader van de individuele arbeidsrelatie tussen de werkgever en werknemer kunnen de documenten bedoeld in artikel 21 van deze wet elektronisch worden verstuurd en opgeslagen.]2
� 2. Bij onderling akkoord dat eveneens langs elektronische weg kan worden gesloten, bepalen de werknemer en de werkgever welke van in de vorige paragraaf bedoelde documenten elektronisch verstuurd en opgeslagen worden. Het onderlinge akkoord geldt minstens voor het lopende kalenderjaar.
Na het verstrijken van het in het vorige lid bedoelde kalenderjaar kan zowel de werknemer als de werkgever eenzijdig op het in het vorige lid bedoelde onderlinge akkoord terugkomen door op heldere en ondubbelzinnige wijze te kennen te geven dat ��n of meerdere documenten in het kader van de individuele arbeidsrelatie opnieuw in papieren vorm moet worden meegedeeld.
De mededeling in papieren vorm van de in de vorige paragraaf bedoelde documenten gaat in op de eerste dag van de tweede maand die volgt op de in het vorige lid bedoelde kennisgeving.
� 3. De in de eerste paragraaf bedoelde documenten die elektronisch worden verstuurd en opgeslagen, worden eveneens verstuurd naar en opgeslagen bij een verlener van een elektronische archiveringsdienst. De verlener van een elektronische archiveringsdienst bezorgt zo snel mogelijk een elektronisch ontvangstbewijs. Het elektronische ontvangstbewijs vermeldt de identiteit van de ontvangende werknemer, de aard van het verzonden document en het moment van ontvangst van dit document.
De elektronische opslag bij de verlener van een elektronische archiveringsdienst is kosteloos in hoofde van de werknemer en dient - zonder afbreuk te doen aan langere archiveringstermijnen die bepaald zijn bij wet, decreet of reglement - gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot de bewaarde documenten is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met de bij hem bewaarde documenten. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst de documenten, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van hetzelfde document dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk aan de door de Koning aangewezen ambtenaren het exemplaar van het document kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.
----------
(1)<W 2016-07-21/40, art. 36, 083; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 8, 105; Inwerkingtreding : 10-11-2022>
```

