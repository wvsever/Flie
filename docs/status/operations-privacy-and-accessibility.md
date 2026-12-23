# Status: Operations, privacy and accessibility

[Back to the project status](../../STATUS.md)

- Operators have a [backup and restore runbook](../deployment.md#backup-and-restore), rehearsed locally on every check ([REL1](../implementation-plan.md#ticket-rel1)).
- An experimental [Node.js host](../node-host.md) runs the same app and API with a SQLite file and a private S3-compatible bucket, passes the same API conformance checks as Cloudflare and imports a Cloudflare backup with photo checksums verified ([REL2](../implementation-plan.md#ticket-rel2), first slice). It is proven locally only, against a test S3 server; it has no container, TLS setup, tested sign-in or backups yet.
- Administrators can export everything held about one person, described in the [personal data inventory](../privacy-inventory.md).
- Expired sessions and spent invitations are deleted nightly, and time records once an administrator chooses how many years to keep them. Past plans, accepted work orders and audit history each get a retention period the company chooses, and so do vehicle trips. Until a period is set, nothing of that kind is deleted. Under accepted work orders and photo retention, the settings page shows the periods read in Belgian tax and bookkeeping texts (seven years, counted to the end of a year; fifteen or twenty-five for documents on a building of the company's own), says that Flie does not know which records are such documents, and blocks nothing ([ADR 0012 amendment](../adr/0012-record-retention.md#proposed-amendment-the-periods-read-in-the-law-shown-next-to-each-setting-5-december-2026), accepted, built locally).
- Administrators can erase a former worker once nothing depends on them; their name becomes a neutral label.
- Every screen passes automated accessibility checks in English, Dutch and French, at 320 CSS pixels and by keyboard. The main flows work by keyboard alone.
- A local capacity run with 100 workers starting in the same minute, an outage backlog and a year of exports stays within the per-request limits.
- The [company deployment guide](../company-deployment.md#operator-checklist-from-a-fresh-account-to-a-pilot-crew) has an operator checklist.
- A [public demo installation](../deployment.md#public-demo-installation) lets reviewers try each role with one click on invented data that resets every night. It runs on Cloudflare's free products only, with no photo storage and no payment method, and can show the realistic demo company, rebuilt every morning.
