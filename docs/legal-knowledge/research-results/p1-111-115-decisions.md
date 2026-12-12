# P1-111 to P1-115 review decisions — 2026-12-10

Fable recorded the research review decision on the 127 propositions of batches P1-111 to P1-115, as the owner decided ([D-17105b00-3bfb-4133-9f07-1270a1caa43b](../../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b)). 4 Fable agents read each proposition again against the cited passages and their context in the saved texts, checked that it applies to a company running Flie and fits its register entry, and recorded the decision in the proposition's `review` field, bound to its SHA-256. The second opinions of the same day are in [P1-111 to P1-115 second-opinion review](p1-111-115-review.md).

A reviewed proposition is reviewed by Fable against the saved texts; it is not validated and not legal advice. `RESEARCH_REVIEWED` authorises no application rule: an executable rule still needs the process of [ADR 0025](../../adr/0025-compliance-engine.md). Propositions left PROPOSED keep `review: null` for the reason given below. On decided propositions the stock limitation was replaced by "Research proposition reviewed by Fable against the saved texts, not validated" before the SHA-256 was recorded.

| List | Propositions | Research reviewed | Rejected | Left proposed |
|---|---:|---:|---:|---:|
| list-111 | 25 | 23 | 0 | 2 |
| list-112-115 | 30 | 29 | 0 | 1 |
| list-113 | 37 | 34 | 0 | 3 |
| list-114 | 35 | 34 | 0 | 1 |
| **Total** | **127** | **120** | **0** | **7** |

Choices the owner may want to revisit: the pending Council of State annulment case against the LEZ government decree of 28 November 2025 did not keep the seven propositions on that text proposed, because the saved text is in force and nothing saved suspends it (each names the case and asks for a re-check); the five-versus-six-year renovation term follows the six years of the saved Energiebesluit art. 9.3.1, with the five-year guidance page recorded as documentation; propositions describing authority tasks in the permit procedure and asbestos duties of public owners were reviewed as context for an applicant or contractor.

## Review decisions, list-111 (25 propositions)

