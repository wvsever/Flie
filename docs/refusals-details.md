# Refusal details

[Back to the refusal index](refusals.md)

This register records product or architecture proposals already ruled out by the project direction. Scheduled extensions and unanswered questions keep their own status in the roadmap.

A maintainer can reopen a proposal when its underlying requirement or evidence changes. Link the proposed decision and preserve the previous rationale.

## F-R-43e6a2a6-2e3a-4e9e-aaef-55ff9eb574f3

**Mandatory check-in prerequisites**

**Declined approach** — Require a QR scan, phone location or scheduled assignment before recording internal hours

**Reason and supported behaviour** — A dead camera, denied permission or last-minute site change must allow an employee to start. Offer manual or site-pending entry.

**Basis** — [Field specification](functional-specification.md)

## F-R-5b2da658-7dda-4f4a-afd8-fef1a951e39b

**Continuous phone tracking**

**Declined approach** — Track employee phone locations continuously

**Reason and supported behaviour** — One foreground location request can rank nearby sites locally. The feature needs no stored movement history.

**Basis** — [Security policy](../SECURITY.md)

## F-R-f274108b-80fb-4e9f-9cc9-f7cbd98dcdae

**Unconfirmed statutory filings**

**Declined approach** — Treat an offline clock-in or planned shift as a successful official filing

**Reason and supported behaviour** — Only an authoritative acknowledgement can confirm registration. Keep internal hours and government outcomes separate.

**Basis** — [Belgian adapters](belgium.md)

## F-R-734acbab-7771-47df-9be0-76a1164aaaa8

**Real data in public examples**

**Declined approach** — Use customer records, real employee identities or deployment secrets as public examples

**Reason and supported behaviour** — Synthetic fixtures let contributors reproduce behaviour while protecting company information.

**Basis** — [Contribution guide](../CONTRIBUTING.md)

## F-R-1f32ef76-0932-40a6-9b5c-636f3816dca0

**Project-run hosting and support**

**Declined approach** — The project or its maintainers host Flie for other companies, operate a shared multi-company service, build multi-tenancy into the application or provide support and service levels

**Reason and supported behaviour** — The maintainers take no responsibility for another company's data, availability or recovery. Each company installs Flie in its own cloud account with an AI agent and the [company deployment guide](company-deployment.md). The licence lets a third party host or support Flie under its own name and responsibility.

**Basis** — [D-d0555bad-2a45-42ee-bc59-d490abe2aae3](decisions-details.md#d-d0555bad-2a45-42ee-bc59-d490abe2aae3)

## F-R-679dc0d4-4ad2-43fd-9490-4c551c17fbbb

**Autonomous statutory decisions and payments (proposed guardrail)**

**Status** — Proposed extension of existing statutory refusal. Refuse LLM-generated official filings, guessed legal outcomes, bank transfers, worker-control-card submission on another's behalf and treating silence, timeout or stale status as approval. Use deterministic reviewed rules, explicit authorised action, official acknowledgement and payment instructions for review.

## F-R-71b11e53-853a-41ad-a2d4-ddab510b5263

**Unnecessary sensitive dossier and mandatory internal clock restrictions (proposed guardrail)**

**Status** — Proposed extension. No medical diagnoses, wholesale identity-document collection, continuous tracking or blocking internal hours because a regulatory document is missing. Store only necessary evidence, show exceptions, and enforce actor/eligibility requirements on official actions separately.

## F-R-9723d977-eaa9-48cd-ac40-993370b865e4

**Isolated reviewer workspaces and database cloning**

**Declined approach** — Private company per reviewer, tenant IDs, workspace overlays, D1 copies or personal reset endpoints.

**Status** — Declined by owner, 30 November 2026. One shared synthetic company, independent reviewer sessions and selection of active fictional personas. Shared edits and nightly reset are accepted. Preserve one company per installation and free-tier footprint. See [D-9b53b3a2-c4ac-4e06-9585-0b19631090b1](decisions-details.md#d-9b53b3a2-c4ac-4e06-9585-0b19631090b1).
