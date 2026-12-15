# P1-111 to P1-115 follow-up — 2026-12-10

Follow-up of legal research P1-111 to P1-115 ([P1-111](p1-111.md), [P1-112](p1-112.md), [P1-113](p1-113.md), [P1-114](p1-114.md), [P1-115](p1-115.md)), their [second-opinion review](p1-111-115-review.md) and [review decisions](p1-111-115-decisions.md), done at the owner's request. The texts the research and review named as missing were saved with `scripts/legal-sources.ts` (listed under "From legal research P1-111 to P1-115 and its review" in [texts to download](../../texts-to-download.md) and in [legal sources](../../legal-sources.md)): 20 copies covering 10 of 16 items; four were already archived, the special technical provisions of the 2026 gas decree (art. 75) were not found, and the LEZ annex of 9 May 2017 stays open. Two AI research agents (Claude Opus) then applied the new texts, and two Fable reviewers read every changed or new proposition again against the saved texts, recorded a second opinion and the review decision under [D-17105b00-3bfb-4133-9f07-1270a1caa43b](../../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b). A changed proposition that had a review was set back to PROPOSED before Fable decided it again. `python3 scripts/legal-review.py check` passed after each step.

A reviewed proposition is reviewed by Fable against the saved texts; it is not validated and not legal advice, and authorises no application rule.

| Part | Changed | New | Second opinion OK | Corrected | Research reviewed | Left proposed |
|---|---:|---:|---:|---:|---:|---:|
| P1-111 and P1-112 | 14 | 13 | 18 | 9 | 25 | 2 |
| P1-113 to P1-115 | 14 | 3 | 6 | 11 | 17 | 0 |
| **Total** | **28** | **16** | **24** | **20** | **42** | **2** |

Points for the owner: whether architect rules belong under REG-600e2dda or get their own register entry (`lk-d381f601` and `lk-02ac03a7` wait on it); a new documentation-only conflict on when older municipal regulations lapse under VCRO art. 4.2.6 (6 February 2028 counted from the decree's date, or 1 March 2028 from its entry into force, `lk-2172a676`), not yet in the conflict register; guidance-versus-instrument differences decided for the instrument (`lk-c7c0c39d`, `lk-c8fc7cc6`); forms describing the notification route repealed on 1 March 2026 reviewed as history (`lk-fda7d3ee`, `lk-6df7f579`, `lk-ed8ae202`); advisory-body duties reviewed as procedure context although Opus recommended rejection (`lk-1605dee7`, `lk-2ddfadb2`). Not archived: the permit-free acts amendment of 10 July 2026 (architect condition), the CLP successor of the 1993 dangerous-preparations decree, and later amendments of the Brussels pesticides ordinance (copy updated to 18 June 2014).

## P1-111 and P1-112

### What the newly archived texts settled

- **Start-up loans (KB/WIB 92 art. 2bis; ITC art. 21, 13°, income years 2026 and 2027).** The current art. 2bis is the same as the 2017 wording except for the third paragraph: since 1 January 2020 (royal decree of 28 June 2019) the copy of the yearly document is sent electronically. Art. 21, first paragraph, 13° (income 2026 and 2027) exempts interest on loans to a small company registered in the KBO for at most 48 months, granted for at least four years, through a recognised crowdfunding platform, up to 16,270 € (amount for income year 2026). Successor proposition written; the old one now points to it.
- **Brussels phytolicence.** The royal decree of 19 March 2013 (federal) says who needs a phytolicence: every professional user, distributor or adviser needs the fitting licence (P1, P2, P3, P2s); P1 holders work under the authority of a P2 or P3 holder, at most ten per holder, after a declaration; licences last six years, renewal can be requested at the latest 30 calendar days before expiry after the required training activities, and changes are notified within 20 days; storage rules (locked store, sign, P2/P3 manager, registers) apply. The Brussels ordinance of 20 June 2013 (as archived) bans plant protection products in public spaces (transition until 31 December 2018), lets only P2 holders use derogations, with 24 hours' notice and a three-year register, and requires the phytolicence knowledge; the Brussels training decree of 31 March 2017 is in force from 19 May 2017 (Justel header) and lists no amendment.
- **Architects (Act of 26 June 1963, Act of 20 February 1939).** Practising architecture (designing and supervising works that need a permit and an architect) without being registered is punishable (art. 53 of the 1963 Act: 8 days to 3 months and 200 to 1,000 €, as quoted in the proposition; legal persons civilly liable), and using the title is protected by the 1939 Act (fines in arts. 10 and 12). The 1963 Act's art. 2 now carries the amendment of 9 October 2023 (in force 23 December 2023). Useful for a design-and-build company: it cannot design itself without an architect. No register entry fits these propositions well (REG-600e2dda used); a fitting entry may be missing, registers not edited.
- **LEZ history (amending decrees of 6 September 2019, 22 September 2023 and 26 April 2024).**
  - 2019 decree: in force on the first day of the month after ten days from publication (Codex: 1 November 2019), art. 2 (the changes to art. 2) from **1 January 2020**. It did not touch the M and N stages; it added T stage V from 2028 and point j) (T under 130 kW until 2028), made e) and f) access five years, extended f), treated LPG and bio-ethanol as petrol, replaced the DIV database by the Crossroads Bank and added foreign registers through the national contact point, replaced the T table of § 3 (now T ≥ 130 kW), changed the § 5 limit from 24 hours to 'the day', added stage V to § 6 and repealed the wheelchair-lift definition, and replaced art. 4 on registration.
  - 2023 decree: in force six months after publication, **27 April 2024** (date stated in the preamble of the 2024 decree, same as Codex). Replaced § 1 (new stages to 2035, plug-in hybrids no longer exempt, mobile cranes by art. 1 § 2, 74), the § 3 N2 ≤ 2610 kg table, added late-registration regularisation to § 5, replaced § 6 and art. 3 (individual permits, day pass at most 12 days a year), extended the T under 130 kW date to 2030.
  - 2024 decree: in force on publication (Codex 16 May 2024). Added m) and n) (oldtimers over thirty years) and their registration.
  - Result for the 2017 wording: the 2017 M/N stage b) (diesel Euro 5/V, petrol/gas Euro 2/II) applied from 1 January 2020 to 26 April 2024 and continued under the 2023 wording; the 2017 stages from 2025, 1 September 2027 and 2028 never took effect. For T, stage IIIb applied from 1 January 2020; the 2017 stage IV from 2025 never took effect. Plug-in hybrids ≤ 50 g CO2/km were admitted until 26 April 2024. The 24-hour limit of § 5 applied until 31 December 2019. The light-vehicle tables of § 3 (1° to 3°), the M3/N2/N3 table (5°) and § 2 were never amended. The 2023 stages from 2026 were removed on 15 December 2025 before they started.
  - The stale reference in art. 4 § 1, 3° to 'art. 2 § 1, 3°, b) to d)' comes from the 2019 decree (when 3° had a) to d)), was kept in 2023 and 2024, and no longer fits since 15 December 2025.
- **Ministerial decree of 23 July 2001, art. 4 § 2.** Plates with index letter 'O' may be issued for vehicles in use for more than thirty years (25 to 30 years may keep an O plate for the same holder; reserved plates carry a red 'Oldtimer' vignette). This is what LEZ point n) refers to.
- **Decree of 16 May 2008.** Traffic signs are placed, at its own cost, by the authority managing the road (a municipality on provincial or regional roads only with Flemish Government permission); works in progress on the public road are marked by whoever carries out the works; obstructions by whoever caused them, otherwise by the road authority at the causer's cost.

### Changed propositions

