# Construction dispute prevention and management

Status: proposed research and product specification, 10 December 2026. No application functionality, legal certification or new legal blocking rule is delivered by this document. Start with [legal research](legal-knowledge/disputes/README.md) and [synthetic acceptance scenarios](legal-knowledge/disputes/scenarios.md). This is a parallel research track; existing delivery order remains unchanged pending prioritisation.

## Purpose and scope

Protect small Belgian construction companies from avoidable interruption, defects, unpaid work, liability and evidentiary loss. Cover prevention before quotation and mobilisation, complaint intake, investigation, negotiation, expert assessment, proceedings, corrective work and closure. Support B2B, B2C and neighbour disputes; do not assume the contractor is the owner, liable party or addressee of an order. Distinguish contractual, civil-property, administrative, safety, insurance and procedural questions.

### Core categories
| Category | Examples |
|---|---|
| Neighbour and property | Nuisance, privacy, boundaries, servitudes, encroachment, damage to adjacent buildings |
| Contract and scope | Changes, additional work, pricing, missing approval, subcontractor responsibility |
| Quality and acceptance | Defects, snag lists, provisional/final acceptance, warranties, structural liability |
| Payment | Disputed invoice, overdue payment, retention, debt recovery, insolvency |
| Delay and interruption | Access denied, weather, delayed suppliers, permit issues, judicial or administrative stop |
| Insurance and liability | Damage, coverage, notification, expert inspection, recourse |
| Resolution | Negotiation, conciliation, mediation, arbitration, court proceedings, expert findings |

## Proposed workflow

1. **Preflight:** collect scope, role, jurisdiction, applicable dates, permits, site conditions, contract version, neighbouring property risks and unknowns. Give preventive suggestions and identify required professional review; a permit does not prove civil-law compliance.
2. **Intake:** register a complaint, disputed amount, defect, incident, formal notice or alleged order. Distinguish allegation from verified fact. Record affected activities and parties, date received, source, requested remedy and uncertainty.
3. **Triage:** show urgency, safety risk, alleged or verified restrictions, insurance notice requirements and counsel referral. Do not equate reported order with an enforceable order. For an apparent stop, advise avoiding affected works and escalating promptly while scope is verified.
4. **Preserve evidence:** reference existing work orders, diary, photos, approved changes, plans, signatures, invoices and timestamps. Do not modify the original to fit the narrative. Separate event time, capture time, upload time and correction time; hash original bytes where available, without claiming a hash proves authenticity or a qualified timestamp.
5. **Analyse:** retrieve versioned propositions, underlying instruments and case law; keep facts, assumptions, competing readings and missing evidence distinct. Return source citations, conditions, exceptions, applicability, options and questions for counsel. No predicted litigation outcome.
6. **Resolve:** record proposed settlement, expert inspection, mediation or legal proceedings. Check the actual mechanism's competence, agreement and confidentiality; never send notices or initiate proceedings automatically.
7. **Resume/close:** document authorised scope, responsible reviewer, effective date and evidence of variation, discharge or other lawful basis; a permit, private agreement or design revision alone may not lift a judicial order. No automatic release based on a model output.

## Proposed data concepts (not a schema migration)

- DisputeCase: project/site, category, roles, allegations, verified facts, status, owner and scope.
- DisputeEvent: event kind, occurredAt, recordedAt, actor, provenance and superseding correction.
- EvidenceReference: existing record ID, version, original checksum if available, purpose, access scope and provenance.
- RestrictionRecord: type, alleged/verified status, instrument reference, addressees, affected activity/area, service date, operative wording, duration, exceptions and authorised reviewer.
- DeadlineCandidate: trigger, jurisdiction, source/version, method, due date if verified, timezone, uncertainty, review state and reminder.
- ResolutionOption: assumptions, costs, risks, legal dependencies, required professional approval and conditions for execution.
- ExposureEstimate: currency, interruption, remediation, financing, legal/expert costs, recoveries and conditional penalties. Separate actual incurred amounts, committed amounts and scenarios; avoid double counting.

Proposed lifecycle: reported, triaged, investigating, negotiating, formalProceedings, resolutionPending, resolved, closed, reopened. Restrictions and evidence status are orthogonal; a closed case does not release a restriction. No record deletion or legal hold design is approved here.

## Architecture and privacy gates

Use single-company installations; office/admin-first UI, simple worker experience. Reuse site diary, photos, work orders, materials, signatures, planning and compliance advice. Frontend calculations and previews; server validates access, record integrity, versions and audit events. Actual cases stay in the company's installation. Never submit case documents, addresses or identifiable facts to the public repository, demo or external model by default. Separate privileged/confidential material, preserve selective export and access logs, review data minimisation and retention before adding storage. A legal hold must reconcile preservation, lawful basis, erasure and retention; no indefinite retention by default. Do not assume communications with Flie are legally privileged.

Any ADR changing security, personal-data handling or legal blocking is proposed until owner approval under [AGENTS.md](../AGENTS.md). Existing timekeeping must remain available, including recording time spent securing a site or complying with an order. Design an explicit human-authorised operational restriction separate from statutory compliance inference; do not implement enforcement yet. No production deployment, external paid AI, external submissions or automated legal communications.

## Proposed delivery backlog

| Ticket | Priority | Deliverable | Exit gate |
|---|---|---|---|
| DSP-R1 | P0 research | Source inventory and acquisition, including Book 3 and procedure | Provenance, versions and privacy checks; missing texts explicit |
| DSP-R2 | P0 research | Review propositions for nuisance, remedies, contracts, evidence, judicial measures | Existing review factory gates; independent review; source anchors |
| DSP-R3 | P0 research | Synthetic retrieval/analysis benchmarks | All critical safety/unknown/role distinctions pass |
| DSP-P1 | P1 proposed | Office-side intake and timeline, no new enforcement | Approved architecture/privacy, RBAC and audit tests |
| DSP-P2 | P1 proposed | Evidence references, exports and preservation design | Privacy and retention gate; tamper/replay/access tests |
| DSP-P3 | P1 proposed | Source-backed advisory preflight and dispute triage | Reviewed knowledge, cited claims, abstention and escalation tests |
| DSP-P4 | P1 proposed | Restriction scope, deadline tracking and scenario costing | Explicit owner approval for any blocking or data-handling change |
| DSP-P5 | P2 proposed | Resolution workflow and authorised resumption | Human review evidence, no automatic legal release |

Do not mark tickets implemented from this specification. Before product adoption, register feature IDs and acceptance scenarios in the existing feature index/details and align implementation plan and roadmap with owner priorities. Keep local deterministic tests fast; no model calls in CI. Research priority is not a legal severity ranking.
