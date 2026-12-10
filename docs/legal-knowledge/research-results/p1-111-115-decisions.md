# P1-111 to P1-115 review decisions — 2026-12-10

Fable recorded the research review decision on the propositions of batches P1-111 to P1-115, as the owner decided ([D-17105b00-3bfb-4133-9f07-1270a1caa43b](../../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b)). Sections follow.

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
