# Handover: BC23, BC26, BC28 and BC45 (23 December 2026)

This is for the *Implement BC* project, which takes over these four tickets. It is a working note: delete this file when the branch is merged. Its content belongs in the plan, the ADRs and the registers, which already hold the details.

## Where the work is

- **Branch:** `claude/upbeat-hopper-j6lj66`, at `2184a41a5`, pushed.
- **Not in `main`:** the review fix `2d9119056` and the four slices merged on 7 December 2026 (`bd602c52a`, `0a9aa10db`, `58728f68c` and `2184a41a5`).
- **Already in `main`:** everything earlier: the first slices of all four tickets, BC26's lending notes, BC23's coordinator link, and migrations 0079 to 0088.
- **Last full check:** `npm run check` passed on `2184a41a5` on 7 December 2026, in 422 s with 286 browser tests. That was before `main` moved on.
- **Why it isn't in `main`:** `main` has gained more than 6,000 commits since and now merges through pull requests. The owner had not yet approved pushing this branch to `main`.

## What the unmerged commits add

All of it is advice only. The agent accepted each ADR amendment under D-5976a360-08f0-45f3-8a76-b0a6ea58eac6, and none of it was validated by a specialist. Each ADR amendment lists what was deferred.

| Ticket | Built on 7 December 2026 | Migration | ADR |
|---|---|---|---|
| BC23 | The site card shows working days, peak crew, man-days and companies from the plan and the chain, beside the typed figures. The ready-to-start check gets prior-notice and coordinator gaps. The coordinator link's retention becomes a company setting (default 365 days, at most 365, per the owner's decision D-a7dc4e58-4870-44b3-b4a6-34c460e02b19). | `0089_coordinator_link_retention.sql` | 0046 amendment, 0012 amendment, 0032 note |
| BC26 | The art. 31 instructions clause per contract in the chain, and a note when a crew message reaches another employer's workers on a site without the clause. | `0090_instructions_clause.sql` | 0047 amendment |
| BC28 | Months abroad per worker and country, beside art. 12's 24 months. No Belgian evaluations on the Obligations page for sites abroad. No Limosa or posting question for a worker planned only abroad. | none | 0048 amendment |
| BC45 | Vehicle paper reminders by e-mail through BC16's shared mailer (`reminder-mail.ts`), off by default and sent only to the company mailbox. The Walloon on-board line shown as help text. | `0092_vehicle_paper_email_reminders.sql` | 0049 amendment, 0052 note |
| Review | A corrected lending note's first day is now checked against the own engagement (409 `not-own-employee`). | none | – |

## Bringing it into `main`

1. Merge the latest `origin/main` into the branch, or cherry-pick the five commits above onto a new branch from `main`.
2. **Renumber the migrations.** `main` now uses 0089 to 0104, so all three of mine clash. Give them the next free numbers, and update every reference in the docs. Grep for `0089`, `0090` and `0092` in `docs/`, `STATUS.md` and the ADRs.
3. **Expect conflicts** in these files:
   - `backend/src/application/ready-check.ts`: `main` added `firstDayPerWorker`, and BC23 and BC28 both edit this file.
   - `backend/src/domain/compliance.ts` and `frontend/src/app/pages/ready-check-rules*.ts`: `main` renamed timing `fifteen-days-before-works-start` to `before-works-start` and reason `below-threshold` to `below-declaration-threshold`, under owner decision D-470ba215, item 179.
   - `frontend/src/app/pages/plan.ts`, `compliance-card.ts` and `api/models.ts`.
   - `backend/src/worker/routes.ts` and `index.ts`.
   - `contracts/openapi.yaml` and the three `messages.pages.*` files.
   - `scripts/demo-data.ts`, then regenerate `database/seed/demo-company.sql` with `npm run demo:snapshot` instead of merging it.
   - `docs/demo-guide.md` (renumber the steps), `STATUS.md`, `ROADMAP.md`, the implementation plan and the release notes.
4. **Two doc fixes on the way:**
   - BC45's row in `docs/belgian-construction-plan.md` still says the Flemish decree of 20 December 2013 is "not saved". It is saved as `flemish-exceptional-transport-road-protection-decree-2013`.
   - BC28's months-abroad wording should say the count is a guide. Art. 12's 24 months are one posting's expected duration, and separate postings do not add up before 2 November 2028.
5. Run `npm run check`, then open a pull request to `main` following the repository's process.

## What `main` now offers for the next slices

`main` holds a legal knowledge base in `docs/legal-knowledge/`; search it with `python3 scripts/legal-index.py --search ...`. Its readings are AI-reviewed (RESEARCH_REVIEWED) or unreviewed (PROPOSED). None is human-validated, and nothing on `main` contradicts what was built.

| Ticket | Useful findings on `main` | Candidate next slice |
|---|---|---|
| **BC23** | **lk-5bcadd74 (R):** arts. 45–47 and annex II, including the planned number of companies and self-employed. **lk-4610a32d (R):** how the 500 m² is measured; for renovation, only the zones worked on count. **lk-defe0d2e** and **lk-1c418de1 (R):** the thresholds. **lk-3d4f208d (R):** an extra contractor means appointing a coordinator at once. **Reading difference:** lk-5bcadd74 ties art. 45's 5 working days to the art. 26 § 1 works themselves, not to the whole site. | The annex II prefill; each risk activity's own days, using that reading; a planning reminder when a second contractor appears. |
| **BC26** | **lk-45ef0346 (R):** art. 31; the company giving instructions informs its works council without delay (since 10 January 2013), and the listed instructions must match practice. **lk-380fd0bf (R):** art. 32. **lk-0d20bd67 (R):** the consequences of a prohibited lending. | The works-council reminder; the note on published plans; per-employer clause matching, which needs a company number on employer records (no owner decision yet). |
| **BC28** | **Regulation (EU) 2026/2359:** its posting rules apply from 2 November 2028 (lk-ba6ce528, lk-50e9b568 (R); REG-780d9ef1). **lk-c9abec78 (R):** the replacement condition. **lk-14e72688 (R):** art. 15, the advance A1 request. **Texts now saved:** EEA, Swiss and UK, so owner item 186's "unverified" A1 entries can be checked. | The replacement note; the A1-request link; verifying the EEA, Swiss and UK A1 countries. |
| **BC45** | Flemish decree readings, all PROPOSED: lk-250abc55, lk-6162f193 (validity per category, matching what was built), lk-659d6326, lk-701232c8 and lk-b019e1cd. Brussels: lk-140f79dd (R), from 1 June 2027. Nothing on the Walloon driving bans or the inspection rules. | Flemish and Brussels help text once reviewed; the driver's note on the worker's screen, off by default under Company choices. |

## Rules that held for this work

- Advice only, never a block.
- Worker screens unchanged.
- A new kind of personal data needs the owner first. The owner's decision D-a7dc4e58 sets the GDPR conditions for links to people already in Flie.
- New UI goes in lazily loaded code, because the first download is about 299 of 300 kB.
- No live government or mail sending, and synthetic demo data only.