The list covers the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (16 propositions on prices, abnormal prices, groups, signatures, deadlines, selection evidence, the content and correction of tenders and the conclusion of the contract), the 2017 wording of art. 2 of the Flemish LEZ decree (7), the yearly document for interest on start-up loans (1) and the Brussels phytolicence certificates (1), all quoted from the Gazette of 9 May 2017. For each proposition I read the JSON, every cited passage in full with the neighbouring articles and headings, the consolidated texts that are saved (procurement to 14 January 2026, LEZ from 15 December 2025) and the register entry it names. 23 are recorded as RESEARCH_REVIEWED and 2 stay PROPOSED; none is rejected. 21 of the 23 were corrected at the second opinion before the decision ([second opinions](p1-111-115-review.md)). The seven LEZ propositions are reviewed as history: they state the 2017 wording, say so, and name the proposition on the wording now in force. Reviewed by Fable against the saved texts; not validated and not legal advice. `python3 scripts/legal-review.py check` exits 0.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 88 read with arts. 89 and 95; matches; corrected (limited to the open or restricted procedure, art. 95 named) |
| lk-119db3de-69cc-4a9b-b31d-d1634e4a77ab.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 67 and annex 11 read; turnover cap matches; corrected (art. 93 exception, reasons for a higher turnover) |
| lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. 65 and 68 read in full; reference periods match; corrected (older references, art. 93 exception) |
| lk-1daf7393-9e67-464e-bec5-c29d7a57374e.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. 57, 83 and 92 read in full; corrected (art. 57 § 2 on late tenders by registered mail is in the 2017 text; Title 2 scope) |
| lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Art. 2 § 5 (2017 wording) read against the current text; 24 hours match; history, successor named |
| lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Art. 2 § 6 (2017 wording) read in full against the current text; definitions match; history, successor named |
| lk-5a1885e3-2288-401c-9292-3ac30e689ff8.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 78 read in full and compared with the consolidation; matches; corrected (Title 2 scope) |
| lk-67011b2d-b791-44e3-a830-19af9a184999.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Art. 2 §§ 3-4 (2017 wording) read; light-vehicle tables same as the current text; the French date is a slip in the translation; history |
| lk-676dac31-6049-4efc-8015-6664d1c266d2.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Art. 2 § 1, 4° (2017 wording) read in full against the current text; list matches; history, successor named |
| lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 80 read in full; order of precedence matches; corrected (Title 2 scope) |
| lk-8caeeb73-5f58-47b5-babf-2ba5eab45ae0.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. 40 and 44 read in full; matches; corrected (ESPD quote added, art. 44 § 2 is already in the 2017 text) |
| lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c.json | PROPOSED | - | Quotes match the Brussels decree of 31 March 2017, but no current text of it is saved, and who needs a phytolicence, its types, validity and renewal rest on the royal decree of 19 March 2013 and the ordinance of 20 June 2013, which are not saved |
| lk-9f8a076b-3603-4a90-a431-c50606d984b6.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 54 read in full; matches; corrected (quotes added for negotiations and later tenders) |
| lk-a9d84fae-47ea-4832-a99c-6c176e589bcd.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. 81-82 read in full; ten days match; corrected (Title 2 scope, art. 82 as context) |
| lk-ba84c5a5-395e-476f-94b1-af3f48ea459e.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 36 read in full; twelve days and § 6 match; corrected (second questioning may shorten the period, negligible items) |
| lk-bffff4e5-fd40-4d86-8b02-deca459886f3.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Art. 2 § 1, 3° (2017 wording) read against the current text; T stages match; history, successor named |
| lk-c23b6f79-dd90-4c3d-972d-6ee23c450fae.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 29 read with arts. 27-31 and the consolidation; levies and VAT in prices match, 2017 evaluation rule marked as history |
| lk-ccf8efdf-6448-45cc-bf90-e29fc3fd436b.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. 58 and 89 read in full; ninety days match; corrected (condition reworded to the text, Title 2 scope) |
| lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. 41-44 read in full; matches; corrected (art. 42 § 3 is in the 2017 text and is now claimed) |
| lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452.json | PROPOSED | - | Quotes match the decree of 28 April 2017, but which companies and loans it covers rests on Income Tax Code 1992 art. 21, first paragraph, 13°, whose text is not saved, and no current text of KB/WIB 92 art. 2bis is saved, so whether the duty still stands is not settled |
| lk-e0904a91-7b6c-4027-b321-0b7dd601d5ca.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 86 read in full with art. 79 § 2; matches; corrected (quotes for the authority's check, art. 79 § 2 read, Title 2 scope) |
| lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 32 §§ 2-3 read; lists match; corrected (the consolidation changed 'metingen en prestaties' to 'maatregelen en lasten') |
| lk-e0d92153-7351-4c90-af85-44b80950ee16.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Art. 2 § 1, 2° (2017 wording) read in Dutch and French and against the current text; stages match; history, successor named |
| lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. 32 § 1 read in full and compared with the consolidation; list of included costs matches |
| lk-f4b11823-646d-41e2-ae82-fc50b75a0a9e.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Art. 2 §§ 2-3, 4°-6° (2017 wording) read and compared with the current text; matches; history |

### Left proposed

- lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452.json (start-up loans: yearly document before 31 March): Quotes match the decree of 28 April 2017, but which companies and loans it covers rests on Income Tax Code 1992 art. 21, first paragraph, 13°, whose text is not saved (the saved Justel page of the Code has no article text), and no current text of KB/WIB 92 art. 2bis is saved, so whether the duty still stands is not settled. The register entry on invoicing, tax and payment fits only loosely.
- lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c.json (Brussels phytolicence: examination and training certificates): Quotes match the Brussels decree of 31 March 2017, but no current text of it is saved, and who needs a phytolicence, its types, validity and renewal rest on the royal decree of 19 March 2013 and the Brussels ordinance of 20 June 2013, which are not saved.

To settle the first, archive Income Tax Code 1992 art. 21 and a current text of KB/WIB 92 art. 2bis. To settle the second, archive the current Brussels decree, the royal decree of 19 March 2013 and the ordinance of 20 June 2013.

### Rejected

None.

### Points kept as stated limitations

- **Procurement, date of the text.** The 16 procurement propositions quote the 2017 Gazette text. Each was compared with the Justel consolidation to 14 January 2026; amendments after that date are not verified. Differences found: art. 29, last paragraph (replaced in 2018), 'limietdatum en limietuur' in arts. 57, 83, 89 and 92, and 'maatregelen en lasten' in art. 32 §§ 2 and 3.
- **Procurement, scope.** Arts. 78, 80, 81, 83, 86, 88 and 89 stand in Title 2 (open or restricted procedure); whether they apply in the other procedures is not settled by the cited passages. Arts. 65 to 70 do not apply to a negotiated procedure without prior publication below the EU threshold unless the documents say otherwise (art. 93).
- **LEZ, history.** The 2017 wording is not in force. The decrees of 6 September 2019, 22 September 2023 and 26 April 2024 are not saved and the decree of 31 March 2017 states no date of entry into force, so the period in which each 2017 stage applied is not settled; Flie ships no zone criteria (ADR 0035).

## Review decisions, list-112-115 (30 propositions)

The list covers the Flemish low-emission-zone framework (decree of 27 November 2015, government decree of 26 February 2016 as it stands from 15 December 2025, amending government decree of 28 November 2025; 12 propositions), Constitutional Court judgment no. 31/2017 on the Order of Architects (1) and the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (17). For each proposition I read the JSON, every cited passage in full, the surrounding articles named in the [second-opinion section](p1-111-115-review.md) and the register entries it names. 29 are recorded as RESEARCH_REVIEWED and 1 stays PROPOSED; none is rejected. 16 files were corrected before their decision; the second-opinion table says what changed. On the 29 decided files the stock limitation was replaced by "Research proposition reviewed by Fable against the saved texts, not validated". `python3 scripts/legal-review.py check` exits 0 and shows the 29 files as RESEARCH_REVIEWED.

**The annulment action against the decree of 28 November 2025.** Codex records in the metadata of the saved copy that an action for annulment is pending before the Council of State (G/A 247.278/XIV-40.059). I did not treat it as an open question that keeps the propositions PROPOSED, for three reasons. The saved texts show the version from 15 December 2025 as the version in force, without an end date, and nothing saved says the action suspends it. It is not a conflict between two sources and not a question a human can answer from the texts; only the Council of State's ruling settles it. And each of the seven propositions that quote text touched by the decree (`lk-47e281fc`, `lk-7fc5e6aa`, `lk-9e7a2713`, `lk-b3713c2a`, `lk-bafa4bb9`, `lk-cd79b01a`, `lk-ce4f3de3`) names the action in its limitations, and its review note says the outcome must be re-checked. A review attests the reading of the saved text, not that the text will stand. If the decree is annulled, the versions before 15 December 2025 are not in the saved copies and these seven need a new reading.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-02ac03a7-a9e6-4d9a-aeb8-0ea53d99161f.json | PROPOSED | - | The holding is quoted correctly, but no register entry fits: REG-600e2dda covers contracts, insurance and handover and REG-21d350fa covers permits, and neither covers the protection of the architect's title and profession; the Order, not a company, is the actor |
| lk-2fb046b9-1a83-4e02-8d54-e3c86deda756.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | LEZ decree arts. 2 to 4 and 6 read; definition, municipal regulation and the regional and municipal split match |
| lk-47e281fc-b2e5-4348-9642-409303d20271.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Government decree art. 2 §§ 3-6 read with all tables; corrected ("or", M1 quote, actor), then matches; annulment action named |
| lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Government decree arts. 1, 13° and 3 read; day pass, twelve days, one-year permit match; annulment action named |
| lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Government decree art. 4 read with art. 2 § 1; corrected (no named person, municipality quote), then matches; annulment action named |
| lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Government decree art. 2 §§ 1-2 read; criteria from 1 January 2020 match; annulment action named |
| lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | LEZ decree art. 10 §§ 9-10 and government decree art. 7 read; immediate collection, consignation and impoundment match |
| lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Decree of 28 November 2025 read in full; changes, date and motive match; annulment action named |
| lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Government decree art. 2 § 1, 4° read; corrected (name of the card), then matches; annulment action named |
| lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Government decree art. 3 read; the municipal exception matches; annulment action named |
| lk-cec2af33-1c11-45e4-83af-264f20578303.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | LEZ decree art. 8 and government decree art. 6 read; supervisors and powers match |
| lk-f92d8b83-3c98-41ee-936f-969d4a4e7028.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | LEZ decree art. 10 §§ 1, 2, 7 read; corrected (quote for who imposes the fine), then matches |
| lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7.json | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | LEZ decree arts. 8/1 and 10 §§ 3-8 read; corrected (quote for the named driver's 30 days), then matches |
| lk-080d82a9-833a-4715-8a10-2d88d13eda66.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Permit decree art. 84 read in full; stop of the simplified procedure matches |
| lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 35 §§ 1, 3 and 37 §§ 1, 14 read; corrected ("in" versus "in or at", world heritage list), then matches |
| lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 35 §§ 1, 9 read; water manager's advice matches |
| lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 12 read in full with art. 11; limited change matches |
| lk-2ddfadb2-0573-4b76-adda-4fe084915f44.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 35 §§ 1, 17 read; corrected (unsupported words in the actor), thresholds match |
| lk-35c4413d-847c-464d-8778-ab117cc303c7.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 155 read in full; architect's digital co-signature matches |
| lk-38c37932-d611-4c88-b6bf-24869964fa10.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 55 to 63 read; poster rules match; art. 58 added |
| lk-409a84c2-8771-48a0-abe4-1012f1839c5d.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 13 read in full; corrected (which thresholds apply only outside industrial areas), then matches |
| lk-5af706ec-9856-4523-a1bf-4cf1ef270479.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 153/1 read; digital filing of notifications matches |
| lk-633ae558-f6a1-421a-8aae-fd88e967efba.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 23 §§ 1-3 read; notice to owners matches |
| lk-6645c996-0e5a-4644-8094-ac2d6e36945d.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 16 and 20 read; corrected (full quote for mobile projects, art. 20 limitation), then matches |
| lk-78d679ee-5d26-4dcc-a22a-b043401cb703.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Annex 4 read in full; corrected (form number and signature parts quoted), then matches |
| lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 48 read in full; quotes for 4°, 6°, 7°, 13° and § 2, 3° added, then matches |
| lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 162/3 read in full; deemed filing date matches |
| lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 62 read in full; quote for digital delivery added, then matches |
| lk-ebfae28d-403c-4852-811e-d870e1d36c90.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 134 and 135 read in full; corrected (thirty-day appeal period, hearing and 120 days now quoted), then matches |
| lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 11 read in full; corrected (remark on an unread article removed), then matches |

### Left proposed

- lk-02ac03a7-a9e6-4d9a-aeb8-0ea53d99161f.json (Constitutional Court no. 31/2017: the Order of Architects may bring proceedings over infringements of the laws protecting the architect's title and profession). The published extract was read in full and the holding is quoted correctly. The proposition names REG-600e2dda (contracts, insurance and handover) and REG-21d350fa (regional permits). Neither scope covers the architect's title and profession or who may enforce it, and the actor is the Order, not a company: a company running Flie is touched only as a possible defendant, and what counts as an infringement is in the Architect Act of 20 February 1939, which this proposition does not read. It can be decided once the owner says whether the architect rules belong under REG-600e2dda (the four unreviewed propositions on the 1939 Act already name that entry) or get an entry of their own.

### Rejected

None.

### Notes

- Authority tasks: seven permit propositions describe what an authority or advisory body does (heritage, water manager and ASTRID advice, notice to neighbours, content and delivery of the decision, stop of the simplified procedure). They were reviewed because the register entry covers the permit procedure and a company meets these steps as applicant or as contractor for the applicant; each says in its limitations or review note that the task is the authority's.
- `lk-1605dee7` also names REG-d6256ca1 (water management and groundwater extraction), whose scope is dewatering and discharge; its review is recorded under REG-21d350fa.
- No proposition on the list is an executable rule. The deadlines read here (registration the day after entering a zone, 30 days to pay or defend a fine, poster within ten days for thirty days, appeal within thirty days against a suspension) still need the process of ADR 0025 before Flie applies any of them.

## Review decisions, list-113 (37 propositions)

The list covers the Flemish gas distribution safety decree of 29 May 2026 (scope, burial depth, tests, and the chapter on works by third parties near pipes), the Materials Decree (waste duties, delivery receipt, hazardous waste, the levy on abandoned waste, and the asbestos section: bans, the 2034 and 2040 duties of public owners, the inventory certificate), two guidance pages on the renovation obligation and the EPC for non-residential buildings, and the notification decree of 16 July 2010. For each proposition I read the JSON, every cited passage in full with the neighbouring articles, and the register entries it names; where a guidance page named its legal basis and the instrument is saved, I read the instrument as well (Energiebesluit arts. 9.3.1 to 9.3.3, Energiedecreet arts. 11.1/1.2 and 13.4.9/1). 34 are recorded as RESEARCH_REVIEWED and 3 stay PROPOSED; none is rejected. 21 files were corrected before their decision (see the [second-opinion section](p1-111-115-review.md)); the main ones: eight gas-decree files cited art. 3, third paragraph, as "art. 7"; lk-d7d7bf6f lacked the deviations of art. 15; lk-dada9d71 and lk-f5315db3 now quote the Energiedecreet articles behind the guidance. The guidance propositions are reviewed as guidance, not as law. On the five-against-six-year conflict between the two guidance pages: for the renovation term the saved Energiebesluit art. 9.3.1 says six years, also for deeds from 2022 (§ 2) and 2023 (§ 4), so lk-0e7f7f50, lk-4160b06e and lk-f5315db3 follow the instrument and are reviewed; for the demolition proof term no instrument is saved, so lk-c8fc7cc6 stays PROPOSED. `python3 scripts/legal-review.py check` exits 0.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 58 read with arts. 2-4; access prohibition matches; article reference corrected |
| lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 24, 3 § 1, 10 and 25 read; producer duty and definitions match |
| lk-08082626-9fce-41bd-8e91-6856b2c0cf2d.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 5/1 and 6 read in full; conditions and exclusions match |
| lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4.json | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | Guidance and Energiebesluit arts. 9.3.1-9.3.3 read; measures and six years match the instrument; art. 9.3.2 quoted |
| lk-166307a6-3658-4342-9c67-940e55056988.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 16, 17 and 54 read; distances and free zone match; reference and derogation scope corrected |
| lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 12 read in full with art. 3 § 1, 7°; prohibitions and duty of care match |
| lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. 33/1 read in full; conditions and the cladding ban match |
| lk-2f992102-61ba-4266-8bfb-bc40efab7a5d.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 5/2 and 6 read in full; limits and periods match |
| lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 25 read in full; receipt and five years match; limitation on § 3 corrected |
| lk-3815d626-9f17-492c-8b30-f806dd52f618.json | RESEARCH_REVIEWED | REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46 | Arts. 2-4, 77 and 78 read; scope of the decree matches art. 3; title corrected |
| lk-3ddf9ab8-e5b4-4660-aa9e-28b8768b073e.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. 33/5 read with art. 3 § 2; 2034 duty matches; definition of public construction added |
| lk-4026f46c-f4e8-401d-91f0-3dea31141c48.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 40 read with arts. 37-42; four points and 10 cm match; reference corrected |
| lk-4160b06e-7988-43dd-a4b5-86e905631c13.json | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | Guidance page read and checked against arts. 9.3.1 § 1 and 9.3.2; stated as guidance |
| lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 30 read in full; packaging, labelling and identification form match |
| lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 46 read; levy formula, K factors and liable person match; limitation added |
| lk-6253dc63-19ac-4932-a764-d0196ec083a6.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. 33/6 read with art. 3 § 2; 2040 duty matches; full asbestos-safe definition quoted |
| lk-644eca9e-32fe-49be-be9d-c3509adfcbab.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 13 and 11 read; registration duty matches |
| lk-72979cee-72b3-41bc-a522-72c4120461fc.json | PROPOSED | - | The repeal notes are quoted exactly, but the repealing decree of 6 February 2026 is not saved, so what replaced arts. 2 to 5 is unknown, and forms in the saved Omgevingsvergunningsbesluit (versions of 1 December 2025 and 3 November 2026) still describe or quote those articles |
| lk-783f2b62-4941-4511-ad1e-85980b5cb46f.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. 33/1 § 1 read with art. 3 § 1, 5°/1; ban matches; actor wording corrected |
| lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32.json | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | Both guidance pages read; EPC NR dates match the page; stated as guidance |
| lk-7f7d77c8-fafa-42d2-b597-47032ead75c3.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 6 and the 2010 report read; other regulation stays applicable; report stated as explanatory |
| lk-8bb6576f-b951-46df-8d1e-95e647f9642d.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. 33/2 read in full; one sentence, quoted whole |
| lk-9fd3a4b1-5167-4688-8543-c442a54f1a42.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Arts. 33/9 and 33/13 read with art. 3 § 2; dates match; definition of accessible construction added |
| lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. 33/10 read in full; § 3 duties match |
| lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 48 §§ 1-3 read with the rest of chapter 8; third-party duties match; reference corrected |
| lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 48 §§ 4-5 read; conditional ban on mechanical digging matches; reference corrected |
| lk-ada25ef4-a08f-494c-80dc-be2e32dcc419.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. 12 § 4 and art. 3 § 1, 5°/1-5°/2 read; duty and definitions match |
| lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2.json | PROPOSED | - | The Energiebesluit quotes match and the label D rule was corrected, but the guidance says the duty is met with "5% renewable energy (or label E)" while art. 9.3.1 § 4 states only the 5% share: a conflict between guidance and the instrument on what satisfies the duty |
| lk-c8fc7cc6-3b58-4232-8088-fde52a529511.json | PROPOSED | - | Both guidance pages are quoted correctly and disagree on the term to prove demolition (five or six years); no legal instrument for this exemption is among the saved articles read, so the value is unknown |
| lk-cbed727d-16b8-4096-800b-7daaf46c9c05.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 51 read with arts. 49-53; 60 cm and support rule match; reference corrected |
| lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 25 § 1 read with arts. 11 and 13; routes match; quotes for point 3° added |
| lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa.json | RESEARCH_REVIEWED | REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46 | Arts. 14, 15, 56 and 78 read; depths match; art. 15 deviations added |
| lk-dada9d71-3d6f-44c4-b0d1-019f076c135e.json | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | Guidance read; Energiedecreet art. 11.1/1.2 found, read and quoted |
| lk-ebabdffb-fb4f-4f55-a29a-dda09d8540ff.json | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | Guidance page read in full; validity and lapse grounds match; stated as guidance |
| lk-eca2c988-5d5d-4f82-9adb-5b96df9d947d.json | RESEARCH_REVIEWED | REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46 | Arts. 33-36, 75 and 78 read; tests before commissioning match; quote added |
| lk-f5315db3-619f-4536-af95-9863d78ce906.json | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | Guidance read; fine matches Energiedecreet art. 13.4.9/1, now quoted |
| lk-f609458e-9777-4328-9e48-8ac0de0e48f4.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Arts. 33/14, 33/15 and 33/9 § 1 read; certificate at transfer matches |

### Left proposed

- lk-72979cee-72b3-41bc-a522-72c4120461fc.json (Notification decree arts. 2 to 5 repealed from 1 March 2026): The repeal notes are quoted exactly, but the repealing decree of 6 February 2026 is not saved, so what replaced arts. 2 to 5 is unknown, and forms in the saved Omgevingsvergunningsbesluit (versions of 1 December 2025 and 3 November 2026) still describe or quote those articles.
- lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2.json (Guidance with Energiebesluit art. 9.3.1 § 4: 5% renewable share, label D for a single unit): The Energiebesluit quotes match and the label D rule was corrected, but the guidance says the duty is met with "5% renewable energy (or label E)" while art. 9.3.1 § 4 states only the 5% share: a conflict between guidance and the instrument on what satisfies the duty.
- lk-c8fc7cc6-3b58-4232-8088-fde52a529511.json (Guidance: demolition exemption from the EPC NR and label duties): Both guidance pages are quoted correctly and disagree on the term to prove demolition (five or six years); no legal instrument for this exemption is among the saved articles read, so the value is unknown.

To settle lk-72979cee, archive the government decree of 6 February 2026 (BVR 2026-02-06/04) and re-read the notification forms of the Omgevingsvergunningsbesluit against it. To settle lk-c7c0c39d and lk-c8fc7cc6, archive the instrument that sets the demolition exemption from the general EPC NR duty and its proof term, and the rule (if any) that equates the 5% renewable share with label E. Under [D-047877e9-2593-41f5-8123-bc55b8264a28](../../decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28) the five-or-six-year proof term belongs in the open-question register only if Flie's behaviour comes to depend on it; today it does not.

### Rejected

None.

### Remarks

- REG-fdaaffbd (gas installations) rests in its progress note on art. 48 of the royal decree of 28 June 1971; art. 77 of the decree of 29 May 2026 repeals that royal decree (in force 26 July 2026 per the Justel header). The register note should say so; the register was not edited here.
- lk-3ddf9ab8 and lk-6253dc63 state duties of owners of public constructions. They are reviewed because the asbestos register entry covers them and a contractor plans removal work by them, not because the duty rests on a company running Flie.
- lk-9fd3a4b1: the 31 December 2026 date for the common-parts certificate of co-owned buildings falls three weeks after this review; whether the government postponed it was not verified.
- lk-6df7f579, lk-fda7d3ee and lk-ed8ae202 (other batches, not edited here) quote or summarise arts. 2 to 5 of the notification decree from forms dated after or shortly before their repeal; they should carry the same open point as lk-72979cee.

## Review decisions, list-114 (35 propositions)

The list covers the Environmental Permit Decree of 25 April 2014 (18 propositions), the Flemish Government decree of 16 July 2010 on acts that need no environmental permit (16) and art. 20 of the Environmental Permit Government Decree of 27 November 2015 on the public-inquiry poster (1). For each proposition I read the JSON, every cited passage in full with the neighbouring articles and amendment notes, the consolidated VCRO arts. 4.2.2 and 5.3.1 where the decree only amends them, and the register entries it names; the [second-opinion section](p1-111-115-review.md) lists what was read and what was corrected first. All apply to a construction or field-service company working in Flanders, as permit holder, as executor of permitted or notified works, or as the contractor who relies on an exemption, and all fit REG-21d350fa-36ce-433c-9ee8-9e67afa27362 (regional permits, environment and utilities). 34 are recorded as RESEARCH_REVIEWED and 1 stays PROPOSED; none is rejected. 16 files were corrected before their decision, and the review is bound to the corrected text. The 16 propositions on the permit-free acts decree rest on a Justel consolidation without version dates, so the check reports them as UNDATED; that is stated in each. `python3 scripts/legal-review.py check` exits 0.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-023a3e35-0ac8-4fcd-90c2-e9b693d7ca55.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 77 § 6 read with the rest of art. 77; coercion decision, period and costs match |
| lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 17 read in full; corrected (quote for § 2, 3°), then the cases and exclusions match |
| lk-094b16cf-3765-4d54-9197-718ba89652df.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 16, 18, 19 and 20 and the report read; corrected (art. 16 and art. 18 quoted), then matches |
| lk-0bad2a4a-28f7-41e3-8d06-48f7b2960f87.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 7 read in full; joint filing and the execution-phase exception match |
| lk-0d2b2153-c0ec-4cf3-87a7-b9bc65cc0bd4.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 68 read in full; indefinite duration and the named fixed-period cases match |
| lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 101 read in full; corrected (quote for the planning-compensation sentence), then matches |
| lk-16f9c461-c017-4f9c-95de-f48eee389a6e.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 79 read in full with art. 77 § 1; transfer rules and liability for charges match |
| lk-2e8a6068-877a-4b31-9d1f-92be269b39e1.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 4.1 to 4.4 read in full; corrected (missing conditions for buildings and pavements), then matches |
| lk-35b1e930-5f1d-48d5-9bd7-472391689055.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 2.1 and 2.2 read in full; corrected (conditions of art. 2.2, 2° and 3°), then matches |
| lk-37918b28-150f-45ba-89e1-b637527bc4bf.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 11.1 and 11.9 read in full with arts. 11.2 to 11.8; limits and exclusions match |
| lk-37e9d586-bb62-4535-84c5-998610ba3c5e.json | PROPOSED | none recorded | Art. 1.3 differs between the Justel consolidation and the amending article it cites; see below |
| lk-40a94f8b-ce18-4c58-ae5f-5694ea64f799.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 114/8 read in full; periods and thresholds match |
| lk-44311a43-16ed-4519-bd6e-ccdd6460d09f.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 2.1 and 2.2 read in full; corrected (item 10°, party-wall rule, art. 2.2, 2° and 3°), then matches |
| lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 7.2 read in full with art. 7.1; periods and conditions match |
| lk-677c1046-23cf-4c04-a947-a2af4639bcd8.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 77 and art. 75 § 3 read in full; guarantee, amounts and release rules match |
| lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 346 and the consolidated VCRO art. 5.3.1 read; corrected (issuing authority, two-year validity), then matches |
| lk-71fb303c-ed3c-44b4-9396-f747b9547572.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 114/7 read in both versions; corrected (one quote, one exception), then periods and the 100 kW rule match |
| lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 13.1 to 13.3 read in full; corrected (one quote completed), then matches |
| lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 32 read in full; deemed refusal, the exception and the 105/120 days match |
| lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 99 and art. 393/1 read in full; lapse grounds, periods and partial lapse match |
| lk-93afb03b-d702-4a86-925f-1ab497e9aa96.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 11.8 and 11.9 read in full; corrected (one quote completed), then matches |
| lk-9a679cc0-65bd-4581-98f5-96e2351f7695.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 32, 46 and 66 read in full; corrected (one limitation), the refusal rule matches |
| lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 12.1 read in full with arts. 12.2 and 12.3; corrected (quote for 8°), then matches |
| lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 297 and the consolidated VCRO art. 4.2.2 read; corrected to show the version of 1 March 2026, then matches |
| lk-b9f100f9-527d-4020-9add-1587b770eb6b.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 99 § 1 read in full; extension request, deadline, refusal grounds and deemed approval match |
| lk-c2687d0a-492a-4e32-97b2-782ba483e9da.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 8.1 and 8.2 read in full; corrected (quote for items 1° to 5°), then matches |
| lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 14/1 read in full; the list of digital filings and the exception match |
| lk-d00297ce-8b00-49bd-b636-0989a40a2161.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 106 to 113 read; corrected (quote completed, art. 110 derogation added), then periods, deemed acknowledgement and start day match |
| lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 2.1 and 2.2 read in full; items 1° to 4°, their limits and the conditions of art. 2.2 match |
| lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 6.1 read in full; conditions, distances and the definition match |
| lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 10 read in full; items and limits match |
| lk-ee178905-8769-4ce3-8812-a3e4156cf2e5.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 7.1 read in full; temporary acts, periods and limits match |
| lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 55 read in full with arts. 52 to 54; suspension and its three exceptions match |
| lk-f2644987-b68c-4ce4-8c21-9baede56723d.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 12.4 read in full with arts. 12.1 to 12.3; exemptions and the building exclusion match |
| lk-fb7f3634-2929-4dc1-a733-20ca35877d34.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 3.1 and 3.2 read in full; corrected (quotes for items 1° to 3°), then matches |

### Left proposed

- **lk-37e9d586-bb62-4535-84c5-998610ba3c5e.json** (permit-free acts decree arts. 1.2 to 1.6, the general limits of every exemption): a conflict between two saved texts on art. 1.3. The Justel consolidation reads that the acts must not conflict with the prescriptions of regional, provincial or municipal "omgevingsvergunningen voor stedenbouwkundige handelingen", or with the express conditions of "stedenbouwkundige vergunningen", and cites art. 664 of the decree of 27 November 2015 for the first of those phrases. That art. 664, saved in `flemish-permit-government-decree-2015`, replaces the words "stedenbouwkundige vergunningen", which in the consolidation still stand unchanged at the end of the sentence. The consolidation seems to have applied the replacement to other words. On either reading the acts must not conflict with the express conditions of a permit; which regional, provincial or municipal prescriptions the first part names is not settled by the saved texts. The proposition now shows both readings with a quote of art. 664. To settle it: archive the Codex Vlaanderen text of the decree of 16 July 2010 (or the Official Gazette texts of the amending decrees of 27 November 2015 and 15 July 2016) and read art. 1.3 there. The other claims of the proposition (arts. 1.2, 1.4, 1.5 and 1.6) are supported. The 15 other propositions on this decree name it as their companion for the general limits; they do not depend on the wording of art. 1.3 and were decided.

### Rejected

None.

### Notes

- **VCRO is archived.** The batch report says the VCRO could not be checked. `vcro-codex` holds it. lk-b6ffdd19 (permit decree art. 297) now quotes VCRO art. 4.2.2 in its version from 1 March 2026, which limits the notification duty to permit-bound acts of a temporary character and excepts park areas; lk-68d2055a (art. 346) notes that VCRO art. 5.3.1 is unchanged since 2017. Both were reviewed on the corrected text.
- **Placeholder future versions.** Eight cited articles of the permit decree also have a version with the publisher's placeholder start (3000-01-01, or 2100-01-01 for arts. 114/7 and 114/8). I read them: they differ on points that matter (one thirty-day period in art. 111, no exceptions in art. 55, more fixed-period cases in art. 68, notice by secured mail in art. 79). The propositions describe the versions in force and say the placeholder versions are not covered. When a real start date is published, these eight need a successor proposition.
- **Explanatory report.** lk-094b16cf cites the report to the Flemish Government for two points (A3 print on an A2 poster; text generated by the Omgevingsloket). The proposition marks them as explanation, not law; the duties themselves rest on arts. 16, 18 and 20.

## Merge with main, 10 December 2026

While this review ran, another session recorded Opus review decisions on main for 125 of these propositions, on their text before the Fable corrections ([legal review decisions of 10 December 2026](legal-review-decisions-2026-12-10.md)). On merging, the Fable decision and the corrected text were kept, as for P1-081 to P1-085, and each Opus decision was recorded as an Opus second opinion pointing to that report (`OK` for reviewed, `REJECT_RECOMMENDED` for rejected). Opus and Fable differ on twelve:

- Opus recommends rejection where Fable reviewed: `lk-0a464e13`, `lk-1605dee7`, `lk-2ddfadb2` (art. 35 advisory bodies), `lk-633ae558` (art. 23 notice to neighbours), `lk-6645c996` (art. 16 public inquiry), `lk-b04fef4f` (art. 62 delivery of demolition permits), all permit-procedure duties of authorities, and `lk-b6ffdd19` (permit decree art. 297). Fable reviewed them as procedure context for an applicant or contractor; the owner may prefer Opus's stricter reading.
- Opus recommends rejection where Fable left the file proposed: `lk-02ac03a7` (Order of Architects judgment).
- Opus reviewed where Fable left the file proposed for an unsaved or conflicting text: `lk-9414c3b6`, `lk-72979cee`, `lk-c7c0c39d`, `lk-37e9d586`.
