# Independent semantic mapping receipts

Research-side evaluation only. ADR 0025 remains the separate runtime authorization
gate. These operations do not change production rules, publish compliance claims,
or authorize government filings.

1. Run `mapping.discover` with an explicit asOf date. The hosted Factory returns
   candidate counts, distinct blocker counts and bounded exact proposition/assessment
   bindings. No candidate is an approval.
2. An author reads the full authoritative context, writes a mapping in the existing
   closed applicability DSL and sends `mapping.prepare` with asOf and mapping. Retain
   the immutable response request ID and proposal digest. No automatic translation.
3. A different eligible reviewer reads the immutable proposal, source provisions,
   exceptions, dependencies and dates, and obtains a normal exclusive REVIEWER claim
   for exactly that proposition. Independently verify semantic equivalence, not just
   legal correctness. If any element is uncertain, do not approve.
4. In the fenced result, only if independently verified, add one OTHER check with
   command `semantic-mapping:<proposalDigest>`, result PASS, and JSON detail containing
   nonempty reasoning for actor, jurisdiction, conditions, exceptions, transition,
   modality, action, timing, evidence, dependencies and validity. The result must
   explicitly confirm applicability, read all mapped passages and bind the dependencies.
   Publish and synchronize through the ordinary Factory result lifecycle.
5. The same reviewer calls `mapping.verify` with proposalRequestId,
   verificationSubmissionId and asOf. The executor authenticates the accepted fenced
   result, exact main-tree publication, author/reviewer independence, timing, digest,
   policy, current evidence and history. It stores a content-bound receipt in the
   immutable Factory response store, not an unreviewed editable catalogue.
6. Call `mapping.evaluate` with verificationRequestId, asOf and scenario facts.
   The executor re-authenticates the receipt and recomputes eligibility on current
   evidence (including temporal and reconciliation publication authentication).
   Unavailable, stale or conflicting input yields UNKNOWN. The result traces the
   exact proposition, assessment, review, source and dependency digests.

This is not a new authorization for live compliance or an independent legal conclusion.
The original local catalogue stays unchanged. No mapping is approved by this implementation.
