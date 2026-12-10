# LR4-B pilot evaluation, 10 December 2026

[Back to pilot](README.md) · [Review index](../README.md) · [Baseline](../baseline-2026-12-10.md) · [Reconciliation (JSON)](reconcile.json)

**Status: pilot finished; the rollout gate awaits the owner's decision.** No package of the backlog (LR5) has been started. A passed pilot would validate the process, not the law or the corpus. Reviewed propositions are research and are not converted into compliance rules.

## What ran

| Step | Sessions | Notes |
|---|---|---|
| Initial review | 16 (Opus 8, Fable 8) | Each of the six P0 packages (70 records) was read by Opus and by Fable, blind to each other. The four P1/P2 packages got one reviewer each: Opus for safety A and environment A, Fable for safety B and environment B. |
| Improvement, round 1 | 9 (Sonnet) | One per package with accepted findings. Safety A had none (8 PASS). |
| Final review, round 1 | 15 (Opus 8, Fable 7) | By sessions that made no edit. P0 by both families on the identical revision; P1/P2 by the family that did not do the initial review. |
| Improvement, round 2 | 3 (Sonnet) | For the 5 records with a MAJOR finding still open after round 1, plus the minor clean-ups the reviewers listed. |
| Final review, round 2 | 4 (Opus) | The owner asked mid-pilot not to use Fable any more, so round 2 was reviewed by Opus only. |

All 48 result files validate against [review-result.schema.json](../review-result.schema.json) (`legal-factory.py validate`). Run identifiers are the result files' `sessionId`s. No review attestation was written by anyone other than the session that made it; `legal-factory.py record --prefer-family Opus` then transcribed the qualifying passes into the propositions' formal `review` and `secondOpinions` fields.

## Outcome of the 100 frozen IDs

From `python3 scripts/legal-pilot.py reconcile` on the final branch (JSON: [reconcile.json](reconcile.json)):

| Outcome | Count |
|---|---:|
| Ready (factory gate met on the current revision) | 87 |
| Replaced by a split, merge or supersession, every successor ready | 6 |
| Replaced, some successor not ready | 3 |
| Not ready: P0 still lacks the second family on the current revision | 3 |
| Historical, no successor (repealed text, successor not archived) | 1 |
| Blocked | 0 |

Every ID has a traceable disposition. By priority: P0 59 ready, 5 replaced and ready, 3 replaced and not ready, 3 pending; P1 16 ready; P2 12 ready, 1 replaced and ready, 1 historical.

**Why 6 P0 records are not ready.** They are lk-b449c4a0, lk-222ce3e8, lk-3a795633 and the successors lk-a256f07f, lk-79d6267b and lk-27b5c5f7, plus lk-d82a33bc outside the sample. Each was corrected in round 2 and then passed by Opus. The P0 gate also needs a Fable pass on the identical revision, and no Fable review was run after the owner's instruction. The protocol forbids filling the missing family with a substitute, so these stay pending. Their earlier revisions had been passed by Fable, but a pass binds a revision, not a record.

**One edit was undone to keep a dual review.** Round 2 changed only a paraphrased spelling in lk-d22cf733 ("toupilleurs", a MINOR finding). Both families had passed the earlier revision, so that revision was restored and the spelling stays an open MINOR.