- [lk-d6bb4248](../propositions/lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452.json): history limitation rewritten, successor lk-0602dc92 named, stock limitation.
- [lk-9414c3b6](../propositions/lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c.json): added the training decree's entry into force (19 May 2017) and art. 20; limitations now point to the new phytolicence propositions; second opinions kept.
- [lk-02ac03a7](../propositions/lk-02ac03a7-a9e6-4d9a-aeb8-0ea53d99161f.json): added current art. 2 sentence and the 2023 amendment note; limitations point to the new architect propositions and note the missing register entry; second opinions kept.
- [lk-e0d92153](../propositions/lk-e0d92153-7351-4c90-af85-44b80950ee16.json) (2017 M/N stages): timing claims on when the stages applied and ended; successor and superseded limitations rewritten; review reset.
- [lk-bffff4e5](../propositions/lk-bffff4e5-fd40-4d86-8b02-deca459886f3.json) (2017 T stages): 2019 stage V addition, IIIb applied from 2020, stage IV never applied; review reset.
- [lk-676dac31](../propositions/lk-676dac31-6049-4efc-8015-6664d1c266d2.json) (2017 always admitted): 2019 changes to e), f), h), j); plug-in hybrids until 26 April 2024; review reset.
- [lk-67011b2d](../propositions/lk-67011b2d-b791-44e3-a830-19af9a184999.json) (2017 light tables): Crossroads Bank and foreign registers from 1 January 2020, tables unchanged; review reset.
- [lk-f4b11823](../propositions/lk-f4b11823-646d-41e2-ae82-fc50b75a0a9e.json) (2017 heavy tables): T table replaced 1 January 2020, N2 table 27 April 2024, 5° and § 2 unchanged; review reset.
- [lk-3b47fd5f](../propositions/lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f.json) (2017 § 5, 24 hours): 24 hours until 31 December 2019; regularisation sentence from 27 April 2024; review reset.
- [lk-45e3c306](../propositions/lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7.json) (2017 definitions): stage V and 8° repeal from 1 January 2020, § 6 replaced 27 April 2024; review reset.
- [lk-cd79b01a](../propositions/lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3.json) (current always admitted): O plates of MD 23 July 2001 art. 4 § 2 quoted; m) and n) from the 2024 decree; review reset.
- [lk-9e7a2713](../propositions/lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6.json) (registration): origin of the stale cross-reference; O plates quoted; review reset.
- [lk-2fb046b9](../propositions/lk-2fb046b9-1a83-4e02-8d54-e3c86deda756.json) (LEZ decree arts. 3-4): who places signs and bears the cost under the 2008 decree; limitation narrowed to the unread Highway Code; review reset.
- [lk-bafa4bb9](../propositions/lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223.json) (2025 amending decree): what changed against the 2023 wording; 'not compared' limitation replaced; review reset.

All reviewed propositions changed here have `review: null`, the stock limitation and their second opinions kept.

### New propositions

- [Start-up loans through a crowdfunding platform, yearly document of the borrowing company](../propositions/lk-0602dc92-17be-460f-8854-f7408f3052c4.json) (deadline): passages p-0d0e912fca0b2afb7e0ab019, p-1c3c55a95683ce7151b7bf42, p-214f2200e2e73bb90ee6fc4e, p-456a3c86012e24402803b439.
- [Who needs a phytolicence](../propositions/lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b.json) (obligation): passages p-138507b0152a03c63b2b6479, p-2385c5aab363991831f34174, p-86d12103bc62f336a7f13c58, p-9cd44caf423fc9b4fbfdab3c, p-b600c202122cca67e32fc22a, p-e5925d8675fa9c3bf01c4863.
- [Phytolicence, conditions, validity and renewal](../propositions/lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d.json) (deadline): passages p-34a0f060d14d5696b9b7cb32, p-3b29656c30d8fcd8d5f76907, p-4775b7e2266822a4df13efab, p-54236a3c751d516e19213135, p-e17c5e617a4b56cb2cc30fa5, p-f1745532dc5726ec5f5d50ac.
- [Professional users of plant protection products, storage and registers](../propositions/lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b.json) (obligation): passages p-01737e112189c2e7b7b6987f, p-112e958d123bfbf6fdbf20b0, p-1dac543f03a668e62a3d844b, p-9f36198d10ba0f85ba77244a, p-e73c67c514c20a207c977999.
- [Brussels phytolicence knowledge requirement](../propositions/lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed.json) (obligation): passages p-29747dbceda005b4fced097f, p-2e55146f8688f0cda92cdeec, p-3728ec2b5358a99326993861, p-74b40278815c609a3ff994c2, p-9406d15d23043023038ec0c3, p-94f415f804cd415240b43158, p-9bd8e2752f934a4d4d173f0c, p-b81bd6728fdef4afde4ea0b3, p-bf2dd94b6642619e7a4bf07d.
- [Brussels ban on plant protection products in public spaces and sensitive areas](../propositions/lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378.json) (prohibition): passages p-00b2259bb0e695f92572d6c4, p-0a1f19539edb0305a8de14f4, p-2a9724fa23b8b82b6541042a, p-38f9e4b2d42d8eac05223ce0, p-530588b0b53446604caf5345, p-a6209e93d625d5422b09899d, p-e02b8e1a163ac751fedb2a9c.
- [Unlawful practice of architecture](../propositions/lk-21bc765f-e615-4abd-a257-d3775ca82f8b.json) (prohibition): passages p-37cbe24db9da2f18bc559084, p-38975c63abf6b13b410af6ef, p-cbb20bb88262eb4fdb5b50a1, p-db7b54f9ea423c72f88ba466, p-dd872e07c798716436ee401d.
- [Protected title of architect](../propositions/lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3.json) (prohibition): passages p-703159d59cb01216ba73bebc, p-7bd549fb4afb15abe674fff2, p-9a8bdce85da30b120ad360ea, p-dd872e07c798716436ee401d.
- [Flemish government decree of 6 September 2019 amending the LEZ decree of 26 February 2016](../propositions/lk-5d99b653-7e2e-4689-853a-4a6dd345296f.json) (amendment): passages p-458f0fd5ef659b473d39ce57, p-66cedbf30007429a51cd0639, p-9549e4d5632fe24532f1c6d8, p-ba1a447448efb2f95f1208a1, p-f4ed3d947f606081100234e8, p-f9d7bbacd636fb4df66f7147.
- [Flemish government decree of 22 September 2023 amending the LEZ decree of 26 February 2016](../propositions/lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.json) (amendment): passages p-4636eb36b2602903b8cccd3a, p-4a459a5e3a5756247c528e22, p-4e617b78d7d23bcba0e9f679, p-77edff6124651ccc0d87333c, p-7bbc98139f770ebf4aef1ca9, p-a054d158df4241ca25d91d1a, p-a6683353b441e3e9125e7149, p-d91f2a45902e61af10c23c9e.
- [Flemish low-emission zones, access stages under the 2023 wording](../propositions/lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036.json) (threshold): passages p-4636eb36b2602903b8cccd3a, p-77edff6124651ccc0d87333c, p-7bbc98139f770ebf4aef1ca9, p-a054d158df4241ca25d91d1a, p-b310428ff76e687f962ed399, p-b6f2c08f8db2b3ab8b7bdbf2, p-f0aae65fc568aab35e5e7188.
- [Flemish government decree of 26 April 2024 amending the LEZ decree of 26 February 2016](../propositions/lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4.json) (amendment): passages p-4636eb36b2602903b8cccd3a, p-47047d7638a6f757253f78fa, p-69a8bec4e52f5a1823927523, p-ac52739bd3a3f411b4e55eb5.
- [Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs, arts. 7, 8 and 10](../propositions/lk-141dd9e1-aef5-4ddb-ae25-59cef321576c.json) (obligation): passages p-44f7e9e233a6a0c33e63aefc, p-5566286e9ed06aec86bcb6e1, p-7e9fd63c04d80dd7c2e7af45, p-acdcc323c1d8e63d83885564, p-c4b5c293552bad510c250e43.

### Still open

- The decree of 31 March 2017 states no date of entry into force; when the 2017 LEZ wording started to apply is not settled (the amending decrees settle only when it ended).
- The LEZ annex with emission limit values (2017 Gazette) is still unreadable in the extraction.
- The action for annulment against the decree of 28 November 2025 (Council of State, pending per Codex metadata) was not followed up.
- Art. 4 § 1, 3° of the LEZ decree still refers to art. 2 § 1, 3°, b) to d), which no longer exist; the literal reading is not settled by any text.
- The decree of 28 November 2025 art. 3 adds 'a sixth paragraph' to art. 2, which already had a § 6 (definitions) since 2017; the numbering clash was noticed, not examined.
- Highway Code art. 71.2 (meaning of signs F 117 and F 118) and the road-works signalling rules were not read.
- The Brussels pesticides ordinance is archived only in its version to 18 June 2014; later amendments not checked.
- The 2017 wording of ITC art. 21 is not saved, and the 16,270 € amount for income year 2027 was not verified.
- No register entry fits the architect propositions (REG-600e2dda used as closest); a new entry may be needed (registers not edited).
- No second opinions recorded for the new propositions.

### Fable review

Fable read the 27 propositions changed or created by the follow-up of P1-111 and P1-112 against every cited passage and the neighbouring provisions in the saved texts (start-up loans, the phytolicence texts, the architect Acts, the LEZ amending decrees of 2019, 2023, 2024 and 2025, the ministerial decree of 23 July 2001 and the decree of 16 May 2008), gave a second opinion on each and recorded the review decision under [D-17105b00-3bfb-4133-9f07-1270a1caa43b](../../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b). Second opinions: 18 OK, 9 CORRECTED, none NEEDS_HUMAN or REJECT_RECOMMENDED. Decisions: 25 RESEARCH_REVIEWED, 0 REJECTED, 2 left PROPOSED. A reviewed proposition is reviewed by Fable against the saved texts, not validated, and authorises no application rule. `python3 scripts/legal-review.py check` exits 0 with these statuses.

