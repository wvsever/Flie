# Independent proposition follow-up — 11 December 2026

[Back to review index](README.md) · [Improver brief](briefs/improver.md)

Status: targeted JSON corrections applied in this PR by GPT-6.2 on owner request; independent final review and CI pending. Not a factory result, attestation, or readiness decision. Snapshot: `d3ae8d13720da101ef630f43908a656a9d87c664`. The following findings were identified by inspecting the JSON and its embedded evidence; the complete original sources, source hashes and current legal force have not been independently revalidated here. Severity is provisional and must be reconciled with the review protocol. An existing limitation is not by itself a semantic defect.

## Original findings and acceptance cases

Reconcile these full IDs with the live ledger and the current digest. If already claimed, give the findings to the existing exclusive owner; otherwise queue them as targeted follow-ups. Never overwrite another session's result or apply a stale correction. Do not assign new IDs unless a justified split or successor is required. Preserve evidence, register links and historical opinions. Use the existing IMPROVEMENT result chain and final-review gate, not a synthetic Opus/Fable result.

### 1. VLAREL air-conditioning expert

[lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f](../propositions/lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f.json)

- TIME / MAJOR, `/conditions/1/text`, e4: "If the certificate is more than five years older than the exam date" compares two dates incorrectly. Proposed replacement: "If more than five years have elapsed since the date of passing the examination, the person must provide proof of having completed the refresher training and passed its associated examination." Check art. 13/1 in context before applying. Do not conflate this with separate periodic training duties.
- TIME / MAJOR, e1/e5/e10/e11/e13/e14: the quoted Article 6 version ended 10 December; the record lists successor passages only in prose. Read and verify the cited successor passages, use the appropriate version-bound evidence and retain historical validity per ADR 0058. Do not imply that wording continuity proves current applicability.
- ATOMICITY / review: recognition, refresher and supervision fee have distinct triggers. Split only if separate retrieval or differing legal periods require it; otherwise make the triggers explicit. The EUR 25 is a base amount, not the current indexed amount.
- Tests: exactly 70 kW vs above; five-year boundary measured from exam; notification not yet made; general recognition conditions unmet; annual fee beginning the following year; unknown indexed fee; dates 10/11 December 2026 and 1 January 2027.

### 2. Book IX product and service safety

[lk-0002198c-1858-4b39-aae4-e1b225b203d6](../propositions/lk-0002198c-1858-4b39-aae4-e1b225b203d6.json)

- SCOPE / MAJOR (also raised in the cost trial), `/actor`, `/action`, `/conditions/0`: the combined Belgian producer/distributor action and EU consumer-product condition could be read as if the latter qualifies every duty. Verify Book IX arts. I.10 and IX.8, GPSR scope and sector-specific exclusions, and any Belgian alignment legislation. Preserve the existing uncertainty; do not conclude that all professional-only products or services are automatically covered.
- LOGIC / review, `/exceptions/0`, e9: the warning does not release the producer from other duties; this is a non-exemption, not an exception. Move it into an appropriately scoped condition or action.
- Prefer actor-specific propositions if the legal applicability differs (producer/service provider, distributor, EU manufacturer and EU distributor); do not mechanically split every sentence. Keep the existing improved e19–e21 claims. The snapshot has `review: null`; no prior opinion approves this revision.
- Tests: service only; consumer product; professional-use product that might reach consumers; distributor has constructive knowledge; warning issued but other duties unmet; justified omission of marking.

### 3. Periodic health assessment

[lk-000ce0a7-da59-44f1-bef6-44afa214abb7](../propositions/lk-000ce0a7-da59-44f1-bef6-44afa214abb7.json)

- EVIDENCE / review, `/timing/0`: e7 supports global reporting but the quoted fragment does not show the claimed annual minimum; e8 supports the amendment date, not the reporting interval. Obtain exact surrounding wording for the frequency, verify the full list of measures, and fix any incomplete quote caused by the extraction corruption. Do not edit source bytes or guess missing characters.
- COMPLETENESS / review: Annex I.4-5 was explicitly unread, so the existing principle can remain bounded research; create linked research on the actual risk-specific table, including additional medical acts, if available. No invented due dates.
- ACTOR / review: distinguish employer responsibilities from the physician's discretion, signed decision and reporting, and the medical inspector's power. Clarify that highest frequency means shortest assessment interval.
- Tests: overlapping risks with different intervals; physician changes interval; unknown risk/frequency; no assumed annual worker examination merely because global reporting is annual.

### 4. RVA temporary unemployment — ASR scenario 2

[lk-0039a617-357b-4042-8062-0cc9b51403fe](../propositions/lk-0039a617-357b-4042-8062-0cc9b51403fe.json)