**Formal status.** 75 records whose `review` the improvers had cleared got a new formal review bound to digest version 2: 74 by an Opus session and 1 by a Fable session (lk-c0f6f808, a P2 record passed only by Fable before the owner's instruction). 147 digest-bound second opinions were added, listed per session in [factory-pilot-2026-12-10.md](../../research-results/factory-pilot-2026-12-10.md). Two ready records (lk-18eb0da5 and lk-a75aba77) got no formal review, because no passing session stated that it had checked applicability. Records that were formally reviewed and left unchanged keep their earlier review.

## Defects found

**30 of the 100 records** had at least one CRITICAL or MAJOR finding in the initial review; **31** got a disposition other than PASS from at least one reviewer.

CRITICAL and MAJOR findings in the initial review, 51 in total (1 CRITICAL):

| Code | Count | Typical case |
|---|---:|---|
| CURRENCY | 10 | Version or repeal not stated; lk-0f34bbf3 described a Brussels electricity regulation repealed on 1 April 2024 as current (the CRITICAL finding). |
| EXCEPTIONS | 10 | Statutory exception or relief left out, such as the private-purpose exception for RSVZ withholding and art. 29 relief. |
| ATOMICITY | 7 | Compound records such as the tank inspection rules, the RSVZ start and the declaration of works. |
| SCOPE | 5 | VLAREBO annex I limited by art. 21; LPG filling centres. |
| CONDITIONS | 5 | Cumulative versus alternative conditions; PC 124 arts. 36 and 38. |
| AUTHORITY | 4 | Guidance stated as law: RSZ FAQ wording for the RSVZ scope and the PC 124 debtor test. |
| QUANTITY | 3 | Rates and thresholds: art. 154bis rate, art. 95² amount, fine amounts. |
| LOGIC, GRAPH | 2 each | |
| ACTOR, EVIDENCE, MODALITY | 1 each | |

Root causes the reviewers assigned to these: missing context 15, stale version 9, guidance treated as law 8, compound record 7, misread text 4, overgeneralised 3, extraction 2, other 3.

**Corrections:** 64 CORRECT dispositions by improvers on 59 distinct sample IDs, plus 6 splits (17 successors), 2 merges into existing records, 1 supersession and 1 HISTORICAL marking. Improvers recorded 3 CONFLICT dispositions where a law text and official guidance disagree. They were not asked to tag stale notes separately from substantive corrections, so that split is **unknown**. The final reviewers did report several stale limitations, such as "not archived", "not read" and "reviewed by Fable against the saved texts".

**Defects the protocol's named cases caught.** Both families independently found the "up to 50%" versus "by 50%" error on art. 29 relief in lk-b449c4a0. The improver had introduced it in round 1 from the Dutch wording; the archived French text settles it. The same error was then corrected in lk-d82a33bc, outside the sample. Both families also independently found that the employment A improver had marked a MAJOR finding resolved without carrying arts. 36 and 38 of PC 124 agreement 78810 into the merged record.

**Open findings now.** No CRITICAL or MAJOR finding is open on any current revision of an ACTIVE record. Open MAJOR findings remain only on the 8 replaced originals, whose successors carry the corrections. MINOR findings remain open and are listed per item in the final results.

## Reviewer agreement before discussion

On the 70 P0 records, the two initial readings of the same revision gave:
- **54** the same disposition;
- **11** PASS against a non-PASS;
- **10** where one family raised a CRITICAL or MAJOR finding and the other raised none.

Neither family was consistently stricter. Opus alone raised material findings on the PC 124 working-time and safety records in employment B. Fable alone proposed the structural changes in withholding A (a supersession, a merge and a split). In attendance B, each family found MAJOR findings the other missed.

Of the P0 revisions that are current now, 50 were final-reviewed by both families, and all 50 got PASS from both. Where a final review found an open MAJOR (lk-b449c4a0, lk-27b5c5f7), both families found it independently. There was one disagreement on severity: Opus graded the EUR 7,143 VAT-basis point on lk-3a795633 MAJOR and Fable MINOR. On lk-222ce3e8 there was a disposition disagreement: Opus gave CONFLICT because the open-question register had no row, and Fable gave PASS. Round 2 added the register row.

## Registers

Two rows were added to the conflict table of [Q-e694eb3e](../../../open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d):
- **Row 62:** the RSVZ withholding scope for ready-mixed concrete. By law it is included; the RSZ FAQ says immovable works only.
- **Row 63:** the PC 124 debtor test. Art. 30bis § 3/1 differs from the "and/or" listing in RSZ guidance. This row is documentation only.

Under D-047877e9, the default is the legal instrument and the company's administrator settles. No register entry was renumbered.

These follow-ups were reported but not changed, because the records or entries are outside the sample:
- The title of lk-67bbe499 still uses the narrower "immovable works" wording.
- The VLAREBO sibling lk-7016b71a-…0108 probably needs the same art. 21 scope conditions.
- A limitation in lk-d47495fe still quotes the old "up to 50 percent" wording of lk-d82a33bc.
- lk-5c0e2bc1 and lk-f682adab have doubtful regulatory-register links.
- Any register entry that still lists the split record lk-09f4cb19 should name its successors.

## Missing legal texts

The reviewers listed every text they could not read in each result item's `unreadSources`: 195 distinct entries in initial reviews and 267 in final reviews. Recurring texts that are not archived:
- the Belgian Official Gazette texts of several royal decrees, including those of 2024 on prevention services and the decree making PC 124 agreement 78810 generally binding;
- art. 51 of the Recovery Code;
- the Act of 31 July 2023;
- any instrument for the 1 April 2027 start date that RSZ guidance gives, against 1 January 2027 in the royal decree of 16 September 2026 (Q-a3193671);
- the successor of the Brussels electricity technical regulation approved by Brugel decision 259;
- the VLAREM I classification list as in force on 31 May 2015;
- the French texts of the royal decree of 11 February 2014.

These limit what the records may claim. They are recorded as limitations, never inferred.

## Effort and timing

- **Agent wall time** was not measured by the tooling. The sessions' self-reported `effort.wallSeconds` add up to 16,040 s over the 38 results that report it. At least one of these values was implausible, so treat them as indicative.
- **Durations the orchestrator observed** from agent completion records (incomplete):
  - initial reviews: unknown;
  - round-1 improvements: about 570 to 910 s each (6 of 9 observed);
  - round-1 final reviews: about 180 to 420 s each (15 of 15);
  - round-2 improvements: about 255 to 335 s each;
  - round-2 final reviews: about 95 to 235 s each.
- **Token counts** are not in the result files, so they are unknown for the pilot as a whole.
- **CI and tooling timings** on this branch (6,147 propositions):
  - `legal-review.py check`: 16.6 s (70.5 s at baseline, before the cache);
  - `legal-factory.py metrics`: 0.9 s;
  - `legal-pilot.py reconcile`: 0.9 s;
  - `legal-pilot.py select --check`: 3.1 s;
  - the five synthetic factory test scripts: under 0.4 s each.

## Gate evaluation

| Gate requirement | Result |
|---|---|
| All 100 IDs traceable, blocked included | Met: 100 of 100, 0 blocked |
| Ready records pass exact evidence, graph and revision-bound review checks | Met: `legal-review.py check` passes; graph check has 0 errors; readiness is computed from digest-bound results |
| No unresolved CRITICAL or MAJOR on ready records | Met |
| Every P0 ready record has independent Opus and Fable agreement on its final revision | Met for the 59 P0 records and successors declared ready. **Not met for 6 corrected P0 records**: they lack Fable, which may no longer be used |
| Blocked fraction, omissions and cost reported | Reported above; effort only partly measured |

## Recommendation: adjust, then proceed in small P0 packages

1. **The P0 gate needs an owner decision.** As written, it requires Fable, which the owner has asked not to be used. Possible ways forward:
   - authorize another independent reviewer family;
   - have a human reviewer confirm the second reading;
   - accept two separate Opus sessions for P0, with the gate's wording changed in an ADR amendment.

   Until then, corrected P0 records stop at "Opus passed, second family pending". The process does not stop there.
2. **A single reviewer misses material defects.** In 10 of 70 dual readings, one family found a material defect the other missed. So single-reviewer P1 to P3 packages will let some defects through. Proposal: a second reviewer for P1, and a 10% audit sample for P2 and P3.
3. **Improvers need tighter rules.** The improvement brief should require them:
   - not to edit records that both reviewers passed, unless a finding requires it;
   - not to mark a finding RESOLVED without the quote that resolves it;
   - to tag stale-note fixes separately.

   This pilot had one over-edited P0 package (employment B), one finding marked resolved without the fix, and one "up to 50%" error introduced by an improver.
4. **Measure effort in the orchestration**, not from the sessions' own reports. Add tokens and wall time per run to the run log.
5. **Keep the deterministic gate.** Digest-bound readiness caught every case where a reviewed revision changed. Restoring the dual-reviewed revision of lk-d22cf733 showed that a pass binds a revision, not a record.

Rollout (LR5) is **not started**. It needs the owner's decision on point 1. The other points are adjustments to briefs and tooling that can be made before the first LR5 package.

## Addendum: outstanding P0 outcomes under policy 2.0.0 (LR5)

The owner accepted the pilot and stopped Fable. The seven P0 revisions that lacked a second family (the six above and lk-d82a33bc) were evaluated under [policy 2.0.0](../policy/review-policy-2.0.0.json), which needs two independent Opus sessions. A blind Opus session (`run-lr5-opus-pilot-03eea138`) reviewed them without seeing other conclusions:

- **lk-79d6267b and lk-d82a33bc** passed. With the earlier Opus pass on the same revision they now meet the P0 gate. Blindness is counted pairwise: the earlier session finished before the blind one started.
- **Five records** had an open MAJOR finding that the earlier Opus pass had missed:
  - lk-b449c4a0: two liabilities in one record;
  - lk-a256f07f: the § 9 prior-notification carve-out;
  - lk-222ce3e8: the security and meat sectors rested on guidance although the 2007 royal decree is archived;
  - lk-3a795633: art. 55 § 5 steps missing;
  - lk-27b5c5f7: manual workers only.

  A Sonnet improver verified and corrected each one. lk-b449c4a0 was split into lk-3dcb2224 and lk-7368c528. The corrected revisions await two new blind Opus passes.

The out-of-sample follow-ups were improved in package `lp-4e84e5bd`:
- lk-67bbe499's title now gives the reading of the law;
- lk-7016b71a-…0108 got the art. 21 scope;
- lk-d47495fe's stale "up to 50 percent" note was fixed;
- doubtful register links were removed from lk-5c0e2bc1 and lk-f682adab.

Two blind Opus sessions then passed four of them, which meets the P0 gate. On lk-67bbe499 they disagreed on severity: one rated the start date of 30 October 2026, which rests on guidance alone, MAJOR and the other MINOR. That date is *unknown* in Q-e694eb3e row 4, so it is being corrected rather than settled by vote.

Reconciliation now ([reconcile.json](reconcile.json)):

| Outcome | Records |
|---|---:|
| Ready | 87 |
| Replaced, every successor ready | 7 |
| Replaced, some successor pending | 3 |
| Pending review of a corrected revision | 2 |
| Historical | 1 |

**Lesson for LR5.** A single Opus pass missed a material defect on five of seven P0 records here, and on one record of the first LR5 package. P0 keeps two blind sessions.

### Update: corrected revisions and arbitration

- **Round 4.** A new blind Opus pair passed the corrected revisions of lk-a256f07f, lk-222ce3e8, lk-3a795633 and lk-27b5c5f7, and both parts of the split of lk-b449c4a0 (lk-3dcb2224 and lk-7368c528).
- **lk-67bbe499, arbitration.** An independent Opus session went back to the law. Art. 77 of the Programme Act of 22 December 2023 puts the chapter that inserts art. 15/1 in royal decree no. 38 in force on a date the King sets, "en uiterlijk op 1 juli 2024". No commencement decree is archived. The arbitrator did not settle by vote: it corrected the record and changed the default in [Q-e694eb3e](../../../open-questions-details.md) row 4 from *unknown* to 1 July 2024. That is the latest date the law allows, so it is the value of a legal instrument in force (D-047877e9). The guidance date of 30 October 2026 stays as the other reading, and the company may still set its own value.
- **Final pair.** A last blind Opus pair passed lk-67bbe499, lk-7368c528 and lk-3dcb2224 (whose dependency on lk-7368c528 changed). The same pair passed the LR5 records lk-3a60caae and lk-af846e3c, which now cite the EUR 500,000 threshold of Welfare Act art. 31bis § 2. The pair left two MINOR findings open:
  - Programme Act 2026 art. 127 changes Welfare Act art. 31sexies from 1 January 2027: registration at every arrival and departure, and a personal registration means. The archived consolidation does not show this change yet.
  - On art. 30bis § 1, 3°, lk-7368c528 should cite this definition: a subcontractor is a contractor towards its own subcontractors.

Every outstanding P0 outcome of the pilot is now settled under policy 2.0.0. The reconciliation ([reconcile.json](reconcile.json)) now reads:

| Outcome | Records |
|---|---:|
| Ready | 89 |
| Replaced, every successor ready | 10 |
| Historical | 1 |
| Pending, blocked or open finding | 0 |

Across the corpus, 136 records are factory-ready.
