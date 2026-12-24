# Task-specific agent context

[Global instructions](../AGENTS.md) · [Full documentation directory](README.md) · [Detailed policy](agent-guidance.md)

## Two-tier policy

**Tier one** is the root agent instructions and this routing page. Read them at session start. Choose the smallest matching task route below. A task spanning roles may use multiple routes, but unrelated routes are not required. These two pages each have an 8,000 UTF-16 code-unit limit enforced by the documentation check; this is a deterministic size proxy, not measured model tokens.

**Tier two** is all detailed documentation, implementation tickets, architecture decisions, legal sources and generated reports. Keep existing owning paths and heading anchors stable. Search or locate headings, read bounded line ranges, and expand only when the task needs the detail. For a relevant policy, read the whole applicable section; for legal evidence, read original provisions and sufficient surrounding context, definitions, exceptions, amendments and temporal evidence. Do not use summaries as substitutes for authoritative evidence.

Use the [bounded Markdown locator](context-index.md) to resolve exact ticket, heading, decision or operation line ranges. Pages named *history* hold superseded notes and dated evidence; open one only for a specific past fact.

**Scope every search.** Most of this repository is legal text and review records, and one unscoped search can return 100,000 characters. Search the owning directory first, and list matching files before showing lines. For application and CI work exclude `legal-sources/`, `docs/legal-knowledge/` and `database/seed/`, for example `git grep -l TERM -- ':!legal-sources' ':!docs/legal-knowledge' ':!database/seed'`. For legal work search by source, passage or proposition ID, or use the Factory's search operations; widen the search whenever completeness requires it.

Do not automatically load all of STATUS, ROADMAP, the implementation plan, decision details, schemas, raw legal archives, assessment history or CI logs. A link is a retrieval locator, not a mandatory full-file read. Use compact indexes and exact IDs, digests, commit SHAs, operation names, diagnostic codes or ticket anchors. Do not repeat unchanged outputs in the conversation. Preserve immutable records, legal safeguards, reviewer independence and required validation.

## Application development

- Select the assigned ticket in [the implementation plan](implementation-plan.md) or, if unassigned, consult [the roadmap](../ROADMAP.md) and current status in [STATUS](../STATUS.md). Read the relevant ticket only; each ticket has its own page, linked from the plan or, for a BC ticket, from [the BC queue](belgian-construction-plan.md).
- Read [detailed workflow](agent-guidance.md#workflow), [test expectations](agent-guidance.md#test-expectations) and affected architecture, security and feature sections via the [documentation directory](README.md).
- Read the applicable ADR, API contract, data model or deployment instructions when the change affects them. Update the owning documents and evidence as required.

## CI, merge queue and repository operations

- Read [merge queue](merge-queue.md), relevant [CI routing ADR](adr/0062-ci-routing-and-infrastructure-recovery.md) and [queue policy](agent-guidance.md#merge-queue).
- Inspect the assigned PR head, exact failed check, relevant workflow/script and bounded error excerpts. Prefer current state and changes over full repeated histories.
- Preserve required checks, independent review and Factory safeguards. Do not load the product backlog or legal archive unless the failure specifically requires them.

## Legal review and final-digest verification

- Read [ADR 0061](adr/0061-belgian-legal-knowledge-quality.md), applicable [quality dimensions](legal-knowledge/review/quality-dimensions.md) and [review protocol](legal-knowledge/review/review-protocol.md). Remote agents also read the relevant steps of [remote agent instructions](legal-knowledge/review/remote/agent-instructions.md).
- Discover the assigned package, current digest, active claims and outstanding findings using the supported Factory. Retrieve only the assigned records, original evidence and relevant dependencies.
- Verify independently. Read every material finding and the evidence necessary to resolve it. Structural checks do not replace semantic legal judgment.

## Legal remediation and temporal validity

- Use the legal review route for applicable quality and evidence requirements, plus the remediation or temporal sections of [the quality contract](legal-knowledge/review/quality-dimensions.md).
- Retrieve the current proposition, bound assessments, open material findings, applicable evidence versions and active claims. Preserve original findings and histories. Do not approve your own improvement.
- Publish through the supported lifecycle and hand off final digests to independent reviewers. Do not clear blockers without evidence.

## Legal source acquisition and dependency discovery

- Read the relevant section of [legal knowledge navigation](legal-knowledge/README.md), [source register](legal-sources.md) and [texts to download](texts-to-download.md).
- Retrieve matching source IDs, versions, acquisition blockers and affected proposition references. Check existing archive and index state before downloading.
- Preserve copyright, privacy, source identity, completeness, legal version and provenance. Acquisition or indexing alone does not establish legal correctness or acceptance.

## Factory engineering, LR7 audit and reconciliation

- Read [ADR 0061](adr/0061-belgian-legal-knowledge-quality.md), the relevant [quality contract](legal-knowledge/review/quality-dimensions.md) and operation sections in [remote execution](legal-knowledge/review/remote-execution.md). Consult [request schema](legal-knowledge/review/remote/request.schema.json) and [response schema](legal-knowledge/review/remote/response.schema.json) only for the relevant operation or shared envelope.
- Inspect the assigned implementation, tests, current reports, exact execution failures and required acceptance criteria. For a comprehensive audit, retrieve all evidence necessary to support the claimed coverage, but process it in bounded slices.
- Distinguish deterministic validation from independent semantic judgment. Never manufacture review attestations, approval or progress.

## Resume and publication

Before ending a batch, leave the durable state in existing repository mechanisms: assigned package or issue, exact base/digest, claim and fence where applicable, completed operation/request IDs, publication PR, unresolved blockers and next action. Reuse existing records on resume; do not duplicate legal evidence or create competing workflow state. Recheck current digests and live claims before publication. Keep the final report compact and honest.