The LEZ dates hold on the saved texts: the 2019 decree took effect on 1 November 2019 (Codex date, consistent with publication on 3 October 2019) and its art. 2 on 1 January 2020 (stated in its art. 6); the 2023 decree on 27 April 2024 (six months after publication on 27 October 2023, date stated in the preamble of the 2024 decree); the 2024 decree on publication (Codex: 16 May 2024); the 2025 decree on 15 December 2025 (its art. 4). The start-up loan ceiling of 16,270 euro is the indexed amount for income 2026 on both FisconetPlus pages.

| File | Title | Second opinion | Decision | Register | Finding |
|---|---|---|---|---|---|
| lk-0602dc92-17be-460f-8854-f7408f3052c4.json | Start-up loans: yearly document, current text | OK | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 2bis and art. 21, first paragraph, 13° read in full; 31 March, electronic copy since 1 January 2020, 48 months, four years and 16,270 euro (indexed amount for income 2026; the 2027 page prints the same 2026 amounts) match |
| lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452.json | Start-up loans: yearly document, 2017 wording | OK | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | 2017 wording compared with the current art. 2bis: same except the electronic copy; successor named; which loans qualified in 2017 stays unsettled (2017 wording of art. 21 not saved) |
| lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b.json | Who needs a phytolicence | OK | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 2, 3, 14, 20, 21, 22 read; licence types, authority of a P2 or P3 holder, at most ten P1 holders and the sale rule match |
| lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d.json | Phytolicence: conditions, validity, renewal | **CORRECTED** | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 31, 32, 34, 37, 38, 40 read; six years, 30 calendar days before expiry (at the latest), twenty days and 2/3/2/4/6 activities match; corrected: the specific licence also needs a P2 or P3 licence and an exam before a jury (art. 32), quotes added |
| lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b.json | Plant protection products: storage and registers | OK | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 24, 25, 27 to 29 read; store, sign, manager, access, seventy-two hours and registers match |
| lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed.json | Brussels phytolicence knowledge requirement | **CORRECTED** | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Ordinance arts. 2, 3, 13 to 16, 22 and decree art. 20 read; 120/60/16/16 hours and 6/4/2/3 activities match; corrected: only arts. 13 to 16 date from 19 May 2017, not the other articles in the title |
| lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378.json | Brussels pesticide ban in public spaces | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 3, 6 to 11 read; ban, 31 December 2018, 50 and six metres, P2 holder, twenty-four hours and three years match; corrected: a limitation called paving maintenance for a public client 'manager of public spaces', the definition covers plant maintenance |
| lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c.json | Brussels phytolicence examination and certificates | OK | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Every figure compared with the Justel copy (no amendment listed): the same; entry into force 19 May 2017 and art. 20 match |
| lk-21bc765f-e615-4abd-a257-d3775ca82f8b.json | Unlawful practice of architecture | OK | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. 2, 5, 8, 53 read; the penalty is in art. 53 (eight days to three months, 200 to 1,000 euro) and matches |
| lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3.json | Protected title of architect | **CORRECTED** | PROPOSED | - | Arts. 1, 10, 12 read; fines of 200 to 1,000 and 100 to 500 euro and the art. 4 fine in francs match; corrected: art. 10 punishes whoever assumes the title, not whoever calls a company's staff architect; the Flie note no longer prescribes |
| lk-02ac03a7-a9e6-4d9a-aeb8-0ea53d99161f.json | Constitutional Court no. 31/2017: the Order of Architects may sue | OK | PROPOSED | - | New claim on the current art. 2 of the 1963 Act (words unchanged, 2023 paragraphs on personal data, in force 23 December 2023) matches the Justel copy |
| lk-5d99b653-7e2e-4689-853a-4a6dd345296f.json | LEZ amending decree of 6 September 2019 | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Whole decree read; all listed changes match; 1 November 2019 (Codex; consistent with publication on 3 October 2019) and 1 January 2020 for art. 2 |
| lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.json | LEZ amending decree of 22 September 2023 | **CORRECTED** | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Decree and preamble read; 27 April 2024 is six months after publication on 27 October 2023 and is stated in the 2024 preamble; corrected: art. 4 adds the vehicles of g) and j) to those that must register, it does not exempt them |
| lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036.json | LEZ access stages, 2023 wording | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | § 1 of the 2023 wording read row by row; stages, classes and dates match; no stage from 2026 took effect (replaced 15 December 2025) |
| lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4.json | LEZ amending decree of 26 April 2024 | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Whole decree and preamble read; m), n), art. 4 § 1 and entry into force on publication match |
| lk-141dd9e1-aef5-4ddb-ae25-59cef321576c.json | Decree of 16 May 2008: marking works, placing signs | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 2 to 10 read; article numbers checked in the Codex file; corrected: the title's 'at its own cost' had no quote, art. 10 quoted and the wording follows it (the authority that placed the signs) |
| lk-e0d92153-7351-4c90-af85-44b80950ee16.json | LEZ 2017 criteria, M and N | **CORRECTED** | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Timing claims checked against the 2019, 2023 and 2025 decrees: stage b) from 1 January 2020, replaced wording from 27 April 2024, 2025/2027/2028 stages never started; corrected: the requirement did not end on 31 December 2025, it continues without end date since 15 December 2025 (quotes added) |
| lk-bffff4e5-fd40-4d86-8b02-deca459886f3.json | LEZ 2017 criteria, T | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Stage V added 1 January 2020, § 1 replaced 27 April 2024, 2017 stage IV never applied: match |
| lk-676dac31-6049-4efc-8015-6664d1c266d2.json | LEZ 2017 always-admitted vehicles | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | 2019 changes to e), f), h), j) and the end of the plug-in hybrid exemption on 26 April 2024 match |
| lk-67011b2d-b791-44e3-a830-19af9a184999.json | LEZ 2017 unknown Euro norm, light vehicles | **CORRECTED** | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Crossroads Bank and foreign registers from 1 January 2020 match; tables 1° to 3° not amended; quote added for the 2023 replacement of table 4° |
| lk-f4b11823-646d-41e2-ae82-fc50b75a0a9e.json | LEZ 2017 unknown Euro norm, heavy vehicles and T | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | T table replaced 1 January 2020, N2 table 27 April 2024, table 5° and § 2 not amended: match |
| lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f.json | LEZ 2017 correction of the database (24 hours) | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | 24 hours until 31 December 2019, 'de dag' from 1 January 2020, regularisation sentence from 27 April 2024: match |
| lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7.json | LEZ 2017 definitions | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Stage V, Regulation (EU) 2016/1628 and repeal of 8° from 1 January 2020, § 6 replaced 27 April 2024: match |
| lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3.json | LEZ always-admitted vehicles, current | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Art. 4 § 2 of the ministerial decree of 23 July 2001 read: plates with index letter 'O' for vehicles in use over thirty years; m) and n) from the 2024 decree: match |
| lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6.json | LEZ registration duty (art. 4) | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Origin of the reference to 3°, b) to d) in the 2019 decree confirmed; it no longer fits since 15 December 2025 and its literal reading stays unsettled, as the limitation says |
| lk-2fb046b9-1a83-4e02-8d54-e3c86deda756.json | LEZ decree of 27 November 2015, arts. 3 and 4 | **CORRECTED** | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Arts. 7 and 10 of the 2008 decree read; corrected: the cost is borne by the authority that placed the signs, not necessarily the road manager |
| lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223.json | LEZ amending decree of 28 November 2025 | OK | RESEARCH_REVIEWED | REG-a369e077-a654-4e3f-b307-d2831aaaa87f | Comparison with the 2023 wording checked: stages from 2026 and the permit's vehicle groups are gone, stage from 1 January 2020 without end date; motive quoted correctly |

#### Left proposed

- lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3.json (protected title of architect): the quotes and fines match arts. 1, 10 and 12 of the Act of 20 February 1939 and the text was corrected, but no register entry covers the protection of the architect's title: REG-600e2dda is contracts, insurance and handover. The earlier decisions left this question to the owner for lk-02ac03a7 and it is not answered. The fine for breaching art. 4 is already in the reviewed lk-6d292207. It can be decided once the owner says whether title protection belongs under REG-600e2dda or gets an entry of its own.
- lk-02ac03a7-a9e6-4d9a-aeb8-0ea53d99161f.json (Constitutional Court no. 31/2017): the new claim on the current art. 2 of the Act of 26 June 1963 matches the saved text. It stays proposed for the reason of the first round: the actor is the Order, not a company, no register entry covers who enforces the architect rules, and Opus recommends rejection. A choice for the owner: reject it as a power of a professional body, or keep it as context beside lk-21bc765f.

lk-21bc765f (unlawful practice of architecture) was reviewed under REG-600e2dda, because it is the sanction on a contractor's staff who draw plans that need an architect, beside the reviewed propositions on arts. 4 and 6 of the Act of 20 February 1939 under the same entry. If the owner creates an entry for architect rules, it moves there.

#### Rejected

None.

#### Points for the owner

