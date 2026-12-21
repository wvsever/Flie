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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 7dfa219ecce12dfb491440f6eca3a5c3e310127c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 7dfa219ecce12dfb491440f6eca3a5c3e310127c"
 }
]
```

## lk-0ef33276-41d0-40ab-91b7-fd31debe5504

- inputSha256: `a19aec49ea2b8c36c92d66ecb504286e656fbce07e1b42b0ab4af0ed27f4ba31`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ef33276-41d0-40ab-91b7-fd31debe5504","kind":"amendment","title":"Environmental enforcement decree of 23 May 2025 (Omgevingshandhavingsbesluit, annex 3, art. 1, 1°, as amended by art. 41 of the decree of 1 October 2026, from 11 December 2026): 'titel IX' of the decree of 5 April 1995 on general provisions of environmental policy (DABM) is inserted next to title III, so that the new air-quality title of the DABM is added to the regulation that provision lists","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"ART 41. (vanaf 2026-12-11)"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending annex 3 to its decree of 23 May 2025 on environmental enforcement.","evidenceIds":["e2"]},"action":{"text":"Inserts 'titel IX' between 'titel III' and 'van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid' in art. 1, 1° of annex 3.","evidenceIds":["e2"]},"timing":[{"text":"The insertion applies from 11 December 2026 (arts. 41 and 42).","evidenceIds":["e1","e3"]}],"limitations":["The Omgevingshandhavingsbesluit of 23 May 2025 is not archived in the repository: what annex 3 regulates (for example which regulations, supervisors or sanctions it covers) and the full wording of its art. 1, 1° were not read, so the practical effect on a construction or field-service company (for example which breaches of air-quality rules can be enforced or fined, and by whom) is not established. The report to the Government (explanatory text, passage p-c3af29cf6dc2c24a108e7783, not law) says annex 3 entered into force on 1 April 2026.","Title IX of the DABM (inserted, according to the legal-basis section, by a decree of 13 May 2026) was not archived or read.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","The Omgevingshandhavingsbesluit is now archived (flemish-environmental-enforcement-government-decree-2025-05-23; proposition lk-a2bb7b4e): annex 3, art. 1 lists the rules for which municipal restoration authorities (municipal and intermunicipal staff, the mayor) are competent for class 2 and 3 installations, non-classified installations and offences in the open field; the Codex version from 11 December 2026 reads '1° titel III titel IX van het decreet van 5 april 1995', so title IX is added to that list.","Update, 9 December 2026: the DABM, including title IX, is now archived (`flemish-dabm-decree-1995`); the limitation above saying title IX was not archived or read is out of date. See lk-e9081024-305b-422d-8f49-63dfcd29dfc4 and the report flemish-dabm-decree-1995.md."]}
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

## lk-ec132c39-59c2-410e-bc3a-f689f38f26f4

- inputSha256: `bbc8ca8e0c588148fd333cb838d7cc2e56fb8628ecc61517cef381eff2c4f7df`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a14a06e2f2dd6edf31598620 (context), flemish-vlarem-ii-1995/p-0777bafc431cc718d757a47e (cited), flemish-vlarem-ii-1995/p-1f0b655cddf63b78c517007b (cited), flemish-vlarem-ii-1995/p-67783ff8494ce5fe1851413a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec132c39-59c2-410e-bc3a-f689f38f26f4","kind":"obligation","title":"Register of stored dangerous products in class 1 installations (VLAREM II art. 5.17.1.2, wording from 26 November 2022): the operator of a class 1 installation keeps a register or alternative information carrier stating, per hazard pictogram, at least the nature or hazard category and the quantities of dangerous products stored, so that the quantities present can be determined at any moment, and keeps it on site available to the inspector for at least one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0777bafc431cc718d757a47e","versionStart":"2022-11-26","quote":"De exploitant van een inrichting die in klasse 1 is ingedeeld, houdt een register of een alternatieve informatiedrager bij waarin, per gevarenpictogram, ten minste de aard of gevarencategorie en hoeveelheden van de opgeslagen gevaarlijke producten worden vermeld.\nDeze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de hoeveelheden gevaarlijke producten, die in het bedrijf aanwezig zijn, te bepalen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f0b655cddf63b78c517007b","versionStart":"2022-11-26","quote":"Het register, vermeld in paragraaf 1, of de alternatieve informatiedrager wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand."}],"actor":{"text":"The operator of an installation classified in class 1 under chapter 5.17 (storage of dangerous products).","evidenceIds":["e1"]},"action":{"text":"Keep a register or alternative information carrier listing per hazard pictogram at least the nature or hazard category and quantities of stored dangerous products, and keep it on site available to the inspector.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is classified in class 1.","evidenceIds":["e1"]},{"text":"The data must allow the quantities present in the company to be determined at any moment.","evidenceIds":["e1"]}],"timing":[{"text":"Kept available on site for a period of at least one month.","evidenceIds":["e2"]}],"limitations":["Paragraph 1 is a context passage outside the assigned batch (p-0777bafc431cc718d757a47e). The 'at least 1 month' period in § 2 is ambiguous (retention of entries or availability period) and must be read in the official text.","A construction company's fuel or product store is usually class 2 or 3 or not classified; the classification was not checked.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-ed48f3df-2489-4fbc-9cb6-2043bab37615

- inputSha256: `0dc2913ddbbcb38efdd7a8c06f2e47511ab037af21f4a05afd9ba13ca14f1b52`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed48f3df-2489-4fbc-9cb6-2043bab37615","kind":"obligation","title":"VLAREM II art. 4.4.7.2.1: dusty substances are classed SC1 (dust-sensitive, cannot be wetted), SC2 (dust-sensitive, can be wetted) or SC3 (hardly dust-sensitive) in annex 4.4.7.1; from 1 January 2014 the operator itself determines and records the category, with its reasons, for a substance not listed or one whose properties on site differ, before the goods are received, and acts at once to minimise dust if a delivery turns out to belong to another category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :\n1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;\n3° SC3 : nauwelijks stuifgevoelig;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;"}],"actor":{"text":"Operator of a classified installation that stores, transports or handles dusty substances (section 4.4.7 on non-ducted dust emissions).","evidenceIds":["e1","e2"]},"action":{"text":"Determine the dust category (SC1, SC2 or SC3) of a substance by comparison with annex 4.4.7.1 or by a specific test, record the category and its reasons and keep them available for the supervising authority.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The substance is not listed in annex 4.4.7.1, or it is listed but its physico-chemical properties on the site constantly place it in another category.","evidenceIds":["e3","e5"]},{"text":"For goods received on the site, the category and reasons are recorded before the goods arrive.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 January 2014.","evidenceIds":["e2"]},{"text":"When a delivery turns out to belong to another category than expected, measures to minimise dust are taken immediately.","evidenceIds":["e4"]}],"quantities":[{"text":"Three dust categories: SC1 dust-sensitive and not wettable, SC2 dust-sensitive and wettable, SC3 hardly dust-sensitive.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Annex 4.4.7.1 (the list of substances and their categories) and the measures per category in the rest of section 4.4.7 were not read; which construction materials (sand, gravel, rubble, cement) fall into which category is not established here.","Section 4.4.7 applies to classified installations; whether a contractor's yard or a temporary site installation is classified, and under which rubric, was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c

- inputSha256: `f726dd2c3e98f7d6e65a0210acb38cdbde20d6b07ea54c248abd3031005d58bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-de873ac9a6863cdfaed9b2b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5236ee39aa5ceed87a2df75f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-1e6806025bfe1e9c1da96a6a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c5248df489af2d1375c21406 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-05130386804cfc4eac28da1d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-80a4412a3e8a5f147a7c178e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-1995/p-865393b7d344774e52d9f749 (context), flemish-vlarem-ii-1995/p-e1fe4bcb45eb84aa382d5bc3 (cited), flemish-vlarem-ii-1995/p-522f84e840016a5a2a340408 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","kind":"deadline","title":"VLAREM II arts. 4.1.9.3.1, 4.1.9.3.4 and 4.1.9.3.5 (inserted by art. 15 of the decree of 1 October 2026, from 3 November 2026) with art. 41, 173°: an installation with an M1 code, which from 3 November 2026 includes combustion installations of rubric 43.4 (total rated thermal input above 20 MW), must have an environmental management system by 1 July 2027, have it audited externally at least every three years and for the first time by 1 July 2027 by an accredited certification body or an EMAS verifier, and report progress on its objectives in the annual environmental report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-32a36c8c864e229a3cbf978c","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"is geaccrediteerd als certificatie-instelling voor managementsystemen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"een vergunning als milieuverificateur heeft verkregen."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-5236ee39aa5ceed87a2df75f","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-05130386804cfc4eac28da1d","versionStart":"2026-11-03","quote":"173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1fe4bcb45eb84aa382d5bc3","versionStart":"2026-11-03","quote":"43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation with an activity coded M1 in column 6 of the classification list; from 3 November 2026 this includes rubric 43.4, installations burning fuel with a total rated thermal input above 20 MW.","evidenceIds":["e1","e7","e8","e9"]},"action":{"text":"Has an environmental management system by 1 July 2027, has it externally audited at least every three years and for the first time by 1 July 2027, and reports annually in the annual environmental report on progress towards the environmental policy objectives.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"The external auditor is a conformity assessment body accredited under Regulation (EC) No 765/2008 as a certification body for management systems, or a person licensed as environmental verifier under the EMAS Regulation (EC) No 1221/2009.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Rubric 43.4 excludes installations burning hazardous waste or municipal waste.","evidenceIds":["e9"]}],"timing":[{"text":"System and first external audit by 1 July 2027; then audits at least every three years. The M1 code for rubric 43.4 applies from 3 November 2026.","evidenceIds":["e1","e2","e10"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The explanatory report (not law) states that the M1 group covers, besides installations under the Industrial Emissions Directive, installations with combustion plants of 20 to 50 MW, at present the large asphalt plants and six other companies. Whether a given asphalt plant of a road-construction company is classified under rubric 43.4 was not verified.","Most M1 activities are large industrial (IED) installations outside a construction company's normal operations; they were not listed here. The rubric 43.4 row was read in the consolidated VLAREM II copy only to identify its subject.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f07b7ae9-ea5e-4081-af38-57023baa9704

- inputSha256: `065fddcbc33e7697660cfe935984318f1320b0eac5479aade9c9cbb09d801ef1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-375f99e3241d22a107c49115 (context), flemish-vlarem-ii-1995/p-529b6aa4abc469f1e8bb6584 (cited), flemish-vlarem-ii-1995/p-dee5b1d0e8aca36fd2252012 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f07b7ae9-ea5e-4081-af38-57023baa9704","kind":"obligation","title":"VLAREM II art. 4.1.6.1 (version from 23 February 2017): without prejudice to the rules for storing hazardous substances, waste is stored temporarily in suitable packaging or waste containers (not required for inert waste and non-tar asphalt); unless VLAREM II or the permit says otherwise, it is removed regularly from the installation for processing under art. 4.1.6.2, in a way that no waste can spread outside the installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Onverminderd de bepalingen die gelden voor de opslag van gevaarlijke stoffen, gebeurt de tijdelijke opslag van afvalstoffen, in aangepaste verpakkingen en/of afvalcontainers."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Deze bepaling is niet van toepassing op inerte afvalstoffen en niet-teerhoudend asfalt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Behoudens afwijkende bepaling in dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten deze afvalstoffen regelmatig uit de inrichting worden afgevoerd voor verwerking overeenkomstig art. 4.1.6.2.."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Het afvoeren van de afvalstoffen moet zodanig geschieden dat zich geen afval buiten de inrichting kan verspreiden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation or activity that stores waste temporarily.","evidenceIds":["e1","e5"]},"action":{"text":"Stores waste temporarily in suitable packaging or waste containers and removes it regularly for processing, without letting waste spread outside the installation.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The rules for storing hazardous substances apply in addition.","evidenceIds":["e1"]}],"exceptions":[{"text":"Inert waste and non-tar-containing asphalt need not be stored in packaging or containers.","evidenceIds":["e2"]},{"text":"VLAREM II or the environmental permit may provide otherwise on regular removal.","evidenceIds":["e3"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-529b6aa4abc469f1e8bb6584; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.6.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.6.1 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.6.1 or art. 3.1.1. The version from 23 February 2017 of art. 4.1.6.1 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 199 (p-77d7fe6d916d1a66173fe26c) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit'; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","'Regularly' is not quantified. Phase 2 (9 December 2026): the sorting duties of VLAREMA art. 4.3.2 (lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0) and the rubric 2 title exceptions for temporary storage and sorting at the place of production or operating seat (lk-d6c12e1c-9674-46c8-829e-599379e9cec3) were read; the definitions of inert and hazardous waste in the Materials Decree and VLAREMA were not.","Scope: applies to classified installations (art. 3.1.1 § 1), such as a company's yard or depot if classified; a construction site is not as such a classified installation, so this article is not the source of on-site sorting duties.","For Flie: a yard could record waste containers and pick-ups as the office enters them; Flie must not judge whether removal is 'regular'.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f765182f-6f7b-4930-b588-161199192f4a

- inputSha256: `c0b8884c3caa118b423ed00d0eeb8554ff3a4b8c6e81b89fef7d4653a1781305`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (cited), flemish-vlarem-ii-1995/p-fe7223c8d77071559d2b125a (cited), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (cited), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-fee501086fc19440841a13c0 (cited), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f765182f-6f7b-4930-b588-161199192f4a","kind":"obligation","title":"Electrical installations at gas installations and stores (VLAREM II art. 5.16.1.5 §§ 1-3 and 5.17.3.1.5 § 2): electrical installations, appliances and lighting meet the Code of Well-being at Work and the AREI, in particular the articles on spaces where an explosive atmosphere can form; the installation meets the royal decree of 26 March 2003 on workers exposed to explosive atmospheres; with GHS02 gases, tanks, metal supports, flanged pipe sections and all metal parts are kept at the same electrical potential by effective conductors or an equivalent system accepted by an environmental expert; the operator keeps each electrical inspection certificate and any zoning plan until the certificate of the second following inspection is available","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b8d94daf02c3fa770fadd97","versionStart":"2015-06-01","quote":"§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe7223c8d77071559d2b125a","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a732b6a0e8dee6ec7d6c2189","versionStart":"2015-06-01","quote":"§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fee501086fc19440841a13c0","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."}],"actor":{"text":"The operator of a gas-handling installation (chapter 5.16) or a store of dangerous gases (section 5.17.3).","evidenceIds":["e1","e7"]},"action":{"text":"Makes electrical installations, appliances and lighting meet the Code of Well-being at Work and the AREI (in particular the rules on explosive atmospheres), and the installation meet the royal decree of 26 March 2003 on explosive atmospheres.","evidenceIds":["e2","e3","e8"]},"conditions":[{"text":"With gases marked GHS02: tanks, metal supports, flanged pipe sections and all metal parts are permanently at the same electrical potential, connected by effective conductors.","evidenceIds":["e4"]},{"text":"The operator keeps every inspection certificate of the electrical installation and, where applicable, the zoning plan available to the environmental expert and the inspector.","evidenceIds":["e6"]}],"exceptions":[{"text":"Other systems giving equivalent protection may be allowed by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e5"]}],"timing":[{"text":"Certificates and the zoning plan are kept at least until the certificate of the second following similar inspection is available.","evidenceIds":["e6"]},{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e7"]}],"limitations":["Research packages rq-524b49bd205ec486db0d371458ea444f, rq-11ba9efd1e2caf6fe4afb1700dad08a3, rq-79be8929fe8c0dcc36e3318e1e4949e9 (flemish-vlarem-ii-1995). Assigned passages p-42346bc451cc6d84066dafe1, p-604229024e4224915f19692b, p-8b8d94daf02c3fa770fadd97, p-e34df77c3fc8ae915b09fe24, p-fe7223c8d77071559d2b125a, p-fee501086fc19440841a13c0; context passages p-a732b6a0e8dee6ec7d6c2189.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.5 and 5.17.3.1.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.17.3.1.5 §§ 1, 3 and 4 (same wording as art. 5.16.1.5) were read but only § 2 is an assigned passage of this batch; § 4 is cited from art. 5.16.1.5 (context passage p-a732b6a0e8dee6ec7d6c2189). The AREI and the royal decree of 26 March 2003 themselves were not read here.","For Flie: the electrical inspection certificate and zoning plan could be stored as dated documents of the depot with a reminder before the next inspection; Flie must not judge AREI conformity.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3

- inputSha256: `5e351f26e1379841a98e0d3ae73c277393b79a96c4eef87bc85626084633e04e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (cited), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","kind":"exception","title":"Noise rules and construction works (VLAREM II art. 4.5.1.1, wording from 26 November 2022): unless other provisions apply to certain categories of installations, the noise provisions of sections 4.5.2 to 4.5.5 apply except during the actual building, demolition or road works; the general duty of § 1 to limit noise at the source and its transmission remains","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken."}],"actor":{"text":"Operators of classified installations subject to chapter 4.5 (noise).","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary measures to limit noise production at the source and noise transmission to the surroundings, in compliance with chapter 4.5.","evidenceIds":["e2"]},"conditions":[{"text":"Sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 apply unless this decree contains other provisions for certain categories of installations.","evidenceIds":["e1"]}],"exceptions":[{"text":"Sections 4.5.2 to 4.5.5 do not apply during the actual building, demolition or road works ('eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e1"]}],"limitations":["The exception covers only sections 4.5.2-4.5.5 of chapter 4.5; noise from construction sites may be governed by other rules (mobile machinery, municipal police regulations, permit conditions, chapter 6.7 on music) that were not read here.","'Actual' building, demolition or road works is not defined in the passage; whether site installations such as a crusher, a concrete plant or a site transformer fall under it was not verified (art. 6.13.1.4 refers site transformers to section 4.5.5).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-fd397969-82c9-488f-bb4d-cd337b32dc7b

- inputSha256: `b991f1135fc8644251592e6d8f6d67560394df4d1f676b7ac6461425d29cccdc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e6f5f0d0737485fcb5bdd6c (context), flemish-vlarem-ii-1995/p-ab5c9999bcfb83604d2c17bd (cited), flemish-vlarem-ii-1995/p-475c7bf15ca2c448428309a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd397969-82c9-488f-bb4d-cd337b32dc7b","kind":"exception","title":"VLAREM II annex 1, classification list, rubric 4.3 (mechanical, pneumatic or electrostatic application of coatings; version from 3 November 2026): application of coatings with a roller, spray can, brush, applying coatings to a building or other fixed construction, and applying road markings are excepted from the rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken))"}],"actor":{"text":"A painting, coating or road-marking contractor that applies paints, varnishes or similar coatings.","evidenceIds":["e2","e3"]},"action":{"text":"Does not classify under rubric 4.3 the application of coatings with a roller, spray can, brush or similar brush, coating of a building or other fixed construction, or the application of road markings.","evidenceIds":["e3"]},"conditions":[{"text":"Rubric 4.3 otherwise covers installations for mechanical, pneumatic or electrostatic application of coatings (paints, varnishes, inks, enamels, metal powders and similar, strippers and stains, surface treatment), with thresholds by installed driving power and area.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Excepted: roller, spray can, brush; coatings applied to a building or other fixed construction; road markings; printing activities of rubric 11.","evidenceIds":["e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","The class thresholds of rubric 4.3 (by kW of installed driving power and industrial or other area, and VOS content) continue in the next passage and were not claimed; a contractor's own spray booth at its workshop can still be classified. Solvent-emission rules for coatings (VOS) elsewhere in VLAREM II were not read.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-851fce94a7bf3246faa99108 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 μg/m3 overschreden
kalenderjaar | 20 μg/m3
benzeen
kalenderjaar | 3,4 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 4 mg/m3 overschreden
lood (Pb)
kalenderjaar | 0,5 μg/m3
arseen (As)
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
middelingstijd | grenswaarde
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4a7c69718220251226d76e69 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling.
Onderafdeling 4.1.9.3. Milieubeheersystemen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7665d4d56fcf12d0e982ece4 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.1. Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem.
Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-fdf796a1b93a529abe4101f0 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-92aed85c975801910d0c3d5c (context by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een vereniging van gemeenten met betrekking tot ingedeelde inrichtingen of activiteiten die geëxploiteerd worden door de gemeenten die bij die vereniging aangesloten zijn, of door een instelling die of bestuur dat onder die gemeenten ressorteert.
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

### flemish-vlarem-ii-1995 p-a14a06e2f2dd6edf31598620 (context by lk-ec132c39-59c2-410e-bc3a-f689f38f26f4)

```text
ART. 5.17.1.2. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-0777bafc431cc718d757a47e (cited by lk-ec132c39-59c2-410e-bc3a-f689f38f26f4)

```text
§1. De exploitant van een inrichting die in klasse 1 is ingedeeld, houdt een register of een alternatieve informatiedrager bij waarin, per gevarenpictogram, ten minste de aard of gevarencategorie en hoeveelheden van de opgeslagen gevaarlijke producten worden vermeld.
Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de hoeveelheden gevaarlijke producten, die in het bedrijf aanwezig zijn, te bepalen.
```

### flemish-vlarem-ii-1995 p-1f0b655cddf63b78c517007b (cited by lk-ec132c39-59c2-410e-bc3a-f689f38f26f4)

```text
§2. Het register, vermeld in paragraaf 1, of de alternatieve informatiedrager wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand.
```

### flemish-vlarem-ii-1995 p-67783ff8494ce5fe1851413a (context by lk-ec132c39-59c2-410e-bc3a-f689f38f26f4)

```text
ART. 5.17.4.1.10. (vanaf 2022-11-26)
...
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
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

### flemish-vlarem-ii-1995 p-375f99e3241d22a107c49115 (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.5.5. (vanaf 2017-02-23)
De exploitant bezorgt op verzoek van de instanties die belast zijn met het uitvoeren van een evaluatie, vermeld in artikel 1.4.4.1, alle gegevens die met toepassing van artikel 1.4.5.1.1, § 1, tweede lid, worden gevraagd.
```

### flemish-vlarem-ii-1995 p-529b6aa4abc469f1e8bb6584 (cited by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.6.1. (vanaf 2017-02-23)
Onverminderd de bepalingen die gelden voor de opslag van gevaarlijke stoffen, gebeurt de tijdelijke opslag van afvalstoffen, in aangepaste verpakkingen en/of afvalcontainers. Deze bepaling is niet van toepassing op inerte afvalstoffen en niet-teerhoudend asfalt. Behoudens afwijkende bepaling in dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten deze afvalstoffen regelmatig uit de inrichting worden afgevoerd voor verwerking overeenkomstig art. 4.1.6.2.. Het afvoeren van de afvalstoffen moet zodanig geschieden dat zich geen afval buiten de inrichting kan verspreiden.
```

### flemish-vlarem-ii-1995 p-dee5b1d0e8aca36fd2252012 (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.6.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-331b2274535fbb4520fc2a3f (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 3. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening van een veiligheidsklep naar de openlucht geëvacueerd worden zijn onderstaande regels op de uitmonding van toepassing :
1° indien er zich binnen een straal van 5 m van de uitmonding een ventilatie- en/of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding moet ten minste 1 m zijn verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding moet zich bevinden op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-42346bc451cc6d84066dafe1 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.16.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8b8d94daf02c3fa770fadd97 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
```

### flemish-vlarem-ii-1995 p-fe7223c8d77071559d2b125a (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-604229024e4224915f19692b (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-98f4cfe41fe103718b5d4037 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§3. Als gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) van een veiligheidsklep naar de openlucht geëvacueerd worden, zijn onderstaande regels op de uitmonding van toepassing:
1° als er zich binnen een straal van 5 m van de uitmonding een ventilatie- of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding is ten minste 1 m verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding bevindt zich op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-e34df77c3fc8ae915b09fe24 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.17.3.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ddf0de2f9790279597933031 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fee501086fc19440841a13c0 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-b0f51fcce82edca127be4d14 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (cited by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (context by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-9e6f5f0d0737485fcb5bdd6c (context by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
2° | van meer dan 2 m3/h tot en met 100 m3/h | 2 | M,T
3° | van meer dan 100 m3/h | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
2. | […]
3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 5 m3/h:
a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
1° | […]
2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
```

### flemish-vlarem-ii-1995 p-ab5c9999bcfb83604d2c17bd (cited by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
1° | tot en met 2 m3/h | 3
2° | van meer dan 2 m3/h tot 100 m3/h | 2 | M
3° | van meer dan 100 m3/h | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | 1 | M, T
Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 10 kW | 3
2° | meer dan 10 kW tot en met 200 kW | 2 | T | | | B
3° | meer dan 200 kW | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
```

### flemish-vlarem-ii-1995 p-475c7bf15ca2c448428309a1 (context by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | meer dan 200 kW | 2 | T,G | B | | A
b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | | meer dan 200 kW | 2 | T,G | B | | A
c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T | | | A
3° | | meer dan 200 kW | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
a) meer dan 150 kg organisch oplosmiddel per uur | 1 | G,M,T,X | A | M1 | B,S
b) meer dan 200 ton per jaar | 1 | G,M,T,X | A | M1 | B,S
```

