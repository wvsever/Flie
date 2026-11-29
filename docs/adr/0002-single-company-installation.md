# ADR 0002 — Single-company installation

Status: accepted by the project owner, 29 November 2026. Register entry: [D-881450cd-dafb-48d8-93c5-4e113c36df12](../decisions-details.md#d-881450cd-dafb-48d8-93c5-4e113c36df12).

## Context

The baseline architecture described a multi-tenant application: every table carried a tenant identifier, users held memberships in several organisations, and cross-tenant isolation tests gated each release. The project has since decided that each company deploys Flie into its own cloud account and that the project hosts nothing. No shared multi-company installation is planned.

## Decision

An installation serves exactly one company. The application has no tenant identifier, no organisation selection and no memberships across organisations. Company name, branding, locale and timezone are installation settings. A user account belongs to the installation and carries one role.

Isolation between companies is provided by separate deployments, databases, buckets, identity configuration and origins. Inside an installation, the server authorises every request by role, assigned sites and record ownership.

A group with several legal entities runs one installation per entity. Employing organisations such as subcontractors remain records inside the company's installation and convey no access.

## Consequences

- The schema, queries, object keys and idempotency scope lose the tenant dimension. Tests cover role, assigned-site and own-record boundaries instead of cross-tenant identifiers.
- Local drafts are bound to the signed-in account. The installation's origin separates them from any other installation.
- A person who works for two companies uses two installations and two sign-ins.
- Switching between legal entities inside one application is not offered.
- Hosting several companies in one installation later would need a new ADR and a data migration.