- The researcher's report says a phytolicence renewal "can be requested at the earliest 30 calendar days before expiry"; the royal decree (art. 34 § 5) and the proposition say at the latest 30 calendar days before expiry. The report also places the penalty for unlawful practice in art. 8 § 1 of the 1963 Act; it is in art. 53, as the proposition says. Only the shared report needs these two fixes.
- The Brussels pesticides ordinance is saved as Justel's text "updated to 18 June 2014", although its art. 22 already carries a change in force on 1 January 2015; the two propositions on it are reviewed with the limitation that later amendments were not verified.
- The start-up loan propositions use the tax entry REG-019a5498, which fits only loosely; the amount for income 2027 is not verified, because the 2027 page still prints the amounts for income 2026.
- Still unsettled by the saved texts, and stated as limitations: when the 2017 LEZ wording started to apply (the decree of 31 March 2017 gives no date); the reference in art. 4 § 1, 3° of the LEZ decree to art. 2 § 1, 3°, b) to d), which no longer exist; the annulment action pending against the decree of 28 November 2025; the numbering of the second § 6 added to art. 2 in 2025.

## P1-113 to P1-115

Follow-up on the texts archived on 10 December 2026 (legal research P1-111 to P1-115). Only propositions of P1-113, P1-114 and P1-115 were changed. `python3 scripts/legal-review.py fill` and `npx prettier --write` were run on these files, and `python3 scripts/legal-review.py check > /dev/null` exits 0.

### What the new texts settled

- **Notification acts** (`flemish-notification-acts-amendment-decree-2026-02-06`, read in full with its report and the Council of State advice). From 1 March 2026 the decree of 6 February 2026 repeals arts. 2 to 5 and art. 1, 1°, 2° and 4° to 9° of the notification decree of 16 July 2010. Its art. 3 is the transitional rule: acts notified before 1 March 2026 are handled under the procedural rules that applied on the date of notification. Per the report:
  - notification is now reserved for temporary acts;
  - old arts. 2 and 3 (stability works inside buildings and on facades and roofs) moved into the permit-free acts decree, arts. 2.1 and 3.1, 2° and 4°. The Codex version of those articles from 5 September 2026 requires an architect when stability works are involved;
  - old art. 4 (attached annexes up to 40 m²) stays subject to a permit;
  - old art. 5 (seaport areas) is now only an exemption, under arts. 4.1 to 4.4 of the permit-free acts decree. Their seaport limits match the figures the forms still print.

  This settles the open point in lk-72979cee. The forms B35 to B37 and OV-07 print outdated extracts. The repeal is the legal instrument in force, so it is the default.
- **Municipal permit-acts list** (`flemish-municipal-permit-acts-list-decree-2026-02-06`). From 1 March 2026 a municipality may impose a permit duty only for the acts on a limitative list, and only through an urban-development regulation that cannot deviate from the list's wording. The listed acts are tree felling, heritage woody plantings, and roof and wall works on protected or delimited heritage, including solar panels, heat pumps and air conditioning. Per the report, older regulations with other permit or notification duties lapse by law on 1 March 2028 unless adapted.
- **Permit-free acts, art. 1.3** (`flemish-permit-free-acts-decree-2010-07-16-codex` and `flemish-permit-free-acts-amendment-decree-2016-07-15`). The Codex text, art. 2 of the 2016 amending decree (with its report) and art. 664 of the 2015 decree agree. The acts must not conflict with regional, provincial or municipal urban-development *regulations* (verordeningen), nor with the express conditions of environmental permits for urban-development acts. The Justel consolidation is wrong here.
- **Permit-free acts, 2026 amendment** (`flemish-permit-free-acts-amendment-decree-2026-02-06`). I compared the Justel and Codex texts of every article that the 16 P1-114 propositions quote. Justel already includes the 2026 amendments, with two exceptions:
  - the repeal of art. 3.1, 8°/1 (the road-ditch culvert, now art. 12/1.3, for any property, without the 30 m radius, and with no length limit for separate cycle paths);
  - the insertion of "of niet vergunningsplichtige" in the first paragraph of art. 7.1.

  Only lk-37e9d586, lk-fb7f3634 and lk-ee178905 needed changes. The other 13 P1-114 free-acts propositions still match the Codex text.
- **Renovation obligation** (`flemish-renovation-obligation-circular-omg-veka-2022-1`; Energiebesluit arts. 9.2.6/2, 9.2.6/3, 9.2.7/3 and 9.3.2):
  - *Five against six years.* These are two different exemptions, not a conflict. The EPC and minimum-label duties (arts. 9.2.6/2, 9.2.6/3, 9.2.7/3) exempt a unit demolished as a whole if the owner reports it to VEKA one month in advance and proves the end of demolition **within five years after the demolition permit was granted**. Art. 9.3.2 exempts from the renovation obligation buildings **demolished within six years after the transfer**. The renovation-obligation web page's "6 years" for the EPC exemption is the agency's wording. Default: five years (instrument).
  - *5% renewable energy.* The circular also states the 5% share with no label E alternative. Label E is the separate 2030 minimum label of art. 9.2.6/3. Default: 5%.
  - *Scope.* The circular confirms that a mere extension of a building or long lease between the same parties, and a partial demerger, fall outside the renovation obligation. The Energiedecreet art. 11.2/2.1, § 1 (`flemish-energy-decree-2009`, archived earlier) itself excludes merger, absorption and demerger and passes a running obligation to an heir or legatee.
  - *Circular still says five years.* The circular (2022 text, effect from 1 January 2023) still speaks of five years for the renovation obligation, while the instrument now says six. Under D-047877e9 the instrument is the default and the guidance does not change it. lk-0e7f7f50 and lk-f5315db3 already take six years from the instrument, so they are unchanged.
- **VLAREMA**:
  - Art. 1.2.1, § 2, 85° defines a waste carrier as someone who transports waste professionally *on behalf of third parties*. A company carrying its own waste is therefore not a carrier for the art. 6.1.2.1 registration.
  - Art. 6.1.3.1 excludes a producer that makes its own arrangements from registration as collector, dealer or broker.
  - Art. 6.1.1.2, § 4 lets the identification form serve as the delivery receipt. Under § 1, when a transport is exempt from the identification form (for example a small business with fewer than ten employees bringing its own waste to a collection point), the delivery receipt is still required.
- **Gas**. Art. 1, 2° to 4° of the royal decree of 21 September 1988 defines client, designer and contractor. The contractor carries out works "outside an employment contract", so the third party (derde) of the natural-gas distribution safety decree is the company, not its employees.
- **Watercourses Act 1967** (Codex). Art. 14 is repealed (no text since 29 June 2019). Art. 12, § 1 (version from 20 July 2024) requires an authorisation of the competent water manager for any improvement works or other works on, over or under an unnavigable watercourse by others. A favourable advice in the permit procedure counts as that authorisation if its conditions are imposed in the permit. Art. 35, § 9 of the Omgevingsvergunningsbesluit still cites arts. 12 and 14 with the old wording.
- **Royal decree of 11 January 1993** (dangerous preparations/mixtures). It was repealed from 1 June 2015 (royal decree of 11 February 2010, art. 27). Its art. 1, § 2 lists the dangerous categories. Art. 35, § 17 therefore refers to a repealed text.

### Changed propositions

- [lk-37e9d586](../propositions/lk-37e9d586-bb62-4535-84c5-998610ba3c5e.json): art. 1.3 settled with the Codex text (p-03c47f66de1acf65fdf8a19a), the 2016 amending article (p-b41d391572d3f468a95d5425) and its report (p-b64ca42d38b6b67f6895f3df). The title, the art. 1.3 condition and the "open point" limitation were replaced. It had no review; second opinions kept.
- [lk-fb7f3634](../propositions/lk-fb7f3634-2929-4dc1-a733-20ca35877d34.json): the road-ditch culvert was taken out of the art. 3.1 claims and moved to a new exception citing amendment art. 4, 7° (p-5bdd3ceba6c2aa7471c5fa5c), Codex 3.1 "8°/1 ..." (p-8d5a02cd361ce32266e5d129) and Codex 12/1.3 (p-87f1f7e6dcb8792edc331cd0). Added a limitation recording the Codex comparison. Review set to null and the stock limitation added.
- [lk-ee178905](../propositions/lk-ee178905-8769-4ce3-8812-a3e4156cf2e5.json): art. 7.1, first paragraph, now also covers non-permit-bound acts (Codex p-18dc736d0ae7d5a619e93129; amendment art. 15, 1°, p-f3dd292e2fedd6f569638292). Title, condition, timing and limitation updated. Review set to null and the stock limitation added.
- [lk-72979cee](../propositions/lk-72979cee-72b3-41bc-a522-72c4120461fc.json): rewritten on the amending decree (arts. 1 to 4: p-5f68d6e509e12ec7bbdb15f5, p-afd5d0d1695cfe9152320d03, p-da3d76fae107b527d3539c12, p-c3d01c53412c531904c2cdf5) and its report (p-9577bc8fee6fbbd1487ca55a, p-2a0260a992b8ec440126864a). It also cites:
  - Codex 2.1, 2° and 4° (p-0642fcdaf89b6abda839df3c);
  - Codex 4.1, 4.2 and 4.3 (p-774b07d9e24996c05c6ddb79, p-930218ccc00746b9a41c570e, p-038645ef0d7587a8a7c16a23);
  - the free-acts amendment report (p-4855c3f73881fb555dd4389d).

  The transitional rule was added. The "repealing decree not archived" limitation was replaced by the settlement. It had no review.
