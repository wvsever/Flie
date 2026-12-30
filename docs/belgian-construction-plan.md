# Belgian construction expansion — delivery plan

30 November 2026. The project owner approved this scope as the direction of the project on 30 November 2026 ([D-2d3bbb36-63b3-407e-b5c1-d575f04266e8](decisions-details.md#d-2d3bbb36-63b3-407e-b5c1-d575f04266e8)). Legal validation and the gates below still apply to every ticket. Existing internal pilot and BE1–BE3 remain unchanged; no release is implied. Start discovery in parallel; deliver small vertical slices after the internal pilot. P0 means highest research/integration priority, not an instruction to bypass release gates.

Sources and evidence: [market research](market-research.md), [regulations](regulations.md), [integrations](government-integrations.md), [competitors](competitors.md). Existing B1–B6, C1–C6, E1–E3 and BE1–BE3 own their original scopes; these tickets extend rather than duplicate them.

## Delivery queue

Each ticket has its own page with its scope, status, readings and acceptance evidence. Open only the ticket you need. Record a ticket's progress on its page, not here, so that parallel work does not collide; this table changes only when a ticket is added or its title, priority or dependencies change. In the notes below the table, "rows" and "paragraphs" of a ticket mean the text on its page.

| Ticket | Priority | Title | Depends on |
|---|---|---|---|
| <a id="ticket-bc1"></a>[BC1](belgian-construction/bc1.md) | P0 | Compliance engine and owner dashboard | I2, DASH1 |
| <a id="ticket-bc2"></a>[BC2](belgian-construction/bc2.md) | P0 | Aangifte van werken and Catena | BC1, BE1 |
| <a id="ticket-bc3"></a>[BC3](belgian-construction/bc3.md) | P0 | BillRetainment withholding checks | BC1, I2, B3 |
| <a id="ticket-bc4"></a>[BC4](belgian-construction/bc4.md) | P1 | Subcontractor and posted-worker compliance dossier | I2, BC1, BC2 |
| <a id="ticket-bc5"></a>[BC5](belgian-construction/bc5.md) | P1 | PC 124 payroll and mobility | T3, E2, E3, BC1 |
| <a id="ticket-bc6"></a>[BC6](belgian-construction/bc6.md) | P1 | Weather interruption and eC3.2 guidance | BC5, F1 |
| <a id="ticket-bc7"></a>[BC7](belgian-construction/bc7.md) | P1 | Inspection mode and site diary | F1, F2, T3, BC2, BC4 |
| <a id="ticket-bc8"></a>[BC8](belgian-construction/bc8.md) | P1 | Safety qualifications and site safety | BC4, F1 |
| <a id="ticket-bc9"></a>[BC9](belgian-construction/bc9.md) | P2 | Digital handover and regional project obligations | BC1, F2, B3 |
| <a id="ticket-bc10"></a>[BC10](belgian-construction/bc10.md) | P1 | Belgian billing, extras and cash-flow extensions | B1–B4, BC3 |
| <a id="ticket-bc11"></a>[BC11](belgian-construction/bc11.md) | P1 | Ready-to-start check | F1, BC4 |
| <a id="ticket-bc12"></a>[BC12](belgian-construction/bc12.md) | P1 | Sector calendar in planning | F1 |
| <a id="ticket-bc13"></a>[BC13](belgian-construction/bc13.md) | P2 | Purchase requests and delivery notes | E1, F2, B4 |
| <a id="ticket-bc14"></a>[BC14](belgian-construction/bc14.md) | P2 | Expense receipts by photo | F2, B2 |
| <a id="ticket-bc15"></a>[BC15](belgian-construction/bc15.md) | P2 | Temporary agency workers and agency invoices | I2, T3, B4 |
| <a id="ticket-bc16"></a>[BC16](belgian-construction/bc16.md) | P2 | Municipal permits with expiry reminders | I2, BC9 |
| <a id="ticket-bc17"></a>[BC17](belgian-construction/bc17.md) | P2 | Renovation premium paperwork for the customer | B3, BC10 |
| <a id="ticket-bc18"></a>[BC18](belgian-construction/bc18.md) | P2 | Customer access per project | I1, F1; later F2, BC9, BC10 |
| <a id="ticket-bc19"></a>[BC19](belgian-construction/bc19.md) | P2 | Snag list at handover | F1, F2, BC9 |
| <a id="ticket-bc20"></a>[BC20](belgian-construction/bc20.md) | P2 | Multilingual crew messages | U1, F1 |
| <a id="ticket-bc21"></a>[BC21](belgian-construction/bc21.md) | P2 | Low-emission zone check for vehicles | E3, F1 |
| <a id="ticket-bc22"></a>[BC22](belgian-construction/bc22.md) | P1 | Working-time advice and catch-up rest | T1, T3, F1, BC12 |
| <a id="ticket-bc23"></a>[BC23](belgian-construction/bc23.md) | P1 | Prior notice and safety coordination per site | F1, BC2, BC8 |
| <a id="ticket-bc24"></a>[BC24](belgian-construction/bc24.md) | P2 | Private-customer quotation and contract checks | B1, B3, BC10 |
| <a id="ticket-bc25"></a>[BC25](belgian-construction/bc25.md) | P2 | Public works claims, deadlines and acceptances | B3, BC10 |
| <a id="ticket-bc26"></a>[BC26](belgian-construction/bc26.md) | P2 | Working with another company's crew | I2, BC4, BC15 |
| <a id="ticket-bc27"></a>[BC27](belgian-construction/bc27.md) | P1 | Ground works and utility plans, Flanders first | F1, BC16, BC11 |
| <a id="ticket-bc28"></a>[BC28](belgian-construction/bc28.md) | P2 | Belgian crews working abroad | BC4 |
| <a id="ticket-bc29"></a>[BC29](belgian-construction/bc29.md) | P1 | Joint committee and worker category per engagement | I2, E2 |
| <a id="ticket-bc30"></a>[BC30](belgian-construction/bc30.md) | P1 | Collective-agreement sources for rates and dates | BC29, E2 |
| <a id="ticket-bc31"></a>[BC31](belgian-construction/bc31.md) | P2 | Public contract recognition and subcontracting chain advice | BC2, BC4, BC25 |
| <a id="ticket-bc32"></a>[BC32](belgian-construction/bc32.md) | P0 | Obligation inventory and coverage matrix | BC1, BC22–BC31 |
| <a id="ticket-bc33"></a>[BC33](belgian-construction/bc33.md) | P0 | Catena built and CIaO ready for qualification | BC2, BE1, BE2, BE3 |
| <a id="ticket-bc34"></a>[BC34](belgian-construction/bc34.md) | P0 | Pre-payment withholding workflow | BC3, BC2, BC10, B4 |
| <a id="ticket-bc35"></a>[BC35](belgian-construction/bc35.md) | P1 | PC 124 employment, mobility and payroll rules, completed | BC5, BC6, BC22, BC29, BC30 |
| <a id="ticket-bc36"></a>[BC36](belgian-construction/bc36.md) | P1 | Subcontractor and foreign-worker obligations, completed | BC4, BC11, BC15, BC26, BC28 |
| <a id="ticket-bc37"></a>[BC37](belgian-construction/bc37.md) | P1 | Safety administration and inspection dossiers | BC7, BC8, BC23 |
| <a id="ticket-bc38"></a>[BC38](belgian-construction/bc38.md) | P1 | Peppol and Belgian invoicing | BC10, BC13, B3, B4 |
| <a id="ticket-bc39"></a>[BC39](belgian-construction/bc39.md) | P2 | Regional environmental and permit obligations, completed | BC9, BC16, BC27, BC21 |
| <a id="ticket-bc40"></a>[BC40](belgian-construction/bc40.md) | P2 | Technical certificates and handover dossiers, assembled | BC9, BC13, BC18, BC19, BC24 |
| <a id="ticket-bc41"></a>[BC41](belgian-construction/bc41.md) | P2 | Working hours from the work rules in planning | F1, BC22, BC12, BC29 |
| <a id="ticket-bc42"></a>[BC42](belgian-construction/bc42.md) | P1 | Economic unemployment in PC 124: notice days, limits and the monthly message | BC6, BC29, BC12, BC15, E2 |
| <a id="ticket-bc43"></a>[BC43](belgian-construction/bc43.md) | P2 | Public works: report facts and orders inside the forfeiture deadlines | BC25, BC7, BC10, F2 |
| <a id="ticket-bc44"></a>[BC44](belgian-construction/bc44.md) | P2 | Welcome record for a new worker and the agency worker's workstation sheet | BC8, BC11, BC15, BC37 |
| <a id="ticket-bc45"></a>[BC45](belgian-construction/bc45.md) | P2 | Vehicle papers: inspection certificate and transport authorisations with expiry reminders | E3, BC21 |
| <a id="ticket-bc46"></a>[BC46](belgian-construction/bc46.md) | P3 | An inspector's notice about a subcontractor's unpaid wages: the 14-working-day clock | BC2, BC4, BC3, BC34, BE2 |
| <a id="ticket-bc47"></a>[BC47](belgian-construction/bc47.md) | P3 | Cold and heat days: the measures the Code names, as a foreman's checklist | BC6, BC7, BC37 |
| <a id="ticket-bc48"></a>[BC48](belgian-construction/bc48.md) | P1 | Asbestos: the contractor's own check before the work, and an unexpected find | F1, BC4, BC8, BC11, BC27, BC39 |
| <a id="ticket-bc49"></a>[BC49](belgian-construction/bc49.md) | P1 | Hazardous products on site: safety data sheets for the crew and the diisocyanate training | F1, BC8, BC11, BC13, BC37 |
| <a id="ticket-bc50"></a>[BC50](belgian-construction/bc50.md) | P1 | Sick-pay refund for a small PC 124 company: the last day to send the certificate | BC12, BC29 |
| <a id="ticket-bc51"></a>[BC51](belgian-construction/bc51.md) | P1 | Monthly team-work list for the wage-tax exemption on site | T3, BC2, BC5, BC15, BC29 |
| <a id="ticket-bc52"></a>[BC52](belgian-construction/bc52.md) | P2 | Waste removals per site: the receipt, the register and what is still missing | BC9, BC13, BC39, B4 |
| <a id="ticket-bc53"></a>[BC53](belgian-construction/bc53.md) | P2 | When a worker leaves: the papers, dates and loose ends on one page | I2, E2, E3, T3, BC12, BC22, BC35 |
| <a id="ticket-bc54"></a>[BC54](belgian-construction/bc54.md) | P2 | State of the street and the neighbours before the work, and access over a neighbour's land | F1, F2, BC16, BC19, BC27 |
| <a id="ticket-bc55"></a>[BC55](belgian-construction/bc55.md) | P2 | Part-time workers: schedule notice in time and a record of deviations | F1, T3, BC22, BC29, BC41 |
| <a id="ticket-bc56"></a>[BC56](belgian-construction/bc56.md) | P2 | Installer notices: solar panels, batteries, heat pumps, charging points and oil boilers | F1, B3, BC1, BC11 |
| <a id="ticket-bc57"></a>[BC57](belgian-construction/bc57.md) | P2 | Boilers, heat pumps and air conditioners in service: next visit, papers and reports | F1, BC8, BC18, BC40 |
| <a id="ticket-bc58"></a>[BC58](belgian-construction/bc58.md) | P2 | Public tenders: the dates from invitation to award, and the price justification | B1, BC3, BC25, BC31 |
| <a id="ticket-bc59"></a>[BC59](belgian-construction/bc59.md) | P2 | A quotation that answers the customer's safety and health plan | B1, BC10, BC23, BC24 |
| <a id="ticket-bc60"></a>[BC60](belgian-construction/bc60.md) | P2 | A fine on a company vehicle: who had it, and answer in time | E3, BC21, BC36, BC45 |
| <a id="ticket-bc61"></a>[BC61](belgian-construction/bc61.md) | P2 | Work inside a customer's business: fire permission and safety information both ways | F1, BC11, BC37 |
| <a id="ticket-bc62"></a>[BC62](belgian-construction/bc62.md) | P2 | Energy performance evidence collected while the work is still visible | F2, BC9, BC13, BC40 |
| <a id="ticket-bc63"></a>[BC63](belgian-construction/bc63.md) | P2 | Privacy papers from the installation's own settings | I2, BC32 |
| <a id="ticket-bc64"></a>[BC64](belgian-construction/bc64.md) | P1 | After-sales: complaints and repairs after handover | F1, F2, BC19, BC40 |
| <a id="ticket-bc65"></a>[BC65](belgian-construction/bc65.md) | P1 | Acceptance and guarantee dates on every project | BC9, BC19, BC40 |
| <a id="ticket-bc66"></a>[BC66](belgian-construction/bc66.md) | P1 | Customer invoices: paid, late and reminded | BC10, B3 |
| <a id="ticket-bc67"></a>[BC67](belgian-construction/bc67.md) | P1 | Company papers with an end or notice day, and the office year | BC16, BC45, BC63 |
| <a id="ticket-bc68"></a>[BC68](belgian-construction/bc68.md) | P2 | Money held back and guarantees | BC65, BC25 |
| <a id="ticket-bc69"></a>[BC69](belgian-construction/bc69.md) | P2 | Quotations without an answer | B1, BC24 |
| <a id="ticket-bc70"></a>[BC70](belgian-construction/bc70.md) | P2 | Supplier invoices to pay this week | B4, BC13, BC34 |
| <a id="ticket-bc71"></a>[BC71](belgian-construction/bc71.md) | P2 | Leave taken and left | F1, BC12 |
| <a id="ticket-bc72"></a>[BC72](belgian-construction/bc72.md) | P2 | Tools, hired machines and things handed to workers | E3, BC37, BC53 |
| <a id="ticket-bc73"></a>[BC73](belgian-construction/bc73.md) | P3 | Damage and theft file for the insurer | F2, BC67 |
| <a id="ticket-bc74"></a>[BC74](belgian-construction/bc74.md) | P2 | Training: refunds from Constructiv, the plan and the days | BC8, BC30 |
| <a id="ticket-bc75"></a>[BC75](belgian-construction/bc75.md) | P2 | Apprentices and young workers | F1, BC8, BC44 |
| <a id="ticket-bc76"></a>[BC76](belgian-construction/bc76.md) | P2 | Maintenance contracts and their renewal | BC57, BC64 |
| <a id="ticket-bc77"></a>[BC77](belgian-construction/bc77.md) | P3 | A customer or subcontractor goes bankrupt: the file for the claim | BC64, BC66 |
| <a id="ticket-bc78"></a>[BC78](belgian-construction/bc78.md) | P3 | Load list for dangerous products in the van | BC49, E3 |

BC11 to BC21 were added on 30 November 2026 at the project owner's request. Their descriptions come from knowledge of how contractors work, not from a reading of the law. Before building one, record the legal instrument or published source behind any rule it applies.

BC22 to BC28, and the paragraphs marked *From the 5 December 2026 reading (proposed)* in earlier rows, were added on 5 December 2026 from a reading of the texts saved in `legal-sources/` ([legal sources](legal-sources.md#what-the-texts-say)). The project owner accepted BC22 to BC28 on 5 December 2026 ([D-0359eb14-84ab-4728-8281-2b058bb3f0fe](decisions-details.md#d-0359eb14-84ab-4728-8281-2b058bb3f0fe)); the extensions marked *proposed* in earlier rows still await the owner. BC29 to BC31, and the paragraphs marked *From the 5 December 2026 second reading (proposed)*, were added later the same day from a second AI reading of further texts in `legal-sources/`; the owner accepted BC29 to BC31 on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)), the paragraphs still await the owner, nothing in them is built, and the first-weather-day sentence in BC6 was corrected at the same time. Nothing in them has been validated by a specialist or an authority, and each needs its own ADR before it is built.

BC32 to BC40 were added on 5 December 2026 at the project owner's request, one per priority in their list of recommended development priorities ([D-1205e871-1967-4cdf-8be0-ba8a820e740e](decisions-details.md#d-1205e871-1967-4cdf-8be0-ba8a820e740e)). They complete earlier tickets rather than replace them: each names the tickets whose remaining slices it gathers and adds only what those do not hold. Like BC11 to BC21, what they add comes from knowledge of how contractors work, not from a reading of the law; before building one, record the legal instrument behind any rule it applies. Nothing in them is built, and each needs its own ADR before it is.

BC41, and the paragraphs marked *From the 5 December 2026 third reading (proposed)*, were added later the same day from a third AI reading of the texts added to `legal-sources/` (pay, safety and site texts; [legal sources](legal-sources.md#what-the-texts-say)). The owner accepted BC41 and these paragraphs on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)), with two changes: BC29 keeps the 6 December wording, and BC16's signalling line shows on Flemish and Brussels sites only until 31 May 2027. Nothing in them is built; the BC6 weather-day sentence was corrected again after the royal decree of 16 December 1981 was read. "Notices before the start" was folded into [BC11](#ticket-bc11) rather than made a ticket, because it only reads dates other tickets record. Following the owner's directions on [administrative burden](decisions-details.md#d-12e7a390-6c44-4374-8d12-bb8707892302) and [the law as an advantage](decisions-details.md#d-dd972594-b1a3-4bd2-a663-0ae1940626e5), each paragraph names the steps or documents the law requires that Flie pre-fills or reminds, and its advantages. On 5 December 2026 the owner asked that every statement be checked in the law, so the earlier ranking by estimated office minutes and euros was removed: those figures were assumptions, not taken from any text. In plain terms, by ticket: BC4 the Flemish chain check before and during a subcontract; BC6 the weather stop and the fund complement; BC8 the accident worksheet and register; BC11 the notices before the start; BC16 the signalling help; BC17 the premium evidence sheet; BC22 the weekend notice letter and night note; BC27 the pipeline steps; BC29 and BC30 clearer wording; BC41 the working hours from the work rules.

BC42 to BC47 were added on 6 December 2026 from a round-2 AI reading of the texts saved in `legal-sources/` that day; the reading looked for duties with a saved legal basis that no ticket, ADR, research candidate or refusal already covers. Each was *proposed — awaiting owner acceptance* ([owner checklist](owner-decisions.md), items 151 to 156); on 6 December 2026 the owner accepted BC42 to BC46 and folded BC47 into [BC37](#ticket-bc37) ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). Nothing in them is built, nothing is validated by a specialist, and each needs its own ADR before it is built. Like every BC ticket, they advise and never block: a legal rule shows a note, a date or a draft and never refuses a plan, a shift or a record. Anything that would appear on a worker's screen is off by default and switched on by the administrator under **Settings → Company choices**. The texts they still need are owner checklist items 105 and 157; items 158 and 159 are closed for now.

BC48 to BC63 were added on 23 December 2026 at the project owner's request, from a [reading of the saved texts and propositions](legal-analysis-2026-12-23.md). The owner accepted all sixteen on 24 December 2026 ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). A first slice of each was built the same day; its page says what is built and what is not. Nothing in them is validated by a specialist. Like every BC ticket, they advise and never block.

BC64 to BC78 were added on 24 December 2026 from the [analysis of the open items](open-items-analysis-2026-12-24.md), after the project owner asked that Flie cover as much of the administrative work as possible, after-sales included. The owner accepted all fifteen the same day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Each page says what is built. Nothing in them is validated by a specialist.

## Implementation gates

- Research: identify binding legal instrument, current official guidance, applicability, effective dates, actors, retention, credential costs and contract version; record unknowns. Never treat a vendor blog as binding law. Obtain specialist validation and authority simulation where applicable; the specialist is Fable, an AI model that reviews each claim against the saved texts, which is not legal advice ([D-d511adb2-9424-490a-a640-d6a153b274d6](decisions-details.md#d-d511adb2-9424-490a-a640-d6a153b274d6)).
- Design: preserve single-company installation, frontend-first decisions, strict TypeScript, offline internal records and separate server-side authoritative integrity checks. Version deterministic rules; retain original evaluation inputs, rule version, official acknowledgement and reviewer. AI may suggest research or draft text, never determine statutory outcomes or make autonomous filings.
- Depth: each ticket is built as deep as its scope allows, including rules and adapters, within the gates on this list ([D-e93d06d7-c357-412e-bac6-2054e437c246](decisions-details.md#d-e93d06d7-c357-412e-bac6-2054e437c246)).
- Advice, not enforcement: a legal or regulatory rule shows a warning, a gap, an open question or a next action and never stops planning, publishing, starting work, recording time or paying; the server's integrity checks and the refusal to file or backdate an official record it cannot support are not legal judgments and stay, because a corrupt database is never allowed. Each legal feature must save the office work, not add it: reuse what Flie holds, ask only what a duty needs, explain the next step in plain words and add no step that a person must complete before carrying on ([D-935cac80-74d5-4432-a859-66e6421db681](decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).
- Acceptance: the agent accepts a ticket's ADR itself and builds it, unless the ADR deploys, spends money, sends a live government filing or payment, uses real credentials, changes sign-in, security or personal-data handling, makes a legal rule block work or reverses an owner's decision; those stay *proposed* until the owner accepts them ([D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6)).
- Security: role and site scoped evidence, encrypted transport, private attachments, minimal national identifiers, masked logs, purpose-specific retention/holds, revocation, export and erasure. No credentials or real data in fixtures.
- Qualification: use synthetic boundary cases, mock outages, lost response, retries, duplicates, amendments, rejected/unknown official status and current simulation contract. Require separate human approval for production credentials, charges, deployment and real submissions.
- Pilot: measure office time, duplicate typing, payroll discrepancy rate, acknowledgement reconciliation, days from completion to invoice, project margin forecast error and setup/recovery time. Validate with real operators outside the public repository; no invented results.

## Second reading of 24 December 2026: BC79 to BC93

BC79 to BC93 were added on 24 December 2026 at the project owner's request, from a [second reading of the saved texts and propositions](legal-analysis-2026-12-24.md). The owner accepted all of them except BC85 the same day, with personal data only encrypted and deletable ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)). BC85 was accepted later that day as a printed sheet that stores none of the answers ([D-39426cf3-900b-452b-8e80-32a8ef39f264](decisions/d-39426cf3-900b-452b-8e80-32a8ef39f264.md#d-39426cf3-900b-452b-8e80-32a8ef39f264)); since 28 December a company may choose to save them ([D-81ae49ad-f1af-4c91-84be-f6629c4a31ac](decisions/d-81ae49ad-f1af-4c91-84be-f6629c4a31ac.md#d-81ae49ad-f1af-4c91-84be-f6629c4a31ac)). What is built of each is on its own page; none of it was validated by a lawyer. Like every BC ticket, they advise and never block.

| Ticket | Priority | Scope | Depends on |
|---|---|---|---|
| <a id="ticket-bc79"></a>[BC79](belgian-construction/bc79.md) | P1 | Work ordered at a customer's home: the signed request to start within the 14 days | BC24, B1, F1, BC11 |
| <a id="ticket-bc80"></a>[BC80](belgian-construction/bc80.md) | P1 | Toilets, washing place, canteen and a first-aider on each site | F1, BC2, BC8, BC11, BC23 |
| <a id="ticket-bc81"></a>[BC81](belgian-construction/bc81.md) | P2 | The advance on a public contract: is it due, how much, and when it is taken back | BC25, BC58, BC66 |
| <a id="ticket-bc82"></a>[BC82](belgian-construction/bc82.md) | P2 | A bailiff or the tax office claims money you owe to a subcontractor or worker | BC3, BC34, BC53, BC70 |
| <a id="ticket-bc83"></a>[BC83](belgian-construction/bc83.md) | P2 | A customer who pays with a renovation loan: do not sign, invoice or start too early | B1, B3, BC17, BC24, BC69 |
| <a id="ticket-bc84"></a>[BC84](belgian-construction/bc84.md) | P2 | Pollution on site: a fuel or oil spill, or bad soil found while digging | BC13, BC27, BC39, BC52, BC73 |
| <a id="ticket-bc85"></a>[BC85](belgian-construction/bc85.md) | P2 | A self-employed person in your crew: the nine points on one sheet | BC4, BC26, BC36, BC72 |
| <a id="ticket-bc86"></a>[BC86](belgian-construction/bc86.md) | P2 | A subcontractor or supplier who does not deliver: formal notice, term and replacement | BC4, BC13, BC19, BC64, BC70 |
| <a id="ticket-bc87"></a>[BC87](belgian-construction/bc87.md) | P2 | Road signs around our work: who answers, the round and the training proof | BC7, BC8, BC16 |
| <a id="ticket-bc88"></a>[BC88](belgian-construction/bc88.md) | P2 | Pumping groundwater during works in Flanders: meter readings, consent and the yearly return | BC6, BC16, BC39 |
| <a id="ticket-bc89"></a>[BC89](belgian-construction/bc89.md) | P2 | Flexi-job workers: who may do what, the papers, and a start and stop for every shift | I2, T3, BC8, BC11, BC29, BC55 |
| <a id="ticket-bc90"></a>[BC90](belgian-construction/bc90.md) | P2 | Student workers: contract before the first hour, hours used, and Saturdays | I2, BC8, BC11, BC42, BC75 |
| <a id="ticket-bc91"></a>[BC91](belgian-construction/bc91.md) | P2 | A worker's written request that needs an answer by a certain day | E2, I2, BC53, BC55 |
| <a id="ticket-bc92"></a>[BC92](belgian-construction/bc92.md) | P3 | After an inspection or a stop order: what was asked, by when, and what was sent | BC6, BC7, BC37, BC46 |
| <a id="ticket-bc93"></a>[BC93](belgian-construction/bc93.md) | P3 | The customer stops the job: what was done, bought and lost, on one sheet | B1, B3, F1, BC13 |

## Third reading of 29 December 2026: BC94 to BC108

BC94 to BC108 were added on 29 December 2026 at the project owner's request, from a [third reading of the propositions](legal-analysis-2026-12-29.md). The owner accepted all of them on 30 December 2026 ([D-0c618740-d822-4e87-9ce8-ade309c3c1ae](decisions/d-0c618740-d822-4e87-9ce8-ade309c3c1ae.md#d-0c618740-d822-4e87-9ce8-ade309c3c1ae)). Nothing in them is built or validated by a specialist, and each needs its own ADR first. Like every BC ticket, they advise and never block.

| Ticket | Priority | Scope | Depends on |
|---|---|---|---|
| <a id="ticket-bc94"></a>[BC94](belgian-construction/bc94.md) | P1 | Dust from concrete, stone and hardwood: the yearly instruction and the note for each worker | BC8, BC11, BC37, BC49, BC72, BC75 |
| <a id="ticket-bc95"></a>[BC95](belgian-construction/bc95.md) | P1 | A product you installed at a customer's home breaks down: the choice, the extra year and the supplier's bill | BC13, BC24, BC64; useful with BC40, BC56 and BC57 |
| <a id="ticket-bc96"></a>[BC96](belgian-construction/bc96.md) | P1 | Month end: finished work not yet invoiced, and supplier invoices that have not come | BC10, BC13, BC38, BC65, BC66; uses BC15 and BC76 where present |
| <a id="ticket-bc97"></a>[BC97](belgian-construction/bc97.md) | P2 | Public works: how many days of the contract term are used, and what a delay costs | BC6, BC12, BC25, BC43 |
| <a id="ticket-bc98"></a>[BC98](belgian-construction/bc98.md) | P2 | Quotation for a boiler, heat pump or air conditioner: may this still be placed here, and where is the proof | B1, BC10, BC13, BC17, BC56, BC57, BC69 |
| <a id="ticket-bc99"></a>[BC99](belgian-construction/bc99.md) | P2 | Taking something off a worker's wage: may it, how much, and on what paper | BC53, BC60, BC72, BC73 |
| <a id="ticket-bc100"></a>[BC100](belgian-construction/bc100.md) | P2 | Our own yard and workshop: what stands there, is it notified, and which date comes back | BC45, BC49, BC52, BC67, BC72 |
| <a id="ticket-bc101"></a>[BC101](belgian-construction/bc101.md) | P2 | You build and sell homes: who owes the energy declaration, and what must stand in the deed | BC11, BC24, BC40, BC62, BC65 |
| <a id="ticket-bc102"></a>[BC102](belgian-construction/bc102.md) | P2 | Demolition, formwork, props and scaffolds: who is the competent person that day | BC8, BC11, BC23, BC37 |
| <a id="ticket-bc103"></a>[BC103](belgian-construction/bc103.md) | P2 | Tell the neighbours before the work starts: the letter and the last day to deliver it | BC11, BC16, BC54 |
| <a id="ticket-bc104"></a>[BC104](belgian-construction/bc104.md) | P2 | Recycled rubble on site: its paper, where it lies, and taking it away before handover | BC13, BC39, BC52, BC65 |
| <a id="ticket-bc105"></a>[BC105](belgian-construction/bc105.md) | P2 | Pay days that keep your own company off the list of debtors | BC3, BC34, BC66, BC67 |
| <a id="ticket-bc106"></a>[BC106](belgian-construction/bc106.md) | P2 | A faulty or recalled product: where did we install it, and who supplied it | BC13, BC40, BC49, BC56, BC57, BC64 |
| <a id="ticket-bc107"></a>[BC107](belgian-construction/bc107.md) | P2 | The external prevention service: check its bill, ask what is included, and the last day to change | BC37, BC67, BC70 |
| <a id="ticket-bc108"></a>[BC108](belgian-construction/bc108.md) | P2 | Are our work rules up to date, and how do we change them | BC12, BC41, BC44, BC67 |

## Folded ideas on their own, 29 December 2026: BC109 to BC126

The project owner said the same evening that there may be as many BC tickets as needed. BC109 to BC126 are ideas from the three readings that had been folded into older tickets ([why each](legal-analysis-2026-12-29.md#eighteen-more-the-same-evening)). The owner accepted all of them on 30 December 2026 ([D-0c618740-d822-4e87-9ce8-ade309c3c1ae](decisions/d-0c618740-d822-4e87-9ce8-ade309c3c1ae.md#d-0c618740-d822-4e87-9ce8-ade309c3c1ae)). Nothing in them is built or validated by a specialist, and each needs its own ADR first. Like every BC ticket, they advise and never block.

| Ticket | Priority | Scope | Depends on |
|---|---|---|---|
| <a id="ticket-bc109"></a>[BC109](belgian-construction/bc109.md) | P2 | The yearly closure: who has too few holiday days, and what to do by when | BC12, BC42, BC71 |
| <a id="ticket-bc110"></a>[BC110](belgian-construction/bc110.md) | P3 | The yearly notice to all workers: the company doctor, and who to call | BC20, BC37, BC44, BC67 |
| <a id="ticket-bc111"></a>[BC111](belgian-construction/bc111.md) | P3 | Asbestos roof off a shed and solar panels on it: dates and papers for the premium | BC2, BC8, BC17, BC48, BC56 |
| <a id="ticket-bc112"></a>[BC112](belgian-construction/bc112.md) | P3 | Site power: asked, checked, connected late, ended | BC11, BC16, BC72 |
| <a id="ticket-bc113"></a>[BC113](belgian-construction/bc113.md) | P3 | The crew cannot work and it is not the weather: pay for that day and what to report | BC6, BC7, BC42, BC93 |
| <a id="ticket-bc114"></a>[BC114](belgian-construction/bc114.md) | P3 | Finished works as references: the list and the certificate, asked in time | BC31, BC40, BC58, BC65 |
| <a id="ticket-bc115"></a>[BC115](belgian-construction/bc115.md) | P3 | Your company grows: what may change at 20 and 50 people | BC1, BC41, BC67, BC110 |
| <a id="ticket-bc116"></a>[BC116](belgian-construction/bc116.md) | P2 | Goods arrive damaged: the letter to the carrier before the claim is lost | BC13, BC20, BC73 |
| <a id="ticket-bc117"></a>[BC117](belgian-construction/bc117.md) | P2 | Public works: the authority does not start, stops the work or pays late | BC25, BC43, BC97 |
| <a id="ticket-bc118"></a>[BC118](belgian-construction/bc118.md) | P3 | Public works: a new levy or a price shock, and whether it can be claimed | BC25, BC43 |
| <a id="ticket-bc119"></a>[BC119](belgian-construction/bc119.md) | P3 | Lorries with a tachograph: downloads, inspection and driver cards | BC8, BC45, BC53 |
| <a id="ticket-bc120"></a>[BC120](belgian-construction/bc120.md) | P2 | Your own depot and office: the fire file, the extinguishers and the yearly exercise | BC67, BC100 |
| <a id="ticket-bc121"></a>[BC121](belgian-construction/bc121.md) | P2 | Temporary contracts: signed before the start, and when a chain gets too long | BC44, BC53 |
| <a id="ticket-bc122"></a>[BC122](belgian-construction/bc122.md) | P3 | Your own tools and machines in another EU country: the list for VAT | BC28, BC72 |
| <a id="ticket-bc123"></a>[BC123](belgian-construction/bc123.md) | P3 | Parking places kept free for a container, crane or lift: signs up in time | BC16, BC87 |
| <a id="ticket-bc124"></a>[BC124](belgian-construction/bc124.md) | P2 | You do not agree with a supplier's invoice: say so in time | BC13, BC34, BC66, BC70 |
| <a id="ticket-bc125"></a>[BC125](belgian-construction/bc125.md) | P3 | A statement of hours with each pay slip, when working weeks are not equal | BC22, BC35, BC55 |
| <a id="ticket-bc126"></a>[BC126](belgian-construction/bc126.md) | P3 | Long service: extra leave days and the bonus after 25 and 35 years | BC29, BC53, BC71 |

## Cross-cutting user experience

The worker's Today screen remains simple and unrestricted for internal time. Show only relevant next actions; permit a manual site selection or unknown-site start and shared-device workflows. Official actor and timing restrictions apply only to statutory actions. Office screens show obligations, evidence status and deadlines, not blanket compliance badges. Provide NL/FR/EN first; consider PL/RO/PT/UK language support after pilot demand and native review. Offer an official link/manual evidence path before every costly or unavailable integration.

**Administrative burden** ([D-12e7a390-6c44-4374-8d12-bb8707892302](decisions-details.md#d-12e7a390-6c44-4374-8d12-bb8707892302)): every ticket removes office work rather than adding it. Enter a fact once and reuse it in every list, form, export and notice; capture it on site when it happens, in one tap where possible; pre-fill and remind, never file or pay; add no mandatory field, register or step that no text requires. Each ticket states the work it removes and any it adds.

**The law as an advantage** ([D-dd972594-b1a3-4bd2-a663-0ae1940626e5](decisions-details.md#d-dd972594-b1a3-4bd2-a663-0ae1940626e5)): where a text read gives the company a right, such as a compensation, a refund, a reduced rate, a payment term, a limit on liability or a client's premium it can help win, Flie shows it when it applies, with its source and deadline, as a suggestion or reminder; it never claims, files or pays.
