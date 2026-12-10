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