- [lk-fda7d3ee](../propositions/lk-fda7d3ee-533a-48b4-973b-f492ba8f0040.json), [lk-6df7f579](../propositions/lk-6df7f579-18ba-47c7-9bf9-fb9a8175938c.json): the titles now say old art. 5 was repealed by the decree of 6 February 2026. The limitation names the successor exemptions arts. 4.1, 4.2 and 4.4 (resp. 4.3 and 4.4), says that the figures match and that the form route is outdated, and notes the transitional rule. For lk-6df7f579 it also notes that the "class A" statement does not appear in art. 4.3. Claims unchanged; they had no review.
- [lk-ed8ae202](../propositions/lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7.json): title and limitation now say where parts c), d) and e) went (2.1/3.1 exemptions, a permit, 4.1 to 4.4). For part g) the limitation points to the municipal-list decree and the 1 March 2028 lapse. Claims unchanged; it had no review.
- [lk-c8fc7cc6](../propositions/lk-c8fc7cc6-3b58-4232-8088-fde52a529511.json): the five-against-six-years point is settled with Energiebesluit 9.2.6/2 (p-5c69255d59a4c361b4c4bcc3), 9.2.6/3 (p-250ccb99a9311fb47c8e0214), 9.2.7/3 (p-26c8c70646ccbcfd45e8f678) and 9.3.2 (p-bdb3ba48f2d6c801703815bc). Title, action, condition, timing and limitations were rewritten. It had no review.
- [lk-c7c0c39d](../propositions/lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2.json): added the circular's 5% sentence (p-883972d4fd90e42815fdae35). The "label E" open point is settled for the 5% share (the instrument). It had no review.
- [lk-4160b06e](../propositions/lk-4160b06e-7988-43dd-a4b5-86e905631c13.json): added evidence from the circular (p-e5d0a6be45e5193416b10c54: lease transfer to a third party, extension, partial demerger) and from Energiedecreet art. 11.2/2.1 (p-1efe61c28f2d8c5a7b11cbe0: merger and demerger, heirs). Added an exception saying which exclusions have an instrument or circular basis. Replaced the "circular not saved" limitation and updated the second-reading note. Review set to null and the stock limitation added.
- [lk-644eca9e](../propositions/lk-644eca9e-32fe-49be-be9d-c3509adfcbab.json): added VLAREMA 85° (p-1e5fa9937a4ce347a11bc178), 6.1.2.1, § 1 (p-7ba4fac81b153dd72a1dfaca) and 6.1.3.1 (p-42d024095c1cc18de079bb61) as a further-rules condition. The "own-waste carriage not verified" limitation was replaced. Review set to null and the stock limitation added.
- [lk-340092f4](../propositions/lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9.json): added VLAREMA 6.1.1.2, § 4 (p-223ee0b029f8dfad11e7e4e5) and § 1, 3° plus its last paragraph (p-bde5aea1c8e6ae8b253fd14c). Limitation updated. Review set to null and the stock limitation added.
- [lk-1605dee7](../propositions/lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d.json): added a condition on the current arts. 12 and 14 of the 1967 Act (p-de5c51e0c0605746399fec02, p-9c8daa3ac5f3a6f4ad658112). Art. 35, § 9's reference is outdated. Limitation updated. Review set to null and the stock limitation added.
- [lk-2ddfadb2](../propositions/lk-2ddfadb2-0573-4b76-adda-4fe084915f44.json): added a condition on the repeal note of the royal decree of 1993 (p-6c6f8dcdbdf738d15bd34070) and its art. 1, § 2 (p-adb8c976c0bc35340c762255). Added a limitation that the successor (CLP) is not archived. Review set to null and the stock limitation added.

Second opinions were kept in all changed propositions.

### New propositions

- [Watercourses Act 1967, art. 12: authorisation of the water manager for works on, over or under an unnavigable watercourse; a favourable permit advice counts as authorisation](../propositions/lk-76bd7e3a-4248-47d2-8ec3-4581a917598c.json). Passages: p-de5c51e0c0605746399fec02, p-f9cefbd18e93a914646d70d0, p-3b5b94350d786823fee390cb.
- [Decree of 6 February 2026, limitative list of municipal permit duties](../propositions/lk-2172a676-6e1f-4525-a76d-5d17552973bf.json). Passages: p-2709d79c47a10052b0f795b0, p-b0f720f91e841c2228578aac, p-3cd7602293e0f4d83969ce5c, p-580a8c3d2930a3bed5e8e397.
- [Natural-gas distribution safety decree art. 2, 8°, with royal decree of 21 September 1988 art. 1, 2° to 4°: definition of third party (designer, client, contractor outside an employment contract)](../propositions/lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec.json). Passages: p-63b97ce200a8237d7528ffbd, p-e306bcb22b1291ec6570a257.

### What stays open

- Gas decree art. 75 (special technical provisions) is still not found in the archive.
- The decree of 10 July 2026 that, per Justel, added the architect condition to arts. 2.1 and 3.1 is not archived as its own source. Whether interior stability works were exempt without an architect between 1 March and 4 September 2026 was not checked.
- Successor rules after the repeal of the royal decree of 1993 (CLP Regulation (EC) No 1272/2008) are not archived. How art. 35, § 17 is to be read is therefore open.
- Whether art. 35, § 9 (outdated reference to arts. 12 and 14) covers every work that needs an art. 12, § 1 authorisation is not settled. Who the competent water manager of a given watercourse is was not worked out.
- Who the waste producer of construction-site waste is (contractor or client) is not settled.
- Energy:
  - declaratory deeds, share deals, usufruct or bare ownership alone and branch-of-activity transfers have only web-guidance support;
  - the "exemption never applies to transfers" statement and the EPC duty on transfer were not traced to an instrument;
  - only one version of art. 9.3.1 is archived, so whether six years also applies to deeds before 1 September 2026 was not checked.
- VCRO art. 4.2.6 (lapse of municipal regulations on 1 March 2028) was not read; the date comes from the report only. Local municipal regulations are not archived.

### Fable review

Second opinion and review decision on the 17 propositions changed or created by the follow-up of legal research P1-113 to P1-115 (14 changed, 3 new). For each I read the JSON, every cited passage in full and the provisions around it, among them: the notification amendment decree of 6 February 2026 (arts. 1 to 4 and its report), the permit-free acts decree in both consolidations (arts. 1.3, 2.1, 3.1, 3.2, 4.1 to 4.4, 7.1, 12/1.1 to 12/1.6) with arts. 2 to 4, 15 and 22 to 26 of its amending decree of 6 February 2026 and art. 2 of the decree of 15 July 2016 with its report, the municipal list decree with its report, VCRO arts. 4.2.5 and 4.2.6, the law of 28 December 1967 (arts. 1, 12, 14, 19), the royal decree of 11 January 1993 (header and art. 1), the royal decree of 21 September 1988 (art. 1), VLAREMA arts. 1.2.1 § 2, 85°, 6.1.1.2, 6.1.2.1 and 6.1.3.1, Energiebesluit arts. 9.2.6/2, 9.2.6/3, 9.2.7/3, 9.3.1 and 9.3.2, Energiedecreet art. 11.2/2.1 § 1 and circular OMG/VEKA 2022/1. 6 OK, 11 corrected; all 17 recorded as RESEARCH_REVIEWED, none rejected, none left proposed. Reviewed by Fable against the saved texts; not validated and not legal advice. `python3 scripts/legal-review.py check` exits 0.

