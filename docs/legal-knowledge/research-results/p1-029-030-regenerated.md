# P1-029 and P1-030 after regeneration: research results — 2026-12-08

Removing the Gazette notices ([ADR 0055](../../adr/0055-personal-data-in-archived-legal-sources.md)) regenerated the research queue, so batches [P1-029](../research/legal-research-p1-029.md) and [P1-030](../research/legal-research-p1-030.md) now name other packages than the [earlier P1-029](p1-029.md) and [P1-030](p1-030.md) results. This page covers the 18 packages in those two current batches that were not yet researched: 8 in P1-029 and 10 in P1-030. The other two current P1-029 packages were researched earlier. Five agents worked in parallel, each on its own sources. Every proposition is PROPOSED with `review: null`: unreviewed research, not legal advice and not an executable rule. RVA leaflets and RSZ pages are guidance and labelled as such. `python3 scripts/legal-review.py check` passed for the combined set.

> All propositions on this page were re-read in [the second-reader check](p1-026-030-check.md).

Gap found: chapter XVI of the ministerial decree of 26 November 1991 is in no assigned package. Later checked ([completion pass](p1-026-030-completion.md#fourth-pass-source-batches-5-to-7-of-8-december-2026)): its arts. 83 to 86bis are repealed since 1 January 2025 and concern the employer's certificate of temporary unemployment, not the C3.2A control form.

The agents' reports follow, unchanged apart from heading levels.

## Report p1-029-limosa (batch P1-029, 4 packages)

### 1. Packages

| Package | Source | Assigned | Distinct assigned passages cited | Status |
|---|---|---:|---:|---|
| rq-5b91c3a8a720a1a4830a4cec8113a93d | programme-act-2006-limosa | 18 | 17 | Complete |
| rq-3684ecebc586eed53d3377ade8138dd2 | rsz-client-report-about | 12 | 9 | Complete |
| rq-f47363ec75fc2e3e5e40a7de416e9a11 | rsz-client-report-who | 2 | 1 | Complete |
| rq-fd2ff26f75ecfb66ea6bdee78828cb41 | rva-communications-royal-decree-2011 | 6 | 6 | Complete |

Skipped passages and reasons:
- programme-act-2006-limosa: `p-713b26b87d9a1c96616c3adb` (art. 170, annual child-allowance supplement in the coordinated family allowance laws; unrelated to Flie and since regionalised). Extra context cited from other packages' passages: `p-18ee5fdb1ae08ed61a43e514` (art. 137 definitions, P2-003) and `p-695ddfc6d721a155eae0ea4c` (end of art. 139 sentence).
- rsz-client-report-about: `p-1fa2e792594f28d1c9b98db0` (table of contents), `p-0a668afd5f3ea74437e1c245` (heading and link only, no substantive text), `p-d5350d3e7d849bbf1dfc3814` (site footer navigation). Extra context cited: `p-b36f226717bf9dac966336ef` (sanctions sentence; unassigned).
- rsz-client-report-who: `p-dc6cca75c35e5f706aadfd65` (site footer navigation). Extra context cited: `p-20cc3da9dc6f9642bc5e67f1` (unassigned).
- rva-communications-royal-decree-2011: `p-7207acb34779fd684049f3ff` (title metadata) is used only for in-force and consolidation dates.

### 2. Propositions created (21)

- [Programme Act (I) 2006 art. 139 (original text): employer of a posted employee makes an electronic Limosa prior declaration to RSZ before the employment starts](../propositions/lk-13331255-48a8-434a-a8c1-879138db2b42.json) — `p-13348c4dcb72b2d88eddd8dc`, `p-18ee5fdb1ae08ed61a43e514`, `p-cc5b7f2bbc1587a0ff64fce2`
- [Programme Act (I) 2006 art. 139 (original text): Limosa declaration fallback by fax or letter, receipt, cancellation period and new declaration when the posting is extended](../propositions/lk-ad11ec94-8c45-427a-b96a-bfea4de21a26.json) — `p-156fcbfeca561e666804f27b`, `p-695ddfc6d721a155eae0ea4c`
- [Programme Act (I) 2006 art. 139, second paragraph (original text): posted trainee or the trainee's institution declares to RSZ before the traineeship starts](../propositions/lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a.json) — `p-156fcbfeca561e666804f27b`, `p-cc5b7f2bbc1587a0ff64fce2`
- [Programme Act (I) 2006 art. 140 (original text): the King sets the data groups of the Limosa prior declaration for posted employees; RSZ defines their content](../propositions/lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea.json) — `p-e28b4e257da6bc17dd532954`
- [Programme Act (I) 2006 art. 141 (original text): the Belgian user or client reports posted employees and trainees who cannot show the Limosa receipt to RSZ before they start](../propositions/lk-3c848726-9eb3-4028-9c32-4d22393f8743.json) — `p-18ee5fdb1ae08ed61a43e514`, `p-dab26c10d933d847aef774f3`
- [Programme Act (I) 2006 arts. 144 and 147 (original text): employers who made the Limosa declaration are temporarily exempted from Belgian social documents except the individual account (RD No. 5 arts. 6quater and 6septies)](../propositions/lk-c4b16ab1-699a-455c-933d-455f0c233db2.json) — `p-2621d42df72c6626c78b57f5`, `p-55a09af070f1f9dd784464ee`
- [Programme Act (I) 2006 art. 146 (original text): posting employers send copies of home-country pay documents for two years on request, or else keep the Belgian individual account (RD No. 5 art. 6sexies)](../propositions/lk-95e303d4-7fe2-488e-a09b-9ff48893daf9.json) — `p-03a7a2584610bd58bc13535f`, `p-c894f4b171742de75ac24436`
- [Programme Act (I) 2006 art. 148 §§ 2 and 5 (original text): posting employers are temporarily exempted from the Belgian pay statement if home-country equivalents are available on request (Wage Protection Act art. 15bis)](../propositions/lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc.json) — `p-01134e434ba1c0a4b1cd21c6`, `p-ac1f3b6e8c744da017531ab7`
- [Programme Act (I) 2006 art. 148 §§ 3 and 4 (original text): posting employers send copies of equivalent pay documents for two years on request, or else draw up the Belgian pay statement](../propositions/lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567.json) — `p-5578117e63f2892c16cddb87`, `p-b36a4e70b01f37fc56ec5326`
- [Programme Act (I) 2006 art. 153 (original text): posted self-employed person or agent makes an electronic Limosa declaration to RSVZ before starting; fallback, receipt and extension](../propositions/lk-36a0ac7a-607f-483a-86cd-ed11444ef9a0.json) — `p-2159f3f146b0c28f2c04c647`, `p-6e92a368e631c72079d46d18`
- [Programme Act (I) 2006 art. 154 (original text): the King sets the data groups of the self-employed Limosa declaration; RSVZ defines their content (Dutch text cross-refers to art. 150, French to art. 153)](../propositions/lk-c1d6b229-c603-43d4-9e7a-64babc6a332c.json) — `p-f9b218d85d3bef356956d4aa`
- [Programme Act (I) 2006 art. 155 (original text): the user or client reports posted self-employed persons and trainees who cannot show the Limosa receipt to RSVZ before they start](../propositions/lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0.json) — `p-b29e4661e4f48b2036c5797f`
- [RSZ guidance (not law): the Belgian client asks for the Limosa-1 before activities start and reports a missing Limosa-1 immediately](../propositions/lk-de112538-ae54-4ca6-b5eb-a4967b4fc480.json) — `p-585543c02d3c242254ad06b0`, `p-b36f226717bf9dac966336ef`, `p-b8c3069e398f709c3c694cea`, `p-b9a39f2f928d81b2b8f180cb`, `p-cd63dc9dc4bae9bb5bf82092`, `p-eb7d8c1167a8125b44cc9850`, `p-f2118fa043de1507f68af22c`
- [RSZ guidance (not law): Limosa-1 receipt issued at once and printed; the client keeps its own report receipt to show inspectors](../propositions/lk-9d209dad-1ddd-4eb4-9aa2-0dd775f88bd8.json) — `p-3767af5c3abf2bdb193647fd`, `p-677b5347d45df1aa48182103`
- [RSZ guidance (not law): the Limosa-1 receipt carries a QR code usable to register construction workers in Checkinatwork](../propositions/lk-dddbc857-1eda-4a2d-b6af-035c8a85a150.json) — `p-5a8996b0c22714f4ce766b53`
- [RSZ guidance (not law): which employees fall under the Limosa declaration (habitually working abroad or recruited abroad; temporarily in Belgium for a non-Belgian employer)](../propositions/lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059.json) — `p-20cc3da9dc6f9642bc5e67f1`, `p-c9103f23f00efb2d14bf2e61`
- [Royal decree 14 November 2011 art. 1bis: RVA communication of temporary unemployment due to bad weather on the first day of actual suspension each month, with site address and weather and work details](../propositions/lk-56619d5f-c887-43d4-827d-4817ea504a58.json) — `p-4dca780e033145e94c78620e`
- [Royal decree 14 November 2011 art. 1ter: RVA communication of economic temporary unemployment on the first day of actual suspension each month (or up to five working days earlier), with a cancellation window](../propositions/lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35.json) — `p-8b3d3ff67afd7f8765687dd0`
- [Royal decree 14 November 2011 art. 1: RVA communication of temporary unemployment for technical disruption on the first day of actual suspension each month after the seven-day period](../propositions/lk-5773e314-e4ff-483e-a247-4d7e4060ecfb.json) — `p-f76744394b2b52d6650bacea`
- [Royal decree 14 November 2011 art. 2: electronic RVA communication via the RVA form; workers informed via eBox; employer receives a receipt with a unique communication number](../propositions/lk-5faf40a4-f323-467b-9632-b78afd09f78b.json) — `p-3f6f20f1d4d1cabc6038cdb5`, `p-7207acb34779fd684049f3ff`
- [Royal decree 14 November 2011 art. 3: RVA communication by registered letter (or fax) instead of electronically in three cases](../propositions/lk-c7485b53-e114-4f85-a32a-6d1af727f898.json) — `p-4898a6b9595ce88a1bdb7642`

### 3. Duplicates, blockers, findings

Duplicates: none. No existing proposition cited any of the four source IDs. Related propositions on other sources were checked and are distinct: `lk-5549988b` (Limosa data, RSZ portal), `lk-3198b52c` and `lk-d4842be8` (registration means incl. L1), the bad-weather propositions from `bad-weather-wages-royal-decree-1981`, and the PC 124 economic-unemployment propositions.

Blockers: none. Limitations:
- programme-act-2006-limosa is the 28 December 2006 Gazette original, and the registry marks it SUPERSEDED. Every Limosa proposition says the consolidated text must be checked. For example, the register says art. 155 is now limited to risk sectors, and arts. 157/150 sanctions are superseded by the Social Penal Code. Those sanction articles were not assigned and were not authored.
- The RVA decree text is consolidated only up to 20 July 2016.
- Some RVA sentences contain U+FFFD replacement characters (`§`, `é`). They are summarised rather than quoted.

Findings for Flie:
- Arts. 141/155 put the Limosa check on the Belgian client (direct or via subcontracting) before work starts. The RSZ guidance adds: report immediately, a third party may report, keep your own receipt for inspectors. This fits the ready-to-start check (ADR 0032) as an off-by-default office check. It is not a block.
- The Dutch text of art. 154 says "artikel 150" where the French says "article 153". This looks like a Gazette error and is recorded in the proposition.
- RSZ guidance: the L1 QR code can be used to register in Checkinatwork (since 2014/2015). Check it is still accepted under the 2026 IN/OUT regime. Do not parse the QR code without the official specification.
- RD 2011 art. 1bis: the RVA bad-weather communication needs the site address and the nature of the weather and of the work. It is due on the first day of actual suspension each month, the next working day, or the working day before if certain. Art. 1ter allows economic unemployment notices from 5 working days earlier, with a cancellation window. Art. 2 issues a receipt with a unique communication number. Flie could prefill drafts and store the employer's RVA number as evidence, but it must never claim the filing succeeded itself.

Validation: `python3 scripts/legal-review.py check > /dev/null` exited 0 after writing. Prettier was run on all 21 files.

## p1-029-e21 report

Source: `rva-infoblad-e21-construction-economic` (RVA employer leaflet E21, economic temporary unemployment in construction, update 18 March 2025; authority INSTRUCTION — guidance, not law). Assignment page: docs/legal-knowledge/research/legal-research-p1-029.md. Regulatory ID used: REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd (linked to this source on the generated source page).

### 1. Packages

| Package | Source | Assigned | Distinct cited | Status | Skipped |
|---|---|---|---|---|---|
| rq-28ebfc02d4672794108edffc427edf58 | rva-infoblad-e21-construction-economic | 20 | 20 | Complete | none; portal-access/contact-centre text in p-3808b176 only used for the access requirement |
| rq-bb980b7ccef2bcbcbe02a3a67b3e6c89 | rva-infoblad-e21-construction-economic | 20 | 20 | Complete | none; part-time sending examples (p-6192ceeb) and date examples not made separate claims |
| rq-51c39fb3abb71ff07280799bb127f7b1 | rva-infoblad-e21-construction-economic | 13 | 13 | Complete | none |

All 53 assigned passages are cited by at least one proposition. 33 propositions created, all `review: null`, all labelled as RVA guidance (INSTRUCTION) in claim text and limitations. `python3 scripts/legal-review.py check` exits 0.

### 2. Propositions created

- [RVA E21 guidance: economic-unemployment regimes and maximum durations in construction](../propositions/lk-d5bf8b16-64fd-4d91-8f72-00ac314d44d4.json) — `p-542663dd427f5ca786dac4aa`, `p-721501c151b1ae1bc1e0eba2`
- [RVA E21 guidance: normal wage due when the maximum duration or the announced end date is exceeded](../propositions/lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3.json) — `p-542663dd427f5ca786dac4aa`
- [RVA E21 guidance: mandatory full work week before a new economic-unemployment regime](../propositions/lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191.json) — `p-542663dd427f5ca786dac4aa`, `p-dca1d6ef6a9302e068dd84c8`
- [RVA E21 guidance: days assimilated or not assimilated to resumption of work during the mandatory work week](../propositions/lk-70f10500-b052-48d8-abb9-aaa47da89cef.json) — `p-ed2e092912f2bf98eebfe2cc`
- [RVA E21 guidance: advance notice of planned economic unemployment to construction workers](../propositions/lk-cc65784d-7b19-48dd-9930-6096e4fa28c7.json) — `p-cc9f4cdbf33852efefc37292`, `p-e6b2de4d256618583b2681ed`
- [RVA E21 guidance: form and content of the notice of economic unemployment to workers](../propositions/lk-46324cef-6b91-4dcf-a04c-cf2e72078f71.json) — `p-b32c028bee5ade25dd75966d`, `p-f14f9e3c41b72a728682eb51`
- [RVA E21 guidance: prior electronic communication of planned economic unemployment to the RVA](../propositions/lk-d27b431e-b206-4143-ad17-4e28168e7b5e.json) — `p-3808b176086cf2afdbe78d35`, `p-59b2106f0249ce776fcfeae9`, `p-7619c959bde67eeaddd0ebd8`, `p-e6b2de4d256618583b2681ed`, `p-f43b4a38bb3c91f0bcc9c435`, `p-fd185859e15ff5fd58f35303`
- [RVA E21 guidance: exceptions to electronic prior communication (registered post or fax)](../propositions/lk-cfa2967a-2bad-44e0-9f25-93198a7047d2.json) — `p-bf0ce8c0a6c523babea1b035`
- [RVA E21 guidance: same-day communication of economic reasons to the works council or union delegation](../propositions/lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e.json) — `p-b222de464705a7402f77a390`, `p-e6b2de4d256618583b2681ed`
- [RVA E21 guidance: mandatory electronic control card eC3.2 from 1 January 2025](../propositions/lk-d5c114f0-b082-438b-b34c-d15747e36503.json) — `p-69425b5636551174b110db5d`
- [RVA E21 guidance: legacy paper control cards C3.2A-bouw issued by the construction employer](../propositions/lk-e632ade7-0feb-42ef-800d-b927f381e9c9.json) — `p-ac6a5c83c6e711fb917beb0c`, `p-dbe8f50729c751c6e899bbb3`, `p-e6b2de4d256618583b2681ed`, `p-fd831696a1c73c66baea3c4e`
- [RVA E21 guidance: worker duties and corrections on a paper control card C3.2A-bouw](../propositions/lk-3691f42e-f556-40b2-a0a9-1c94070b1e29.json) — `p-317e39eb9ea6fd7012be9267`, `p-f19f75b0b9a7b0f32915d0ce`
- [RVA E21 guidance: monthly communication of the first effective unemployment day per worker](../propositions/lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90.json) — `p-6192ceebe48e6b2049b26f85`, `p-879fd3386b558db11de6aacb`
- [RVA E21 guidance: substitute public holidays and collective bridge days in the first-effective-day deadline](../propositions/lk-bfbd0225-bb93-442b-95d5-973ccccebf13.json) — `p-adc99e681fb677fe9434cb8e`
- [RVA E21 guidance: premature first-effective-day communication treated as no communication](../propositions/lk-b87ee22f-7f5d-447c-acac-074a01f82725.json) — `p-e5a6beed7ad5c0ef5fe03b73`
- [RVA E21 guidance: cancelling an erroneous first-effective-day communication](../propositions/lk-94307ac6-7940-423b-8bad-ac8f807a4cf3.json) — `p-f7805b5c1e393608015f088e`
- [RVA E21 guidance: first effective unemployment day coinciding with another suspension](../propositions/lk-fcc6401b-f685-4b3b-88b0-a048ae4ec061.json) — `p-30a68822a125482d957c63d2`
- [RVA E21 guidance: addressee, channel and entity matching of the first-effective-day communication](../propositions/lk-f3387721-ca1e-49bd-8b0f-1f50b19c408a.json) — `p-afcd76718bb8a85014002b65`, `p-cf681c608af3d252897385fe`
- [RVA E21 guidance: required content of the first-effective-day communication, including the worksite address](../propositions/lk-e601ee75-24df-42a2-840a-de58cd3b8162.json) — `p-7b42100cef2453c86a912c3d`, `p-a0da92a8ff4344910937764e`
- [RVA E21 guidance: electronic declaration ASR scenario 2 at the start of temporary unemployment](../propositions/lk-0039a617-357b-4042-8062-0cc9b51403fe.json) — `p-64c719cdb0e952b9cd0d51e9`, `p-879fd3386b558db11de6aacb`, `p-a42a60bcfe9dbc152f0f14db`, `p-e1d35ac24e49240a85eda1f7`
- [RVA E21 guidance: monthly electronic declaration ASR scenario 5 and other formalities during the unemployment period](../propositions/lk-7e93aa8b-de37-4004-b965-2ad849022154.json) — `p-22baf4f3e276a11adec8eb5f`, `p-8eb4836635779f3cbf047c73`, `p-c9607fbe840456fc2f8e159e`, `p-ed711ae820276c04beac6130`
- [RVA E21 guidance: days that may not be declared as economic unemployment days](../propositions/lk-11ed7d68-ff3b-4b48-9219-54200676283f.json) — `p-629c0ca711e62f962f1efa17`
- [RVA E21 guidance: workers hired during a running economic-unemployment regime](../propositions/lk-96bf31d2-148c-4192-9eff-ae43cac2b492.json) — `p-63c7ca546754f59b2ac35c1c`, `p-c9607fbe840456fc2f8e159e`
- [RVA E21 guidance: new notice when increasing unemployment days or moving to full suspension](../propositions/lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e.json) — `p-2a01b3700fdaa97870e42bb3`
- [RVA E21 guidance: recalling workers and ending a running regime early](../propositions/lk-9047bf29-c6ba-420c-8609-79c2e8075e31.json) — `p-37d9747fe69ddd0976ce9f89`, `p-c9607fbe840456fc2f8e159e`
- [RVA E21 guidance: formalities at the end of an economic-unemployment period](../propositions/lk-490a6f73-3365-4d57-982e-7c2f09d66f73.json) — `p-1975136a24302829b5c280c6`, `p-c951b3ea754e0deebe715131`, `p-fe98225187c2166cd187ef44`
- [RVA E21 guidance: wage sanction for a late prior communication and its regularisation](../propositions/lk-ecca8dbe-f091-47f9-ab08-c772da9457b6.json) — `p-e2beb41e3c7d6a06c1d4bfdd`, `p-f3e367fa1e8324ea1b56dd6c`
- [RVA E21 guidance: wage sanction for a late monthly first-effective-day communication](../propositions/lk-a01e8745-ac82-4101-b703-db2c69ea38d9.json) — `p-6f52595bd97801c2af40b214`
- [RVA E21 guidance: wage sanction for a missing or premature monthly first-effective-day communication](../propositions/lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0.json) — `p-01cf067b73faa0c2a08d2e3b`
- [RVA E21 guidance: wage sanction when neither the prior nor the first-effective-day communication was made](../propositions/lk-10bfa891-38fc-45d1-8197-ad9b8544843e.json) — `p-ee2db0e5cc7af81b70ab3567`
- [RVA E21 guidance: no admissibility (waiting period) conditions for economic temporary unemployment from 1 July 2022](../propositions/lk-7807b663-3b08-4768-997a-bc91aacc326b.json) — `p-f54da206ca9853b954ccb77b`
- [RVA E21 guidance: consequences of temporary unemployment without a valid economic suspension](../propositions/lk-31cb6313-9bcf-4014-a376-e54a1fa8383d.json) — `p-8e365ffeb9fcee294e3099d9`
- [RVA E21 guidance: employer supplements on top of economic temporary unemployment benefits in construction](../propositions/lk-86a57bd3-b162-4802-890d-6788f9fc1cbd.json) — `p-a72719a96ed494a959daa741`

### 3. Duplicates, blockers, findings

- Duplicates: no existing proposition cited this source. Overlapping legal claims from `pc124-economic-unemployment-royal-decree-2010` (lk-63abf4b5…, lk-8635ea07…, lk-742b6ea0…, lk-a6280b58…: regime durations, 4-week maximum, notice periods, posting) were not rewritten; the E21 propositions record the RVA's guidance reading and cross-reference them in limitations.
- Blockers: none. Underlying law (royal decree 25 Nov 1991, ECA art. 51/51bis, KB 3 May 1999, Act 5 Nov 2023) not re-read; amounts (EUR 3,500.99 cap, EUR 5.20, EUR 4,155) not checked for current values.
- Source inconsistency: the leaflet says the eC3.2 electronic card is mandatory from 1 Jan 2025 and paper cards may no longer be handed out, yet still describes paper C3.2A-bouw procedures "voor zover nog van toepassing"; the ASR scenario 2 examples include an impossible date ("31 september"). Recorded in limitations.
- Flie finding: the monthly first-effective-day communication must state the full address of the worksite where the worker would normally have worked that day (rules for last site / planned site B / no house number / multiple workplaces) — Flie site and assignment data could support the employer's preparation, without claiming any filing.
- Flie finding: economic unemployment is only possible for full working days; holidays, normal non-working days and full earned catch-up rest days are excluded (art. 51bis) — relevant to how time records and absences are shown alongside unemployment days.
- Flie finding: strict timing windows (prior communication within 4 working days / 7 calendar days; first-effective-day communication between 5 working days before and the next working day; cancellation by next working day) with wage sanctions — candidates for frontend reminders only, never automated filing claims.

## p1-029-badweather — legal research report

### 1. Packages

| Package | Source | Assigned | Distinct assigned passages cited | Status | Skipped |
|---|---|---|---|---|---|
| rq-cc3a040b10caedec5e928e9334fbaa12 (p1-029) | rva-infoblad-e29-construction-bad-weather | 20 | 19 | Complete | p-5cf60ef4f2ddbcda23b67295 is a bare heading ("Welke formaliteiten moeten de werknemers vervullen?") with no content; its content is in p-8a3d3f65 / p-498ce041, which are cited. |
| rq-a88bf040c8662a4917fc64e5dd528962 (p1-030) | rva-infoblad-e29-construction-bad-weather | 3 | 2 | Complete | p-13bf89e0d0ddb8795ff4267a (invalid suspension: normal wage, repay gross, deduct net since 1.7.2022) duplicates lk-1d9942e7 (programme act 2022, legislation). |
| rq-1fb1f46ae06db97f81e98a2432d889cd (p1-030) | rva-infoblad-t79-construction | 2 | 2 | Complete | none |
| rq-810a00a1957f803b6ae7ef61f63ec332 (p1-030) | bad-weather-wages-amendment-royal-decree-1999-05-03 | 3 | 3 | Complete | Substance of inserted art. 1bis / replaced art. 2 already covered from the consolidated 1981 decree; only the amending act is recorded. |

Context passages cited outside the assignment (same sources): E29 p-47f8b176d38b7634e7e44e4f, p-27ed32f6dd14c9cd6dd0c06f, p-14a9959fb7eb3282c9fff514; 1999 decree p-05db68829c315809ede72de0 (entry into force).

### 2. Propositions created (20)

- [RVA guidance (E29): what counts as bad weather for temporary unemployment in construction](../propositions/lk-3e3adc46-6620-4f99-834e-9c46680aa274.json) — `p-b4db2647c73d9e8a612fd5f7`
- [RVA guidance (E29): programmed winter training in construction paid as bad-weather temporary unemployment](../propositions/lk-5ffdc8d9-7af6-4c84-8ce8-3cdef3925155.json) — `p-4f5931b4d355a7a1ea494416`
- [RVA guidance (E29): employer formalities for bad-weather temporary unemployment, who performs them and how](../propositions/lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3.json) — `p-ef02f57890546e6dcefb4705`, `p-7b8aa990b25ee391b40ffc84`, `p-497d9c520481d2ddae055b14`
- [RVA guidance (E29): when to send the monthly first-effective-day communication for bad weather](../propositions/lk-1a94a080-13f3-45a2-936a-665733eec6a4.json) — `p-41f0efbc4df12e0456c37f51`, `p-455845fada78637380d28b52`
- [RVA guidance (E29): bad-weather communication is valid for one calendar month and may be sent on a guaranteed-wage day](../propositions/lk-239ef910-a276-42d1-b3d0-3e7ecca437af.json) — `p-74474ce5c59477fc2d4308b6`
- [RVA guidance (E29): content of the bad-weather communication, including the full site address](../propositions/lk-9c77745d-2dba-4e20-9ed3-cbca95b3707e.json) — `p-cbfe27826863c9761db862fc`
- [RVA guidance (E29): missing or premature bad-weather communication means no benefits and employer wage liability](../propositions/lk-0412bd98-513a-485d-9df8-28d51d93fe78.json) — `p-e13e692c4d79eb116b20ac5b`, `p-e076038a353ee8d1ba96128b`
- [RVA guidance (E29): late bad-weather communication accepted only from the working day before sending; wage due for the gap](../propositions/lk-676e6a33-8214-49d1-9862-c32ffbc7903c.json) — `p-5b650332081dddd908632581`
- [RVA guidance (E29): cancel a wrongly sent bad-weather communication and send a new one if unemployment later occurs](../propositions/lk-20aa9b7a-ac34-4470-838c-8d9d1ab4e433.json) — `p-2ffb5255801e443eb5c5b9d8`
- [RVA guidance (E29): electronic control card eC3.2 mandatory since 1 January 2025; employer may no longer issue paper C3.2A](../propositions/lk-58ca35b1-d8ef-4aee-bdc6-06310b9170c4.json) — `p-abafb40a2209717c34271210`, `p-498ce041f338fe5296ad8de3`
- [RVA guidance (T79, E29): construction worker who finds on arrival that bad weather prevents starting has no wage and may still be put on temporary unemployment](../propositions/lk-b1b3e561-23f9-4802-9a22-b682c5c1f75c.json) — `p-05c6a2eb389e35a2ba2bd8c2`, `p-47f8b176d38b7634e7e44e4f`
- [RVA guidance (E29, T79): when the employer must file ASR scenario 2 for temporary unemployment](../propositions/lk-c099f570-7b7a-4458-909f-cc1fa10df07f.json) — `p-686cc12352552097fbeaa788`, `p-909749bd9f46a0653b92d858`, `p-7d35827c6b2e802af8e9836b`
- [RVA guidance (E29, T79): benefit application for temporary unemployment must reach the RVA by the end of the second following month](../propositions/lk-ed72e3c0-17ba-4287-8ffe-4640003633c3.json) — `p-8a3d3f651e9cf1d40bd62d8a`, `p-7d35827c6b2e802af8e9836b`
- [RVA guidance (E29, T79): monthly ASR scenario 5 with hours of bad-weather temporary unemployment (code 5.2)](../propositions/lk-995285c7-8619-456b-9b7d-3b1b3dd1ce1a.json) — `p-ef02f57890546e6dcefb4705`, `p-27ed32f6dd14c9cd6dd0c06f`, `p-14a9959fb7eb3282c9fff514`, `p-05c6a2eb389e35a2ba2bd8c2`
- [RVA guidance (E29): days that may not be declared as bad-weather temporary unemployment](../propositions/lk-5ba01963-a073-4e72-95b6-3ee57e77aa05.json) — `p-5aafbe7c4992e3984758d13d`
- [RVA guidance (E29): fully acquired compensatory rest days must be used before bad-weather temporary unemployment](../propositions/lk-72bdc899-757e-42dc-acfe-8dafe5f8f375.json) — `p-5aafbe7c4992e3984758d13d`
- [RVA guidance (E29): bad-weather temporary unemployment only for a full working day, never for the remaining hours](../propositions/lk-7313b2b6-bc97-4d1d-816c-ce3854b4a824.json) — `p-5aafbe7c4992e3984758d13d`
- [RVA guidance (E29): from 1 March 2026 temporarily unemployed workers register as jobseekers after 3 months](../propositions/lk-5c095a4f-c905-4744-905b-68863fbc7e0e.json) — `p-c9bb41f7d2dc08ffc6be9322`
- [RVA guidance (E29): temporarily unemployed workers are exempt from the waiting period](../propositions/lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3.json) — `p-3885de1362b61c73ddb90346`
- [Royal decree of 3 May 1999: inserts art. 1bis and replaces art. 2 of the 1981 bad-weather wages decree, in force 1 October 1999](../propositions/lk-7704250b-e891-4def-9758-2084f3bc4451.json) — `p-c311fd37fd73cb78ea3e716c`, `p-4c158fdaa97893cdcd6f69cd`, `p-9813e0d6734cd4736a396413`, `p-05db68829c315809ede72de0`

All RVA-leaflet propositions are labelled INSTRUCTION (guidance, not law) in title and limitations and carry REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd (linked to both leaflets on their source pages). The 1999 amendment has `regulatoryIds: []` (no REG linked to that source). `review: null` everywhere. `python3 scripts/legal-review.py check` exits 0.

### 3. Duplicates, blockers, findings

Duplicates (not rewritten):
- lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37.json (programme act 2022) covers E29 p-13bf89e0d0ddb8795ff4267a (invalid suspension: normal wage, RVA recovers gross, employer may deduct net).
- lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75.json and lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d.json (consolidated 1981 decree arts. 1bis and 2) cover the substance of 1999 decree p-c311fd37fd73cb78ea3e716c and p-4c158fdaa97893cdcd6f69cd; the new proposition records only the amending act, date and legal basis.

Blockers: none. Not read: leaflets E14, E53, T66, T71; art. 50/51bis of the Employment Contracts Act; the unemployment royal decree of 1991 provisions behind the deadlines and sanctions; the legal instrument for jobseeker registration from 1.3.2026.

Findings for Flie:
- The first-effective-day communication needs the **full address of the site** where workers would have worked, the weather and the work, and why it was impossible. Flie's worksite records could prepare this, but Flie must not file it or claim it was accepted.
- A bad-weather day can go three ways (E29/T79): the worker started, then stopped (guaranteed wage, no temporary unemployment that day, never partial-day unemployment); the worker arrived and could not start (no wage, may still go on temporary unemployment, eC3.2 left blank); or the worker was told not to come. Flie's check-in/arrival facts matter here, but the employer decides. This is guidance, not law.
- Deadline calendar (day before, same day or next working day; Saturday tolerance; substitute holidays and bridge days; one-month validity, renewal by the 2nd working day) and the sanctions for early, late or missing communications (7 days at normal wage, then capped wage) could feed an advisory office reminder, never a block.
- The eC3.2 control card has been electronic only since 1.1.2025 and is the worker's own official declaration. Flie's internal time records must stay separate from it.

## p1-030-unemployment — research report

Source: `unemployment-ministerial-decree-1991` (MB 26 November 1991, Justel consolidated, SHA `d5bc01cc…b558122`, no versionId). No propositions existed for this source before this run. All quotes were verified against the re-extracted passage text; `python3 scripts/legal-review.py check` exits 0.

### 1. Packages

| Package | Source | Assigned | Distinct cited | Status |
| --- | --- | --- | --- | --- |
| rq-6cf576d3aad4600c4d534fe777702395 | unemployment-ministerial-decree-1991 | 20 | 2 | Complete |
| rq-02a1e5d4981943d60c9f8a392b943995 | unemployment-ministerial-decree-1991 | 20 | 5 | Complete |
| rq-6aa1c3c8ace4ff418624ef6c5c73d43c | unemployment-ministerial-decree-1991 | 19 | 7 | Complete |

- rq-6cf576d3…: cited Art. 15 (p-e67564a7c888ac29fee27628) and Art. 20 (p-e7d5921f790e96a2876395f2). Skipped: title metadata, table-of-contents headings, payment-institution notification contents (Art. 4, 4bis), reference monthly wage (Art. 5), teachers' deferred pay (Art. 9, 20/1), woodcutters/home workers (Art. 11, 12), volunteering (Art. 18), training benefits (Art. 19), suitable-employment criteria for job seekers (Art. 23, 25, 26, 28, 29, 32) — beneficiary-side, no employer/Flie relevance.
- rq-02a1e5d4…: cited Art. 34, 35, 39, 41, 66. Skipped: Art. 32bis–33 (suitability, LEA, medical dispute), 36–38 (job-seeker registration proof for fully unemployed), 54–55 (PWA/LEA cheques; Art. 55 attendance-register mention is agriculture/horticulture only), 57 (repealed), 59–63 (cohabitation/dependants), 65 (full-unemployment wage base) — beneficiary-side.
- rq-6aa1c3c8…: cited Art. 67, 70 (both passages), 87, 92, 93, 95. Skipped: Art. 69 (index-linked wage-band table), 75ter/75quater (income guarantee allowance for part-timers; 75quater c converts temporary-unemployment hours x6/S — niche), 77–82 (change of payment institution), 89bis (sea fishermen), 90–91 (dossier contents), 96 (change events) — payment-institution procedure.

Total: 59 passages reviewed, 14 distinct passages cited.

### 2. Propositions created (14)

- [Temporarily unemployed worker must register as job seeker after the first three months](../propositions/lk-8659edb3-2f01-4f72-ad55-65078dd96266.json) — `p-88da1d317f85b3d1a10bb0d3`
- [Temporarily unemployed worker who must register must cooperate with the regional employment service pathway](../propositions/lk-c11ee2b7-9c98-4fec-93d2-335594655ebc.json) — `p-cc3750937ef31ef23af1cefa`
- [C4 unemployment certificate handed by the employer at contract end serves as a benefit application form](../propositions/lk-c6131cee-2f87-427a-a4c2-ec3e2164d4d3.json) — `p-deff2d08edc2fe25eacb98e1`
- [Temporary unemployment benefit application uses C3.2-Werknemer completed with the employer's C3.2-Werkgever](../propositions/lk-6da8e97e-1165-4022-873b-e67a73a71ffc.json) — `p-deff2d08edc2fe25eacb98e1`
- [Temporary unemployment benefit dossier must reach the unemployment office within two months after the month concerned](../propositions/lk-5c3def68-cf3f-479f-bf39-992551d347bd.json) — `p-4433ffbb6664d45953b28a42`
- [Incomplete unemployment dossier returned with form C51 must be completed and re-filed within one month](../propositions/lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34.json) — `p-5ef66dabc9e8818e18945b72`
- [Late or incomplete unemployment dossier shifts the start of benefits to the date the complete dossier arrives](../propositions/lk-830a6449-8678-4c52-84fc-25b64953de63.json) — `p-0ac04d47e12198612b14d4dc`
- [Benefit base for temporary unemployment is the average daily wage for the current work cycle](../propositions/lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc.json) — `p-bd2499c88bd94b78f54ae8fa`
- [Average daily wage: monthly wage / 26, hourly wage x Q/6, variable pay excludes overtime](../propositions/lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4.json) — `p-873a4c4b5be6bfdd6850d57d`
- [Frost days paid by the construction Fund for Subsistence Security count as professional past for benefit duration](../propositions/lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa.json) — `p-3dab4a68efc9e4d5fc654a94`, `p-dae12658753ef3822b16ec9b`
- [Frontier worker living abroad who is temporarily unemployed in Belgium may receive benefits despite foreign residence](../propositions/lk-fe69c734-cfe8-414c-8b1e-836d986c038c.json) — `p-dd5bfa3ae394f4a5c55fe2fc`
- [Unemployed worker must complete, sign and submit the control card to the payment institution at month end](../propositions/lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0.json) — `p-b98241ff51f7bb12884055a5`
- [Unemployed worker must use holiday-pay-covered days by December of the year after the holiday service year](../propositions/lk-6485847e-2c4a-4e1b-86b5-03a3daf97234.json) — `p-e7d5921f790e96a2876395f2`
- [Working days with insufficient wage count once the employer has actually paid the supplementary wage and withheld contributions](../propositions/lk-acd68984-3bc6-4533-b9d5-6138bfefc8df.json) — `p-e67564a7c888ac29fee27628`

### 3. Duplicates, blockers, findings

- Duplicates: none (no proposition cited this source; topic grep for C3.2 found only `pc124-agency-work-binding-2015-10-26` on C3.2A for agency workers — different claim).
- Blockers: none. Limitations: Q/S factors, royal decree of 25 November 1991 articles 71, 114, 133, 137, 138bis not resolved; several `§`, `°`, `é` characters are unrendered (U+FFFD) in the archive, so "één maand" (Art. 92 §5, Art. 93 §2) is read from context.
- Gap: chapter XVI (implementing art. 137 RD, use of the "bewijs van tijdelijke werkloosheid" / C3.2A control form, Art. 83–86) is not in these packages; worth checking another package covers it — it is the most Flie-relevant part for bad-weather temporary unemployment.
- Flie: Art. 34 (as amended by the Law of 18 July 2025, in force 1 March 2026) — temporarily unemployed workers must register with VDAB/Forem/Actiris after three months, interrupted by two consecutive weeks of full work; a possible informational signal from internal temporary-unemployment records, never an official determination.
- Flie: Art. 92/95 — the temporary-unemployment dossier deadline is two months from the first day of the following month (payment-institution filing); late filing shifts benefit start. Employer DRS/ASR deadlines are not in this source.
- Flie (PC 124): Art. 70 §2 7° — frost days compensated by the construction Fund for Subsistence Security count as professional past; Flie's weather-stoppage logs are not official proof.

## Report p1-030-holidays

Assignment page: docs/legal-knowledge/research/legal-research-p1-030.md. All propositions are PROPOSED (`review: null`). `python3 scripts/legal-review.py check` exits 0 after my files were added; files formatted with prettier.

### 1. Packages

| Package | Source | Assigned | Distinct cited | Status |
|---|---|---|---|---|
| rq-8ccbf4a7c67404f2de5c3699372ab869 | annual-holidays-laws-1971 | 17 | 12 | Complete |
| rq-5b49627b739ea552c4884cb674f908ac | annual-holidays-royal-decree-1967 | 20 | 17 | Complete |
| rq-17954a616549f6ee0bad1a7ae2ce762c | annual-holidays-royal-decree-1967 | 13 | 12 | Complete |
| rq-1b1a0963d83a795cedf2d2bfc4c8e018 | cao-deposit-notice-2022-08-05 | 14 | 2 | Complete |

Skipped passages and why:

- **rq-8ccbf4a7…**: `p-71d1ba5f28630db8cc28db96` (title and Justel metadata: publication 30 Sep 1971, in force 10 Oct 1971, text updated to 26 Feb 2026; used in limitations only); `p-d7df3f28a0cdc035c44f36d3` art. 37 (RJV tax status, municipalities' duty to inform funds; institutional); `p-ce2aea4576a797bda9ab2dae` art. 38 (King's measures for financial equilibrium; institutional); `p-a833718de0977421aa054941` art. 42 (RJV's own records and statistics); `p-f56433d9a1af3f96bcc096b7` art. 63 (government consults the National Labour Council or joint committee before regulating, two-month advice deadline; procedural, no employer or worker effect). Art. 9bis (`p-6d0d6f6dd9798d7c19cdc3a6`) is cited together with royal decree art. 24.
- **rq-5b49627b…**: `p-9759009819ed6f980576a331` (title and metadata; text updated to 18 Oct 2023); `p-507557d924a1857f0563c6a8` art. 1 (scope, exceptions for seafarers and artists; not relevant to construction); `p-0da397854cb62fbaab4e2f97` art. 37quater (funds use the National Register main residence for mailings and payments, plus chapter headings; fund-internal).
- **rq-17954a61…**: `p-fd82d5e3244f2363c3a17520` art. 56 (repealed).
- **rq-1b1a0963…**: 12 passages list deposited agreements of sectors outside construction and field service (bodywork, upholstery and woodworking, banks, food trade, sheltered workshops, airport ground handling, retail and casino staff, the Antwerp and Ghent ports, buses, inland shipping, entertainment, hairdressing, supplementary staff, Flemish care sector, clothing, textile care, agriculture, horticulture). No propositions. The PC 124 agreements this notice is known for (registrations 174204 and 174205, blocks 435 and 440) fall in passages **not** assigned to this package.

### 2. Propositions created (43)

#### annual-holidays-laws-1971 (12)
- [Annual holidays laws art. 2: holiday right proportional to service, acquired despite contrary agreement, and cannot be waived](../propositions/lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43.json) — `p-0d221035e1c5fdc54647b372`
- [Annual holidays laws art. 3: holiday length per holiday service year, at least 24 days for twelve months of work including assimilated days](../propositions/lk-7935ebef-444b-4410-8d6b-f4875e9213c6.json) — `p-cb49f6570902d07fba1f17bf`
- [Annual holidays laws art. 9, para. 1: holiday pay amount fixed by the King as a percentage of the service-year wages used as the contribution base](../propositions/lk-3c4cda48-264d-4540-9200-07570b9f7052.json) — `p-567b0b5bb6ff7c0d176ee65a`
- [Annual holidays laws arts. 10 and 11: assimilated inactivity days and their fictitious wage are set by royal decree, with possible sector derogations](../propositions/lk-d22a2c7f-a9e3-487a-9ff1-f7df2a03194c.json) — `p-4600dedc07860508b9071ada`, `p-7931a8303aa0c13ee5d5d658`
- [Annual holidays laws art. 17bis: supplementary holiday of one week per three months of activity on starting or resuming work, financed by a later deduction](../propositions/lk-cf94bf78-dc99-4186-9dc2-42884293a717.json) — `p-fbf832bc071a218a617506dc`
- [Annual holidays laws art. 18, para. 1: holiday pay (except for white-collar workers) is financed by employer social security contributions into a fund managed by the RJV and special holiday funds](../propositions/lk-17304a14-eb60-4553-a00a-3ab63deb3822.json) — `p-3d97215a073559b56563ca16`
- [Annual holidays laws art. 18, para. 3: ONEM pays 10% of unemployment benefits for contracts suspended under arts. 49 to 51 of the Employment Contracts Act to finance blue-collar holiday pay for assimilated days](../propositions/lk-75efdd4b-0fdb-4355-930b-32f15deacb75.json) — `p-3d97215a073559b56563ca16`
- [Annual holidays laws art. 21: for white-collar workers, holiday pay for assimilated inactivity days is borne by the employer at the time of the event](../propositions/lk-4c7fac24-d0f4-4401-a80c-9b328b423ee5.json) — `p-d156190044495989f6b7546f`
- [Annual holidays laws art. 46bis, para. 1: a manual worker's claim for payment of holiday pay is time-barred after three years from the end of the holiday service year](../propositions/lk-940eabd5-7ee8-43fb-96c4-59edc7d3d2f2.json) — `p-e5ba60d7d03478dd87bfd251`
- [Annual holidays laws art. 46bis, paras. 2-4: recovery of unduly paid manual-worker holiday pay within three years (two for a fund error, five for fraud) and a three-month appeal deadline](../propositions/lk-fa6818dd-73f2-4d08-8cb8-d459224bd6b1.json) — `p-e5ba60d7d03478dd87bfd251`
- [Annual holidays laws art. 47: employers must comply with the decrees implementing the Act of 26 January 1951 on simplification of social documents](../propositions/lk-7bb932a2-b8ab-471e-b5d6-6d2e211e48c7.json) — `p-60b5d22395a1f2ee4b7c62a7`
- [Annual holidays laws art. 65, para. 2: part of the 10.27% holiday contribution may be disapplied for employers paying into the construction workers' subsistence fund, which then transfers the amounts to the holiday-pay institution](../propositions/lk-94810186-055a-4d8a-a7c7-746f658d6a32.json) — `p-236b7dc551bd03967a8ef356`

#### annual-holidays-royal-decree-1967 (29)
- [Royal decree 30 March 1967 art. 3: legal holiday length is pro rata to days actually worked plus assimilated days in the holiday service year (the preceding calendar year)](../propositions/lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf.json) — `p-13448e5963882ccc56dcd0a6`
- [Royal decree 30 March 1967 art. 3bis: conditions for supplementary (European) holiday on starting or resuming activity](../propositions/lk-d903f986-3746-4669-bc38-cacc8d055bae.json) — `p-cf326c25c4ce9f8c0c8da0e1`
- [Royal decree 30 March 1967 art. 5: employers transmit holiday-fund statements to the social security collection institution within the prescribed periods](../propositions/lk-c28773bf-b4c0-4074-908a-1e727e6f1a4c.json) — `p-46c9d4c76411604e6b0e3a45`
- [Royal decree 30 March 1967 art. 14: manual worker's holiday pay equals 15.38% of the service-year wages used as the contribution base, plus a fictitious wage for assimilated days](../propositions/lk-2434d398-bac0-4e10-bbdb-5d6a9989fa79.json) — `p-72b21b0eedad62f37b63d4b0`
- [Royal decree 30 March 1967 art. 16, 17° to 24°: further interruption days assimilated to normal work for manual workers' holiday pay](../propositions/lk-3f6511ca-9903-4a0f-bfef-b31444533253.json) — `p-1667f3c115106c9eb61dc4d0`
- [Royal decree 30 March 1967 art. 18: limits on how long work-interruption days stay assimilated for manual workers (twelve months for illness or non-work accident; relapse within 14 days continues the earlier period)](../propositions/lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11.json) — `p-60178956327fef8678741b68`
- [Royal decree 30 March 1967 art. 19: conditions for a manual worker to obtain assimilation (contract on the day before the period; no full-quarter unpaid leave)](../propositions/lk-abe0e395-7735-4f33-80c0-8308ea63866e.json) — `p-b563d7be23efc5f483a5a830`
- [Royal decree 30 March 1967 art. 20: who confirms the number of interruption days for manual workers' assimilation (employer for lock-out and economic temporary unemployment)](../propositions/lk-92944cfc-e776-4ed7-be45-9fa888a27c35.json) — `p-e72a9447833bca47e7aa0279`
- [Royal decree 30 March 1967 art. 21, para. 2: employer keeps supporting documents for civic duties, public mandate, social judge, union mission, social promotion and lock-out until 31 December of the fourth year after the holiday year](../propositions/lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728.json) — `p-c38cbd5dfab7430dd23601f9`, `p-e97480c933a72d5f696f1967`
- [Royal decree 30 March 1967 art. 21, para. 3: employers state the reason for absence next to the number of assimilated days on the quarterly statement](../propositions/lk-b5b70724-e258-4736-b8bb-5c9d82a94ef0.json) — `p-e97480c933a72d5f696f1967`
- [Royal decree 30 March 1967 art. 23, para. 1: manual worker's holiday pay is paid when the holiday is taken, not before 2 May; employer tells the holiday fund the holiday date at least six weeks before](../propositions/lk-18ad57c9-a428-46a0-b930-8283186da39b.json) — `p-2c9931ca088087dbd3792716`
- [Royal decree 30 March 1967 art. 24 (with laws art. 9bis): order of payment of a deceased manual worker's holiday pay and one-year application deadline](../propositions/lk-ea87c840-c361-49fd-ae1a-709eaf4a720a.json) — `p-3c29d8b7ca7f840b0151338a`, `p-6d0d6f6dd9798d7c19cdc3a6`
- [Royal decree 30 March 1967 arts. 41 to 43: assimilated days for white-collar workers (items 19° to 23°), treatment as normal work days when the employer declares pay, and duration limits](../propositions/lk-9a89874f-aa27-4171-a24e-8f5a687d0e5a.json) — `p-4001b1c613d01c71646293f3`, `p-7744cbff5037a04a46fdcf6a`, `p-eba856fa8160e154d0de8ee3`
- [Royal decree 30 March 1967 art. 38bis: for white-collar holiday pay, remuneration that is not a social security contribution base is disregarded](../propositions/lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f.json) — `p-b91f1a86835650338c6caeba`
- [Royal decree 30 March 1967 art. 46, para. 1: departing white-collar worker receives departure holiday pay of 15.34% of gross earnings of the current (and, if untaken, previous) service year](../propositions/lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b.json) — `p-774c94e04414badb26e18144`
- [Royal decree 30 March 1967 art. 46, para. 2: holiday certificate the employer gives a departing white-collar worker, and its required contents](../propositions/lk-1673d337-3395-40c6-9cfb-76b3098aa811.json) — `p-774c94e04414badb26e18144`, `p-bd9b0845db93614fff882821`
- [Royal decree 30 March 1967 art. 46, para. 3: when a white-collar worker reduces weekly hours with the same employer, holiday pay is regularised with the December pay of the holiday year](../propositions/lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13.json) — `p-bd9b0845db93614fff882821`
- [Royal decree 30 March 1967 art. 48: new employer pays a white-collar worker's holiday taken on a previous employer's certificate, deducting 90% of the gross daily wage, with December correction](../propositions/lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41.json) — `p-fd9a290e39acb66cf66f57fe`
- [Royal decree 30 March 1967 art. 49: a manual worker who became white-collar in the service year: employer pays holiday pay net of what the holiday fund paid](../propositions/lk-b381ba07-d1af-448c-9fe0-e15c7f169a14.json) — `p-56987bf24b6df849c53404e2`
- [Royal decree 30 March 1967 art. 61: days assimilated to actual work for the length of a white-collar worker's holiday](../propositions/lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0.json) — `p-4d53e69ddffc509797be0be9`
- [Royal decree 30 March 1967 art. 62ter: white-collar supplementary holiday pay is deducted from later double holiday pay in the following year](../propositions/lk-f5c99bb7-c589-4512-a9a2-9de865c8881c.json) — `p-ac12092e720cf7628d87a75d`
- [Royal decree 30 March 1967 art. 63: who sets holiday dates and their split (joint committee, then works council, then employer with union delegation or workers, then individual agreement)](../propositions/lk-c8c515f1-816c-4cf3-a29f-dc94af2c4540.json) — `p-0fb7dea9cf960da2579317a2`
- [Royal decree 30 March 1967 art. 64, 1° to 5°: holiday must be granted within twelve months after the service year, with a guaranteed one-week block and two (under-18: three) continuous weeks between 1 May and 31 October](../propositions/lk-8e96ee32-b28b-4cc0-a92c-d8ffc8ae219e.json) — `p-1a6b6819cf7134e8e15dd991`
- [Royal decree 30 March 1967 art. 64, 1°/1: holiday not taken because of illness, accident, maternity, birth, adoption, foster or prophylactic leave may be taken within 24 months after the holiday year](../propositions/lk-e5a82fcf-b442-4590-aa33-4793d119ba12.json) — `p-1a6b6819cf7134e8e15dd991`
- [Royal decree 30 March 1967 art. 64, 6°: holiday may not be taken in half days, except listed cases including three half days of the fourth week at the worker's request](../propositions/lk-51c5407f-502c-4548-b249-c351142e7a03.json) — `p-1a6b6819cf7134e8e15dd991`
- [Royal decree 30 March 1967 arts. 67 and 67bis: white-collar holiday not taken by the end of the holiday year is paid by 31 December](../propositions/lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3.json) — `p-2f0e0d908d8fa23046b9e859`, `p-7ba48c78433638cc862e43df`
- [Royal decree 30 March 1967 art. 68: days that may not be counted as annual holiday days (public holidays, protected absences, working-time rest days, usual inactivity day)](../propositions/lk-392afdcd-1838-4160-a53c-d79728e68e4e.json) — `p-8ab884bc9d2aba340bc2ff02`
- [Royal decree 30 March 1967 art. 71: social inspectors supervise the annual holidays rules; heads of undertakings must produce holiday documents on request and on site](../propositions/lk-4490edba-5311-43c4-850e-102a492b2f1f.json) — `p-84b213d8ea46f93aac0dadcf`
- [Royal decree 30 March 1967 art. 72: employer must name its holiday fund in the work rules](../propositions/lk-55e520df-e7c9-4dfb-baa9-4d809f04534d.json) — `p-86ae03a30f4919ad89c83615`

#### cao-deposit-notice-2022-08-05 (2)
- [Deposit notice 5 August 2022: PSC 149.01 (electricians: installation and distribution) agreement of 30 March 2022 on transport costs, registered 174155, from 1 January 2022 for an indefinite period](../propositions/lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a.json) — `p-d10f75546f2641921ece1ff6`
- [Deposit notice 5 August 2022: PSC 106.02 (concrete industry) agreement of 25 March 2022 on transport costs, registered 174156, valid 1 February 2022 to 31 January 2023](../propositions/lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29.json) — `p-37d9ace0c1876636354b51a3`, `p-d10f75546f2641921ece1ff6`

### 3. Duplicates, blockers and findings

**Duplicates:** none. When I started, no proposition cited any of the three sources, and none cited `holiday-royal-decree-2023-02-08`. Two of my propositions (art. 64, 1°/1 and arts. 67/67bis, art. 68) cover text that the royal decree of 8 February 2023 inserted. If another agent writes propositions on that amending decree, the reviewer should check for overlap; my limitations say so.

**Blockers:** none. Notes:
- The archived extraction of both holiday texts has U+FFFD replacement characters where `§`, `°`, `ö`, `é` and `ï` should be. The quotes avoid them, with one exception: the art. 19 quote contains the replacement character exactly as it appears in the extraction.
- Regulatory IDs: no register entry names these sources as a topic. I used REG-f8914123 (Employment, PC 124 and mobility) on all of them. I added REG-9275e5e6 (temporary unemployment and weather) to laws art. 18 §3 and REG-5a30188b (privacy and retention) to the document retention in royal decree art. 21 §2.

**Findings for Flie:**
- **Blue-collar holiday pay is not an employer payroll item.** It is financed by employer social-security contributions (laws art. 18). It equals 15.38% of the previous year's contribution-base wages plus fictitious wage for assimilated days (royal decree art. 14). The fund pays it when the holiday is taken, not before 2 May (art. 23). For construction, part of the contribution runs through the construction subsistence fund (laws art. 65 §2). Flie's payroll export should therefore pass dated worked and absence days with reasons, not holiday-pay amounts.
- **The holiday balance depends on the previous calendar year,** counting worked days plus assimilated days (laws art. 3, royal decree art. 3). Flie cannot derive it from current attendance. The official figure comes from the holiday fund.
- **Absence reasons matter for payroll.** Employers state the reason next to the assimilated days on the quarterly statement (royal decree art. 21 §3). Assimilation is time-limited (art. 18): 12 months for illness, and a relapse within 14 days continues the earlier period. This supports keeping distinct absence types in E2's versioned payroll mappings.
- **Retention:** the employer keeps supporting documents for civic-duty, mandate, union, social-promotion and lock-out absences until 31 December of the fourth year after the holiday year (art. 21 §2). This is relevant to the retention design.
- **Holiday counting (art. 68):** public holidays, protected absences, working-time rest days and the usual inactivity day do not count as holiday days, except one inactivity day per six holiday days. A holiday request over a public holiday or a sector rest day should not consume balance. Whether PC 124 ADV rest days fall under 3° or 4° is unverified.
- **Holiday planning (arts. 63–64):** the joint committee, the works council, the company and the individual decide holiday dates, in that order of fallback. Holiday is taken within 12 months, or 24 months for the listed suspensions. One continuous week is guaranteed, and two weeks between 1 May and 31 October (three for under-18s). Half days are not allowed except in listed cases. These are candidate office warnings. Turning any of them into a block needs owner approval.
- **Change of category:** a manual worker who becomes white-collar mid-year has the fund's double holiday pay deducted by the new employer (art. 49). Flie should record the date of a category change.
- **Departing white-collar staff (art. 46):** they get 15.34% departure holiday pay and a holiday certificate that includes days already taken. Flie's approved holiday records are an input to that certificate.
- **Deposit notice:** the PSC 149.01 (electrical installers) transport-costs agreement 174155 runs from 1 Jan 2022 for an indefinite period. It matters for field-service electricians outside PC 124. Its text is not archived, so it cannot support a travel-allowance rule yet.

Nothing in this report came from user memory, which was empty.
