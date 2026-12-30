# ADR 0216 — What is still open before a project or site is archived

Status: accepted by the agent on 30 December 2026, for [BC40](../belgian-construction/bc40.md). Built locally with synthetic data; nothing is deployed.

## Context

One press on **Archive** put a project or site away. Its sites then leave the lists and reminders, such as the open snags of all sites, and the records can later go under the company's period for ended records ([ADR 0012](0012-record-retention.md)). Nothing said that an order, a hired machine or a draft invoice was still open there.

## Decision

- **Archive looks first.** With nothing open the project or site is archived at once, as before. Otherwise the page names what is open and asks to cancel or to archive anyway.
- **What is counted:** work orders and snags not accepted, requests for material without an answer, orders not closed, tools and hired machines still recorded there, and expense receipts waiting for a decision. For a project, over its active sites, also those sites themselves, draft invoices, and amounts held back or guarantees not released.
- **Nothing is refused,** and when Flie could not look it says so and still lets the office go on. The routes that archive are unchanged, so an older page works as before.
- **Counts only,** from `GET /projects/{id}/open-ends` and `GET /worksites/{id}/open-ends`, for administrators. No migration, no personal data and no company choice.
- **Left out:** unpaid invoices, because **Paid and late invoices** follows them whether the project is archived or not.

## Alternatives considered

- **Refusing to archive.** Rejected: an old project with one forgotten snag could never be closed.
- **A page of its own per project.** Rejected: nobody opens it at the moment it matters.

## Consequences

The office can still archive with things open. The Dutch and French texts need a native speaker's review.

Evidence: [EV-cf4cda65-8fda-40af-a528-d718545f8dc6](../evidence/ev-cf4cda65-8fda-40af-a528-d718545f8dc6.md).