| File | Title | Second opinion | Decision | Register | Finding |
|---|---|---|---|---|---|
| lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec.json | Gas distribution safety decree art. 2, 8° with royal decree of 21 September 1988 art. 1, 2° to 4°: who is a third party | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Both articles read in full; the four definitions are as quoted. The remark that employees are not contractors is marked as a literal reading. Recorded under the same entry as the companion propositions on arts. 48 and 51; REG-fdaaffbd (indoor gas installations) fits only loosely. |
| lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d.json | Permit decree art. 35 § 9: water manager's advice | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | The added condition matches arts. 12 and 14 of the 1967 law. Art. 14 shows only "..."; the Codex table of contents heads its chapter as repealed by the decree of 26 April 2019, art. 13, from 29 June 2019; added to the limitation. Reviewed, as in the first round, as procedure context; Opus recommended rejection (binds the advisory body only). |
| lk-2172a676-6e1f-4525-a76d-5d17552973bf.json | Decree of 6 February 2026: limitative list of municipal permit duties | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | The list is as quoted. Three corrections: (1) VCRO arts. 4.2.5 and 4.2.6 are archived (`vcro-codex`) and are now quoted; the limitation said art. 4.2.6 was not read. (2) Art. 4.2.6 counts the two years from the date the Flemish Government *established* the list (decree dated 6 February 2026); the report counts from the entry into force and gives 1 March 2028. Both readings are now shown and the date is marked not settled. (3) Points c) and e) of the heritage works were claimed without a quote; quoted. |
| lk-2ddfadb2-0573-4b76-adda-4fe084915f44.json | Permit decree art. 35 § 17: ASTRID safety commission | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | The repeal note (1 June 2015) is in the header of the royal decree of 11 January 1993; the dangerous categories named are those of art. 1 § 2, a) to o) (the list runs on into the next passage, read). How § 17 reads after the repeal stays open in the limitations. Opus recommended rejection (binds the commission only). |
| lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9.json | Materials Decree art. 25 § 2: delivery receipt kept five years | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | VLAREMA art. 6.1.1.2 §§ 1 and 4 read in full; the identification form can serve as receipt, and the receipt stays required where the form is not. |
| lk-37e9d586-bb62-4535-84c5-998610ba3c5e.json | Permit-free acts decree arts. 1.2 to 1.6: general limits of every exemption | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | The first round's open point is settled by legal instruments: art. 2 of the decree of 15 July 2016 inserts words before "stedenbouwkundige verordeningen" and art. 664 of the decree of 27 November 2015 replaces "stedenbouwkundige vergunningen"; together they give the Codex wording. The Justel consolidation is wrong on art. 1.3. |
| lk-4160b06e-7988-43dd-a4b5-86e905631c13.json | Guidance: which transfers trigger the non-residential renovation obligation | **CORRECTED** | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | Circular and Energiedecreet art. 11.2/2.1 § 1 read in full; the new exception is right. Corrected: the proposition said the Energiedecreet passes a running obligation to heirs and legatees only; point 2° says the same for a new owner, long leaseholder or building leaseholder, and adds a tightened level where the requirement was raised since. Now quoted. |
| lk-644eca9e-32fe-49be-be9d-c3509adfcbab.json | Materials Decree art. 13 § 1: register of collectors, carriers, dealers and brokers | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | VLAREMA quotes match. The limitation concluded flatly that a company carrying its own waste is no carrier. The second sentence of 85° counts carriage within a broader professional activity as professional, and whether removing waste from a client's site is "in opdracht van derden" is not settled; the limitation now says so. |
| lk-6df7f579-18ba-47c7-9bf9-fb9a8175938c.json | Addendum B37: old notification of buildings in seaport areas | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | The figures match art. 4.3 of the permit-free acts decree, as the limitation says. Corrected: the claims described a notification route with no evidence of its repeal; the repeal (art. 2, 2°), the transitional rule (art. 3) and the entry into force are now quoted in an exception, and the limitation names the differing art. 4.4 conditions. Reviewed as history. REG-632154b9 (fire safety) is a loose second entry. |
| lk-72979cee-72b3-41bc-a522-72c4120461fc.json | Decree of 6 February 2026: notification decree arts. 2 to 5 repealed | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Decree and report read in full; every statement has its quote and the report is marked as explanation. Corrected: the limitation left open whether stability works were exempt without an architect between 1 March and 4 September 2026; arts. 2 and 4 of the amending decree replace points 2° and 4° on 1 March 2026 without that condition, now stated. The first round's open point is settled by the repealing instrument. |
| lk-76bd7e3a-4248-47d2-8ec3-4581a917598c.json | Law of 28 December 1967 art. 12: authorisation of the water manager | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | New. Art. 12 read in full with arts. 1, 14 and 19. Three claims had no quote that says them (compatibility with the river basin plans, appeal to the Flemish Government, classified watercourses); quotes added. The lapse of the appeal is limited to authorisations integrated in a permit for urban-development acts, as art. 19 says. No duplicate: lk-1605dee7 covers the advice in the permit procedure. |
| lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2.json | Guidance with Energiebesluit art. 9.3.1 § 4: 5% renewable share, label D | **CORRECTED** | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | The circular's sentence is as quoted; the instrument and the circular give 5% with no label alternative. Corrected: the limitation said "or label E" is the agency's web wording "only"; narrowed to what was searched (the whole archived Energiebesluit has the 5% share only in art. 9.3.1; ministerial decrees were not read). Guidance against instrument: the instrument's value is followed. |
| lk-c8fc7cc6-3b58-4232-8088-fde52a529511.json | Guidance: demolition exemption from the EPC NR and label duties | **OK** | RESEARCH_REVIEWED | REG-4819b631-7f3c-4896-8dbc-69b6f477665c | Arts. 9.2.6/2, 9.2.6/3 and 9.2.7/3 each say five years after the permit; art. 9.3.2 says six years after a transfer for the renovation obligation. The first round's open point is settled by the instrument. "Never applies on transfer" stays marked as guidance not traced. |
| lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7.json | Notification form OV-07, part 2.1: old notifiable acts | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | The form (version from 1 December 2025) matches old art. 4 as printed in the report of the repealing decree and that report's description of old arts. 2 and 3. Corrected: repeal, transitional rule and entry into force now quoted in an exception; the 1 March 2028 lapse of municipal regulations is shown against VCRO art. 4.2.6 as not settled. Reviewed as history. |
| lk-ee178905-8769-4ce3-8812-a3e4156cf2e5.json | Permit-free acts decree art. 7.1: temporary site acts and units | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 15, 1° of the amending decree inserts "of niet vergunningsplichtige" in the first paragraph; the Codex text has it and Justel does not. The proposition follows the instrument. |
| lk-fb7f3634-2929-4dc1-a733-20ca35877d34.json | Permit-free acts decree arts. 3.1 and 3.2: works at buildings other than dwellings | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 4, 7° repeals item 8°/1 and art. 12/1.3 (inserted by art. 25) exempts the culvert without the 30 m radius; as stated. Corrected: the architect condition was claimed for façade and roof works with a quote of item 4° only; item 2° is now quoted. |
| lk-fda7d3ee-533a-48b4-973b-f492ba8f0040.json | Addenda B35 and B36: old notification of constructions and paving in seaport areas | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | The figures match arts. 4.1 and 4.2 of the permit-free acts decree. Corrected as lk-6df7f579: repeal, transitional rule and entry into force quoted in an exception; differing art. 4.4 conditions named. Reviewed as history. |

Findings beyond single files:

- **Lapse date of older municipal regulations.** The follow-up report says VCRO art. 4.2.6 was not read; it is archived. It repeals the old provisions "twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst [...] heeft vastgesteld". The decree is dated 6 February 2026 and in force 1 March 2026; the report to the government gives 1 March 2028. Two readings (6 February 2028 or 1 March 2028), report against legal instrument. It changes nothing in Flie's behaviour, so under D-047877e9 it is documentation only; it is not yet in the conflict register.
- **Architect condition.** The saved texts show the architect condition for stability works in arts. 2.1 and 3.1 only from 5 September 2026 (decree of 10 July 2026, not archived); the 1 March 2026 wording of points 2° and 4° has none.
- **Art. 4.4.** The seaport figures of old art. 5 match arts. 4.1 to 4.3, but the general conditions of art. 4.4 (industrial area in the broad sense, ecological network zone, rainwater kept on site) are not those of old art. 5 § 4; no current proposition states the seaport limits of arts. 4.1 to 4.3 as claims (lk-2e8a6068 covers the limits outside port areas).
- **Register.** REG-21d350fa and REG-4819b631 fit. REG-d6256ca1 (dewatering) stays a loose second entry on the two watercourse propositions, REG-fdaaffbd on the gas definition and REG-632154b9 on B37.

#### Left proposed

None. The points still open are peripheral to each claim and stated in the limitations: the reading of art. 35 §§ 9 and 17 after the texts they cite were repealed, the lapse date of older municipal regulations, who produces site waste and whether a contractor carries it for third parties, the guidance-only exclusions and the "never on transfer" statement of the energy pages, and art. 75 of the gas decree.

#### Rejected

None. Opus earlier recommended rejecting lk-1605dee7 and lk-2ddfadb2 because they bind an advisory body only; they are reviewed again, as in the first round, as procedure context for an applicant or contractor. The three form propositions (lk-fda7d3ee, lk-6df7f579, lk-ed8ae202) describe a notification route repealed on 1 March 2026; they are reviewed as history, with the repeal quoted, rather than rejected.

## Second follow-up: texts saved on owner's request