- LOGIC / MAJOR, `/conditions/0`, e2–e5: explicitly state alternatives, not cumulative requirements. Proposed replacement: "According to the archived RVA E21 instruction, a benefit application (and thus scenario 2) is required in any of the following situations: the worker's first temporary unemployment in the undertaking; renewed temporary unemployment after at least 36 months' interruption of benefits; renewed temporary unemployment after a contractual working-regime change (Q or S); or the first temporary unemployment after 30 September (for possible annual reassessment)." Check current guidance and surrounding text.
- ACTOR / review: the worker's contact with the payment institution is a separate action, not an employer precondition. The agency, not the user company, files for agency workers.
- TIME / review: leave the general benefit-application deadline unknown until the applicable primary legal text has been read. The 16 June / 31 August example is not a general deadline; do not extrapolate from the impossible 31 September example noted in the existing limitation. Distinguish application deadline from employer ASR timing.
- Tests: each trigger individually; none; exactly 36 months; Q/S change; agency worker; missing information; first unemployment after 30 September.

### 5. RSVZ social debts check

[lk-00229757-866c-4d48-a32f-7686e41437c6](../propositions/lk-00229757-866c-4d48-a32f-7686e41437c6.json)

- No new material interpretation defect established from the quoted § 5. Preserve entitlement vs obligation and the § 7 private-purpose exclusion. The check is not the payment-time withholding obligation.
- TIME / applicability follow-up: reconcile commencement of actual withholding and the official database/service with the existing open-question register; avoid duplicating already tracked missing sources. Do not infer operative withholding from the amendment's publication or the commencement of § 5. Verify the official service contract before implementation.
- Tests: private natural-person principal; covered business; check failure/unknown; check at payment vs earlier check. No compliance confirmation from a failed request.

### 6. Brussels LEZ compulsory diversion

[lk-00302ab6-fac6-4326-bea6-f519b56d7678](../propositions/lk-00302ab6-fac6-4326-bea6-f519b56d7678.json)

- No new material interpretation defect established from e3/e4. The legal consequence is no administrative fine for the vehicle due to the compulsory diversion, not general access permission.
- TIME / applicability follow-up: verify amendments after the 9 July 2026 consolidation. Retain the distinction between consolidation date and legal application; if actor wording needs adjustment, identify the vehicle as the object of the consequence rather than inventing the party liable for a fine.
- Tests: authority-imposed compulsory through diversion; voluntary shortcut; site destination inside the zone; causation unknown.

### 7. REACH downstream-user assessment

[lk-00105970-1905-4e15-979b-9894e588b6ca](../propositions/lk-00105970-1905-4e15-979b-9894e588b6ca.json)

- No new material interpretation defect established from e1. The Annex XII proposition is bounded by the chemical safety report context already stated in the limitations.
- DEPENDENCY follow-up: find the existing Article 37(4) proposition(s) and verify report triggers/exemptions and the appropriate relationship before adding a typed DEPENDS_ON edge. If no suitable target exists, research it or retain the unresolved reference; do not guess an ID. Check Article 38 separately where relevant.
- Tests: report required and information insufficient; sufficient information; report not required; applicability unknown. Do not generalize to all chemical users.

## Completion evidence

For each item, report corrected / dismissed with reason / bounded / blocked and exact evidence. For an edit, migrate through the existing 1.2.0 tooling, preserve opinions, clear stale formal review, record actual input/output digests in an append-only improvement result and requeue the final digest. Check source/graph/format/guard using the current documented commands. Run the existing deterministic CI and report actual outcomes. Keep independent gate review separate from this follow-up and from the improver. Do not implement executable compliance rules.

## Result-file isolation

The [cost trial](cost-trial-2026-12-11.md#incident) recorded a review result overwrite. The updated reviewer and improver briefs require exclusive session-specific paths and a create-only final publication. The cause of the earlier incident remains unknown; this procedure reduces collision risk but does not prove past blindness or provide OS-level isolation.

## Applied changes

All seven records were originally edited on this PR. At reconciliation with main, the newer product-safety and REACH revisions and their existing improvement record were retained; this PR publishes the five remaining corrections. Stale formal reviews were cleared and second opinions preserved. The improvement result is [`lp-de3a7d0375910fe3e56b6541`](results/lp-de3a7d0375910fe3e56b6541-IMPROVEMENT-run-gpt62-followup-2026-12-11-reconciled.json). The protocol now accepts `GPT-6.2` as an improver identity only: qualifying reviewer families, formal research review authorization, readiness policy and independence checks are unchanged. Existing review digests were checked before changes. Local Python/Prettier checks could not run because the checkout is inaccessible in this environment. Full source and current applicability gaps remain bounded; no executable rules or final approvals were added. Re-run the existing evidence, graph, result-schema and guard checks and obtain independent final reviews. The proposition navigation index is a generated snapshot and must be regenerated by the existing navindex tool when publishing a refreshed snapshot.

Reconciliation: retain the main versions of the two overlapping propositions, including their more complete evidence. See [owner-directed improvement](owner-direct-2026-12-11.md). Retain main's exclusive publication implementation and canonical GPT-6.2 identity. No stale draft overwrites were made.
