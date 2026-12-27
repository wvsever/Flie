# ADR 0084 — References to the company's prevention documents

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it holds company references, no personal data, and blocks nothing. The owner accepted the ticket on 5 December 2026. Register entry: [D-faa90762-5e83-4ffb-aeb1-3179daf410d7](../decisions-details.md#d-faa90762-5e83-4ffb-aeb1-3179daf410d7). Built locally with synthetic data; nothing is deployed.

## Context

[BC37](../belgian-construction-plan.md#ticket-bc37) asks for the company's prevention documents as references with dates, so that an inspection dossier can later list them. The Code of well-being at work asks an employer for a written global prevention plan for five years (art. I.2-8) and a yearly action plan (art. I.2-9); a company that uses an external prevention service uses one (art. II.3-2).

## Decision

- **Three kinds** (`prevention_documents`, migration 0118) under **Settings → Prevention documents**, for administrators: the global prevention plan, the yearly action plan and the external prevention service.
- **A reference and days, never a copy.** The external service is named as an organisation; no prevention adviser or other person is recorded.
- **The last day is proposed**, five years or one year from the first day, and can be changed. An affiliation can be open-ended.
- **Where each kind stands:** not recorded, current, ends soon, ended or not started. "Ends soon" starts 90 days before the last day, which is Flie's choice, and goes when the next document follows on without a gap. The page never says "missing".
- **The Committee's draft.** When the yearly plan ends soon, the page names the day by which a Committee, if there is one, receives the next draft (art. I.2-10).
- **Correcting** is removing and recording again. The audit names the kind and first day only.

## Consequences

A site's inspection dossier for the well-being inspection lists the plans and the external service of its period, or says that none is recorded ([ADR 0110](0110-inspection-dossier.md)).

**Reminder, added 27 December 2026:** the administrators' Overview and the weekly office e-mail count the kinds that end within 90 days without a next document, or that ended. A kind that was never recorded is not counted, as Flie does not know whether the company has one elsewhere. The count is one shared statement; a test compares it with the page's own rule. Counts only, no migration and no new choice. Evidence: [EV-6d1f3b88-90c2-4e7a-b5d4-2c8e71fa3069](../evidence/ev-6d1f3b88-90c2-4e7a-b5d4-2c8e71fa3069.md).

Whether a second external service is needed in another federated entity (art. II.3-2) is not judged; the office can record two with different first days.

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Uploading the plans.** They can hold health and incident details, which Flie must not keep.
- **Using the subcontractor dossier.** It is about other companies and their workers.