The owner asked for the three texts that the follow-up still named as missing. Four copies were saved with `scripts/legal-sources.ts fetch`. They are listed in [legal sources](../../legal-sources.md#copies-taken-on-10-december-2026-p1-111-to-p1-115-second-follow-up) and ticked in [texts to download](../../texts-to-download.md#from-legal-research-p1-111-to-p1-115-and-its-review-10-december-2026). An AI research agent (Claude Opus) then applied them: it changed six propositions and wrote two new ones. Every changed proposition that had a review was set back to PROPOSED, with the stock limitation and its second opinions kept, so that Fable can decide it again. The two new propositions are PROPOSED. After `python3 scripts/legal-review.py fill` and `npx prettier --write`, these checks pass:

- `python3 scripts/legal-review.py check`
- `python3 scripts/legal-index.py --build` and `--check`
- `node scripts/legal-sources.ts verify`
- the seven `scripts/test-legal-*.py` tests
- `python3 scripts/legal-personal-data.py --check`
- `npm run -s check:docs`

This is research against the saved texts. It is not validated and not legal advice.

### What was saved, and what was not found

- **`flemish-permit-free-acts-architect-amendment-decree-2026-07-10`**: the Flemish government decree of 10 July 2026, numac 2026006258, Gazette 26 August 2026, Codex Vlaanderen document 1042291.
  - **How it was found:** through the article relations of the Codex version of art. 2.1 from 5 September 2026 (document 1019375, article version 1549449). Justel's `lookup` lists the same numac.
  - **What it contains:** most of the decree is about vacant business premises and the Flemish Tax Code. Arts. 14 and 15 add the architect sentence to points 2° and 4° of arts. 2.1 and 3.1.
  - **Not found:** a report to the government or the Council of State advice (79.481/1).
- **`reach-clp-implementation-royal-decree-2010-02-11`**: the royal decree of 11 February 2010, Justel, numac 2010024059.
  - Its art. 27 repealed the royal decree of 11 January 1993 from 1 June 2015.
  - It puts nothing in that decree's place. By its art. 1 it implements articles of REACH and of CLP.
  - CLP itself (`eu-clp-regulation-1272-2008`) was already archived.
- **Brussels pesticides ordinance**: no later version or amending act was found.
  - Justel's Dutch page is byte-identical to the archived copy. It is still "updated to 18 June 2014", and the French page gives the same date. The only amendment Justel marks is art. 22, which the copy already shows.
  - Justel's yearly lists of ordinances for 2014 to 2026 have no ordinance whose title names pesticides or the 2013 ordinance. An amendment inside an ordinance with another title would not show there, so later amendments are not ruled out.
  - Saved instead:
    - **`brussels-pesticides-ordinance-2013-implementing-decrees-list`**: Justel's list of the 17 implementing decrees, the newest dated 6 June 2024.
    - **`brussels-plant-protection-low-risk-decree-2024-06-06`**: the Brussels government decree of 6 June 2024, which adds conditions to the art. 9 derogations.
  - The other 15 implementing decrees were not saved.

### What each text settled

- **Architect condition, 1 March to 4 September 2026.** Settled on the wording of the saved instruments:
  - From 1 March 2026, arts. 2 and 4 of the free-acts amendment decree of 6 February 2026 replaced points 2° and 4° of arts. 2.1 and 3.1. The new point 4° reads only "binnenverbouwingen". Neither point says anything about stability works or an architect.
  - Arts. 14 and 15 of the decree of 10 July 2026 add "Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen". Codex dates this from 5 September 2026.
  - Art. 19 backdates only arts. 1, 11, 12, 13 and 16, 2° (to 1 January 2025), not arts. 14 and 15.
  - Art. 4 of the Act of 20 February 1939 ties the general architect duty to works that need a prior application for permission to build.
  - **Result:** in that period the exemption for façade and roof works and for interior renovations, including those with stability works, carried no architect condition. Other rules were not checked: the general limits of arts. 1.2 to 1.6, heritage rules, permit conditions and municipal regulations.
  - **New point:** Codex Vlaanderen notes that actions for annulment of arts. 14 and 15 are pending before the Council of State (G/A 249.568/X-19.424 and G/A 249.573/X-19.423). The note is the document's commentary field, not an indexed passage.
- **Art. 35, § 17 (ASTRID).** Not settled:
  - Nothing Belgian replaced the 1993 decree.
  - CLP repealed Directive 1999/45/EC from 1 June 2015, and its art. 3 now defines when a substance or mixture is hazardous.
  - No saved text says that § 17 now refers to CLP. Reading it that way is an interpretation, so the point stays open.
  - § 17 binds an advisory body and changes nothing in Flie.
- **Brussels pesticides:**
  - **Low-risk products only.** From the first day of the thirteenth month after publication on 17 July 2024, only low-risk plant protection products may be used in the Region. By our count that day is 1 August 2025; the text gives no calendar date. Other products may be used only under art. 9, §§ 1 and 4 of the ordinance, or under the decree's exceptions: organic products used by producers on production surfaces, basic substances, and temporary exemptions from the Minister.
  - **Publicly accessible spaces.** The conditions of art. 10 apply to any use there of products that are not low-risk.
  - **Report before a derogated use.** Under art. 5, in force 27 July 2024, the owner or manager makes sure the user reports the use to Leefmilieu Brussel by e-mail at least 2 working days ahead. The report gives the date, the enterprise number, the reason and the product.
  - **Phytolicence rules.** Arts. 13 to 16 of the ordinance, on knowledge and training, are not touched.

### Changed propositions

- [lk-db306c74](../propositions/lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2.json) (art. 2.1, 1° to 4°):
  - **New evidence:** art. 14 and art. 19 of the decree of 10 July 2026, and art. 2 (points 2° and 4°) of the decree of 6 February 2026.
  - **Timing:** now says that points 2° and 4° carried no architect condition from 1 March to 4 September 2026.
  - **New limitation:** the pending annulment actions.
  - **Review:** set to null, stock limitation added.
- [lk-fb7f3634](../propositions/lk-fb7f3634-2929-4dc1-a733-20ca35877d34.json) (arts. 3.1 and 3.2):
  - **New evidence:** art. 15 and art. 19 of the decree of 10 July 2026, and art. 4 (points 2° and 4°) of the decree of 6 February 2026.
  - **Timing:** a new entry for the same window.
  - **Limitations:** the "by analogy with art. 2.1" wording now names art. 15. The annulment limitation was added.
  - **Review:** set to null, stock limitation added.
- [lk-72979cee](../propositions/lk-72979cee-72b3-41bc-a522-72c4120461fc.json) (notification decree amendment):
  - **Condition on old arts. 2 and 3:** extended with the window without an architect condition, citing arts. 14, 15 and 19 and the replaced point 4°.
  - **Limitations:** the one saying the July decree was "not archived" was replaced. The annulment limitation was added.
  - **Review:** set to null, stock limitation added.
- [lk-2ddfadb2](../propositions/lk-2ddfadb2-0573-4b76-adda-4fe084915f44.json) (art. 35, § 17):
  - **New condition:** cites the royal decree of 2010 (arts. 1 and 27) and CLP arts. 3, 60 and 61.
  - **Limitations:** the "successor not archived" limitation was replaced. It now says that no Belgian successor was found and that how § 17 reads stays open.
  - **Review:** set to null, stock limitation added.
- [lk-b42ab5b7](../propositions/lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378.json) (Brussels ban in public spaces):
  - **New condition:** the report to Leefmilieu Brussel 2 working days ahead (decree of 6 June 2024, art. 5).
  - **Limitations:** the amendment limitation now records the Justel check and points to the new proposition.
  - **Review:** set to null, stock limitation added.
- [lk-a3b1430c](../propositions/lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed.json) (Brussels phytolicence knowledge):
  - **Claims:** unchanged.
  - **Limitations:** the amendment limitation now records the Justel check, and notes that the 2024 decree does not touch arts. 13 to 16.
  - **Review:** set to null, stock limitation added.

### New propositions

- [Permit-free acts decree arts. 2.1 and 3.1, points 2° and 4°: no architect condition from 1 March to 4 September 2026; from 5 September 2026 an architect is required where stability works are involved (decree of 10 July 2026, arts. 14 and 15); annulment actions pending](../propositions/lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3.json).
  - **Free-acts amendment decree of 6 February 2026:** p-241d78e420519f38a6642a94, p-5bdd3ceba6c2aa7471c5fa5c, p-bdb6328e58f4f655ae2c666b, p-4855c3f73881fb555dd4389d.
  - **Decree of 10 July 2026:** p-6ec7e2272857d66f9ddc5c96, p-d54638ea71939790ebb0e894, p-71edb344e542537ab763445b.
  - **Other texts:** p-0642fcdaf89b6abda839df3c (permit-free acts decree, Codex text), p-9577bc8fee6fbbd1487ca55a (notification amendment decree, report), p-be6b9043b17948e01a76cc64 (Act of 20 February 1939, art. 4).
- [Brussels government decree of 6 June 2024: only low-risk plant protection products; derogations under art. 9, §§ 1 and 4 of the ordinance and the decree's exceptions; art. 10 in publicly accessible spaces; report to Leefmilieu Brussel 2 working days ahead](../propositions/lk-cb2e1073-29db-4f17-a645-f226e914ad10.json). Passages: p-3b9b9a2d18feb320c241ce6e, p-a5c55e3ec9739a6bf12c034b, p-9f0486a9efbb3b6f222c0044, p-54c6428dcc29edf62d96a294, p-f8472ad5ad8e3b9464339b53, p-180df51dda5bcc5f252becfe, p-628544ef645a1ebcce64f842, p-a92553b65c94b748fa7e75e3.

lk-ee178905 (art. 7.1) and the other P1-114 free-acts propositions do not quote points 2° or 4° and were not changed.

### What stays open

- **Annulment actions against arts. 14 and 15 of the decree of 10 July 2026.** Their outcome, and what it would mean for the architect condition, was not researched.
- **Missing papers on the decree of 10 July 2026.** No report to the government or Council of State advice on it is saved.
- **Works spanning 5 September 2026.** No transitional rule for works started before that day and continuing after it was found.
- **Art. 35, § 17.** How it reads after the 1993 decree was repealed is not settled by any saved text.
- **Brussels pesticides ordinance.** Amendments made in an ordinance with an unrelated title cannot be ruled out. 15 of its 17 implementing decrees are neither saved nor read, among them:
  - announcement and marking (2016)
  - the application plan in public spaces (2016)
  - aquatic risk zones (2017)
  - the glyphosate and neonicotinoid bans
  - the storage decree of 16 July 2015, which the 2024 decree amends
- **Which products are low-risk.** That follows from Regulation (EC) No 1107/2009 and the federal authorisations, which were not read.

### Fable review

Second opinion and review decision on the 8 propositions changed or created by the second follow-up (6 changed, 2 new). For each I read the JSON, every cited passage in full and the provisions around it, among them: every article version of the Flemish government decree of 10 July 2026 with Codex Vlaanderen's commentary field, arts. 2, 4 and 27 of the permit-free acts amendment decree of 6 February 2026 and its report, the report of the notification amendment decree, art. 4 of the Act of 20 February 1939, the royal decree of 11 February 2010 (all 30 articles, chapter headings), CLP arts. 3, 60 and 61, the Brussels government decree of 6 June 2024 (all nine articles and the preamble), arts. 9 and 10 of the Brussels pesticides ordinance and the list of its 17 implementing decrees. 5 OK, 3 corrected; all 8 recorded as RESEARCH_REVIEWED, none rejected, none left proposed. Reviewed by Fable against the saved texts; not validated and not legal advice. `python3 scripts/legal-review.py check` exits 0.

| File | Title | Second opinion | Decision | Register | Finding |
|---|---|---|---|---|---|
| lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2.json | Permit-free acts decree art. 2.1, 1° to 4°, with art. 2.2: works at dwellings | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 14 adds the architect sentence to points 2° and 4°; art. 2 of the decree of 6 February 2026 gave both points wording without it from 1 March 2026; art. 19 backdates arts. 1, 11, 12, 13 and 16, 2° only. The window 1 March to 4 September 2026 is as stated. Corrected: the decree of 10 July 2026 states no start date for art. 14; 5 September 2026 is the date the Justel footnote and Codex give, now said in the limitation. Annulment actions named. |
| lk-fb7f3634-2929-4dc1-a733-20ca35877d34.json | Permit-free acts decree arts. 3.1 and 3.2: works at buildings other than dwellings | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 15 and art. 4 of the decree of 6 February 2026 read as quoted (art. 3.1 says "fysiek", art. 2.1 "fysieke" bouwvolume, both quoted correctly). Same correction as lk-db306c74 for art. 15. Annulment actions named. |
| lk-72979cee-72b3-41bc-a522-72c4120461fc.json | Decree of 6 February 2026: notification decree arts. 2 to 5 repealed | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | The extended condition on old arts. 2 and 3 has a quote for each step (replacement of point 4°, arts. 14 and 15, art. 19); 5 September 2026 is given as Codex's date; the missing report and Council of State advice 79.481/1 and the annulment actions are in the limitations. |
| lk-2ddfadb2-0573-4b76-adda-4fe084915f44.json | Permit decree art. 35 § 17: ASTRID safety commission | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 27 ("Hetzelfde besluit wordt opgeheven op 1 juni 2015") closes chapter III, which amends the royal decree of 11 January 1993, so it repeals that decree; art. 1 names REACH and CLP articles only. CLP arts. 60 and 61 give 1 June 2015 for Directive 1999/45/EC. No saved text says § 17 now refers to CLP; kept open in the limitations, no effect on Flie. |
| lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378.json | Brussels ban on plant protection products in public spaces | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 5 of the decree of 6 June 2024 adds the report to the conditions of art. 9, § 4 of the ordinance, as stated; 27 July 2024 is marked as Justel's date. The list has 17 implementing decrees; 15 are not saved, as the limitation says. |
| lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed.json | Brussels phytolicence knowledge requirement | **OK** | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Claims unchanged. The decree of 6 June 2024 does not touch arts. 13 to 16; the limitation on later amendments is honest. |
| lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3.json | Arts. 2.1 and 3.1, points 2° and 4°: no architect condition 1 March to 4 September 2026; architect for stability works from 5 September 2026 | **OK** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | New. Every statement has its quote; the reports are marked as explanation; the limitations say that 5 September 2026 is Codex's date and not a quoted rule, that no transitional rule was found, that other architect rules were not checked beyond art. 4 of the 1939 Act (whose third paragraph lets a royal decree name works without an architect, not read), and name the annulment actions. No duplicate: lk-db306c74 and lk-fb7f3634 cover the whole articles and point here. |
| lk-cb2e1073-29db-4f17-a645-f226e914ad10.json | Brussels government decree of 6 June 2024: only low-risk plant protection products | **CORRECTED** | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | New. Arts. 2 to 5 and 8 are as quoted. Art. 8 gives "the first day of the thirteenth month" and "the seventy-third month" after publication, no calendar date; 1 August 2025 and August 2030 are a correct count from the Gazette of 17 July 2024 and are marked as counted. Corrected: (1) the basic-substances exception left out "onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie", now quoted; (2) the ministerial exemption can be extended, now quoted; (3) new limitation: art. 2, § 1 does not say how it relates to the ordinance's bans in public spaces, and is not read as lifting them; (4) new limitation: the preamble names a detailed opinion of the European Commission against the draft (C(2024) 1284). |

Findings beyond single files:

- **5 September 2026.** The decree of 10 July 2026 has no entry-into-force article for arts. 14 and 15; art. 19 only backdates arts. 1, 11, 12, 13 and 16, 2° to 1 January 2025 and ties articles of the decree of 12 December 2025 to its art. 4. The date comes from Codex Vlaanderen (document and article start dates) and the Justel footnote, Gazette of 26 August 2026. No source disagrees, so there is no conflict to record under D-047877e9; lk-db306c74, lk-fb7f3634 and lk-4018dec9 now say the date is not a quoted rule, and lk-72979cee gives it as the date Codex sets.
- **Annulment actions.** Named in all four Flemish propositions from Codex's commentary field (G/A 249.568/X-19.424 and G/A 249.573/X-19.423). Not an indexed passage, so no quote; outcome not researched.
- **Brussels low-risk decree.** In force by count since 1 August 2025; the proposition should not be read as allowing low-risk products where the ordinance bans pesticides (arts. 6 to 8). The Commission's detailed opinion in the preamble is a new point not in the researcher's report.
- **Register.** REG-21d350fa and REG-1f24a830 fit; REG-7fa5f48d (heritage) stays a second entry on lk-db306c74 and lk-fb7f3634.

#### Left proposed

None. Open points are stated in the limitations and are peripheral to each claim: the outcome of the annulment actions, works spanning 5 September 2026, how art. 35 § 17 reads after the 1993 decree's repeal, later amendments of the Brussels ordinance and its 15 unread implementing decrees, and which products are low-risk.

#### Rejected

None. Opus earlier recommended rejecting lk-2ddfadb2 (binds the commission only); it is reviewed again, as before, as procedure context.

#### Points for the owner (second follow-up)

The Fable review found that the preamble of the Brussels decree of 6 June 2024 names a detailed opinion of the European Commission against the draft (C(2024) 1284); whether the decree is contested was not researched. The annulment actions before the Council of State against arts. 14 and 15 of the decree of 10 July 2026 (G/A 249.568/X-19.424 and G/A 249.573/X-19.423) could remove the architect condition again. The date of 5 September 2026 rests on Codex Vlaanderen and Justel, as the decree states no entry into force for those articles. Not read: 15 of the 17 Brussels implementing decrees, and the report and Council of State advice 79.481/1 on the decree of 10 July 2026.
