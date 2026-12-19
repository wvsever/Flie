# Deterministic applicability kernel

This is a read-only Factory engineering slice, not a new runtime compliance rule catalogue.
ADR 0061 and ADR 0025 remain controlling. Research retrieval ACTIONABLE is necessary, never sufficient.

The kernel supports typed scalar facts (text, boolean, integer in explicit units and ISO calendar dates), conjunction,
disjunction, negation, comparisons, explicit exceptions and half-open reviewed validity intervals. Employment,
subcontracting, jurisdiction, activity and transition facts are explicit keys; no implicit defaults or narrative parsing.
Deadlines use independently reviewed calendar-day offsets from a recorded event; business-day and complex statutory
calculations are unsupported and require a separately reviewed extension. A missing required fact yields UNKNOWN.
A known false conjunction can establish non-applicability even when another fact is unknown; no result establishes compliance.
Permissions and exemptions are distinct legal effects, not automatic overrides of unrelated obligations.

The public entry point only reads the in-code authorized catalogue, which is deliberately empty. Before adding an entry,
obtain owner authorization under ADR 0025 and an independent semantic-equivalence review of the entire rule, including
units, actors, exceptions, transitional boundaries and dependencies. Record the review and exact rule digest in the
authorizing change; this change does not authorize or authenticate such future entries. Do not copy fixture rules into it.
The existing quality projection and retrieval gate must pass at the requested date, with independently accepted
assessment IDs, exact evidence passage references, unchanged proposition/corpus/source registry/policy bindings and
no unclosed material finding observations. Whole-corpus invalidation is deliberately conservative; narrower reuse needs
separately verified dependency coverage. Rule results retain their binding, trace and exact rule digest.

Synthetic regression scenarios in the existing hosted retrieval suite exercise scope, thresholds, missing facts, exceptions,
dates, modalities, deadline computation and invalidated bindings. No new legal interpretation is asserted. No production
runtime, government filing, enforcement block, personal-data processing or existing approved compliance rule is changed.
