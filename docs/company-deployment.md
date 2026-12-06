# Deploy Flie in your company's cloud account

**Release status, 30 November 2026:** the application, its migrations, a Wrangler template, a deployment workflow and a rehearsed backup runbook exist, and the [0.1.0 release notes](release-notes.md) are a draft. No release is tagged and Flie has never been installed in a real account. Until a tagged release with tested provider instructions exists, your agent can prepare a cost estimate and a deployment proposal, and install in a staging account only with your explicit authorisation and synthetic data.

## Choose an installation

| Choice | What your company operates | When to choose it |
|---|---|---|
| Cloudflare, planned first | One TypeScript Worker serves the Angular app and API. D1 holds business records. A private R2 Standard bucket holds photos. | Start here for a small crew targeting €0/month. Estimate total usage in your account, including existing projects, retained photos and backup copies. R2 overages can incur charges. |
| Portable server, planned second | One Linux VM runs the same Angular build and a TypeScript Node.js API in a container. SQLite lives on a persistent disk. Photos live in private S3-compatible storage. | Use an existing cloud account or hosting provider that meets company requirements. AWS Lightsail with Amazon S3 is the reference installation. Budget for compute, disk, backups, storage and traffic. |

Each company owns its cloud account, data, billing and recovery access, and runs its own deployment. Flie is open-source software provided without hosting, support or a service level from the project. Your agent and the company owner do the installation and operation with this guide and the release notes. A staging installation has separate data, keys and storage. The production app must never depend on an agent's personal account or the public project's infrastructure.

## Give this prompt to your AI agent

> Help me install Flie from https://github.com/wvsever/Flie in my company's account. Read docs/company-deployment.md and the release notes. First check for a tagged release with tested instructions for my provider. If there is none, report exactly what is missing and prepare a read-only proposal. Ask which provider/account and region I want, my monthly budget, crew size, expected photo volume and retention, preferred language, identity provider and whether I need a custom domain. Default to a Cloudflare cost estimate with a €0 monthly target. Give me a resource list, recurring cost estimate, overage behaviour and recovery plan. Keep credentials in the provider login or secret store. Use the release's tested commands. Once I authorise staging, install there with synthetic data, run the acceptance checks below and show the results. Get my approval before production, DNS cutover or billable changes outside the agreed budget. Leave Belgian government integrations disabled. Give me a private handover I can use without you.

## Prepare once, before provisioning

1. The owner selects the account, region or jurisdiction, identity provider, administrator and recovery contact. Confirm who can control DNS if a custom domain is required. Use a company-controlled login with MFA and a separate, scoped deployment identity. Keep credentials, account identifiers and installation records in the company's private environment.
2. The agent resolves a release tag to a commit, verifies its published integrity information, reads its supported provider matrix and identifies the last known rollback version. Match the runtime and package-manager versions to the release. Build from the lockfile and run both Angular and backend unit suites plus local integration checks.
3. The agent inventories existing resources read-only and presents proposed creates, reuses and changes. Include account, environment and region on the private plan. Estimate monthly storage growth from crew × photos per day × workdays × compressed size, plus retention, derivatives and backups. Include domain, authentication, email delivery if used, and monitoring. Explain whether each budget control alerts or blocks additional usage.
4. The owner decides the workload, retention, backup location and the charge the company accepts. The project guarantees no €0 installation. The agent checks the provider's current billing terms, including whether a payment method is required and whether a hard spending limit exists, and reports the result. The owner approves a named environment and budget. If approval is for €0 only and an operation can create an unbounded charge, explain the exposure and resolve it before applying. On retry, match resources against the saved private inventory and verify ownership before reuse.

## Provider costs the company pays

Every provider cost is the company's. The figures below were read on the providers' pages on 5 December 2026; **check current prices** before relying on them.

### Photo and file storage costs

Photos and other files live in Cloudflare R2. R2 is added to the account as a subscription through Cloudflare's checkout, even when use stays within its free allowance of 10 GB-month; beyond the allowance it costs $0.015 per GB-month, so 100 GB above it is about $1.35 a month. Cloudflare's R2 pricing page names no spending cap, and the Workers spending limit does not cover R2 ([D-1280a6d2-3267-4bf0-b9cc-3b4bf6bccf97](decisions-details.md#d-1280a6d2-3267-4bf0-b9cc-3b4bf6bccf97)).

- **Flie's storage budget is the cap.** **Settings → Photo storage** holds a storage budget, 8 GiB by default, under the free allowance. Flie refuses new uploads once stored photos reach it, and the retention period (730 days by default) deletes old photos at night ([ADR 0010](adr/0010-work-order-photos.md)). Raise the budget only together with the charge the company accepts.
- **Set an alert.** In the Cloudflare dashboard, turn on a billing or usage notification where the account offers one, sent to the company contact. Check what Cloudflare currently offers; an alert warns, it does not stop usage.
- **Count the copies.** Backup copies kept outside Cloudflare ([backup and restore](deployment.md#backup-and-restore)) are billed by the storage that holds them.
- **Without R2.** Workers and D1 do not bill on the free plan; the public demo, which has no R2 bucket, runs without a payment method ([public demo installation](deployment.md#public-demo-installation)).

### Email codes for customers

Customers sign in with Google or Microsoft, or use a read-only link, by default. A code by email is an optional recipe the company chooses at installation; its cost is the company's ([D-7939d0ee-060e-4b35-89c6-fbf92a18659d](decisions-details.md#d-7939d0ee-060e-4b35-89c6-fbf92a18659d), [D-17374edc-ec2e-496e-ad5b-818fef495b34](decisions-details.md#d-17374edc-ec2e-496e-ad5b-818fef495b34)).

| Item | Free allowance | First paid step |
|---|---|---|
| Auth0 (identity provider with email codes) | 25,000 monthly active users, passwordless included, no credit card | A paid plan, $35 a month for 500 users |
| Auth0's built-in email sender | For testing only: not for production, about 10 emails a minute | The company's own mail service; whether Auth0's free plan accepts one is not confirmed |
| Resend (mail service) | 3,000 emails a month, 100 a day | $20 a month |
| A domain the company controls, for sending mail | — | About €10 to €15 a year |

- **Status of the recipe.** It works on the hosted demo: on 2 December 2026 the operator received an Auth0 code in a Gmail inbox, not in spam, from Auth0's built-in sender on the free plan ([evidence](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7)). It is not tested with a production mail service or with other inboxes; the project runs no such test, so test it in the company's staging installation first.
- **Turn off self sign-up at the provider** where it offers that. Flie's invitation decides who gets in, and an open sign-up form only invites abuse of the code emails.

## Operator checklist: from a fresh account to a pilot crew

Work through this in order, first in staging with synthetic data, then in production with the same release. Keep each result in the private installation record. Commands come from the repository's `package.json` and Wrangler; the linked sections give the details.

1. **Release and checks.** Check out the release commit and install with `npm ci`. Run `npm run check`, which covers formatting, lint, type checks, repository checks, unit suites, the cost and capacity workloads, the build, the smoke test, the backup rehearsal and the browser tests. Record the commit and the result.
2. **Account and storage.** Create one D1 database and one private R2 bucket per environment, with public bucket access off. Fill a private copy of `infrastructure/wrangler.example.jsonc` with their identifiers ([Cloudflare target](deployment.md#cloudflare-target)). Check that the copy keeps the cron trigger `17 3 * * *`, which runs nightly maintenance, and the two rate-limit bindings; check the current Cloudflare terms for the rate-limiting binding on your plan ([ADR 0015](adr/0015-rate-limits.md)).
3. **Identity provider.** Register an OIDC client with the redirect URI `https://<your-host>/api/v1/auth/callback`. Set `OIDC_ISSUER` and `OIDC_CLIENT_ID`, or `OIDC_PROVIDERS` for several providers, and put the client secrets in the Worker's secret store ([sign-in configuration](deployment.md#sign-in-configuration)). Never set `DEV_SIGN_IN` outside a local machine.
4. **Deploy.** Run the manual deployment workflow for the environment, or the same steps from a private checkout: apply the D1 migrations, deploy, and check `/api/v1/health` and a JSON 404 ([CI/CD](deployment.md#cicd)). Before any later migration, record a D1 Time Travel bookmark ([migrations and rollback](deployment.md#migrations-and-rollback)).
5. **First administrator.** Run `npm run bootstrap:admin` with the administrator's name, the installation address and the environment ([sign-in configuration](deployment.md#sign-in-configuration)). Hand the printed link to that person only; they sign in with the identity provider within 7 days. Confirm that a person without an invitation is refused, and that the command now refuses to run again.
6. **Company settings.** In **Settings**, set the company name, default language and time zone. The time zone decides where every week and day starts, so set it before anyone records time.
7. **Photo storage.** In **Settings → Photo storage**, set the retention period and the storage budget the company accepts ([ADR 0010](adr/0010-work-order-photos.md)). The defaults are 730 days and 8 GiB; the budget is also the company's cap on R2 charges ([storage costs](#photo-and-file-storage-costs)).
8. **Record retention.** Decide how many years the company must keep working-time records, from its own legal duty, and record the reason. Decide the same for past plans, accepted work orders and audit history. Set them in **Settings → Record retention**. Leave a period unset until that decision is made: nothing of that kind is deleted while it is unset ([ADR 0012](adr/0012-record-retention.md)).
9. **Company choices.** In **Settings → Company choices**, answer the questions the law leaves open with the company's accountant, social secretariat or lawyer: who counts as "one single subcontractor", where agency and posted workers' official attendance is registered, how long withholding checks are kept, and whether Flie keeps invoice files as the company's archive ([ADR 0045](adr/0045-company-choices.md)). Each starts on the careful reading. Where the invoice files are stored is decided earlier, when the D1 database and R2 bucket are created in step 2: choose the EU jurisdiction there. The GDPR, not the VAT law, is the reason: VAT Code art. 60 allows electronic storage outside Belgium as long as the invoices can be read online from Belgium without undue delay. A jurisdiction cannot be changed after creation.
10. **Privacy before real data.** See [privacy before real data](#privacy-before-real-data) and finish it before the first real worker is added.
11. **Backups.** Start the daily D1 export and photo copy, kept outside the Cloudflare account, as the [backup and restore runbook](deployment.md#backup-and-restore) describes. Take the first backup, restore it into isolated storage, compare the tables and photo checksums, and record the time it took.
12. **Nightly run.** The morning after deploying, check the Worker's logs for the `photo maintenance` and `retention maintenance` lines ([scheduled maintenance](deployment.md#scheduled-maintenance)). They hold counts only.
13. **Crew data.** Add employers, workers, projects, sites and assignments, then invite each member with a link handed over in person or by message. Keep workers without a login as worker records only.
14. **Witnessed acceptance.** Run the [acceptance the company can witness](#acceptance-the-company-can-witness) on the crew's own phones, including offline start and stop, a photo, a refused unassigned worker and a restore.
15. **Handover.** Complete the [handover](#updates-rollback-and-handover) and give the crew the one-page guide. Read the [release notes](release-notes.md#known-limitations) with the owner and decide which limitations the pilot accepts.

## Privacy before real data

The company is the controller of the personal data in its installation; the Flie project runs no service and has no access to it. This list names what the GDPR text asks of a controller, as read on 6 December 2026 ([reading](legal-analysis-2026-12-06.md)), with four points from the Belgian texts read later that day ([third reading](legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved), [REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd](regulations-details.md#reg-5a30188b-8bc3-42d2-917c-918d4c67b5fd)). It is a checklist to take to the company's own adviser, not legal advice, and it does not make an installation compliant by itself.

- **Record of processing (art. 30).** Start from the [personal data inventory](privacy-inventory.md) and add what it [leaves to the company](privacy-inventory.md#what-a-record-of-processing-also-needs): contact, the groups of people, recipients, transfers and security measures. The exemption for small organisations does not cover processing that is not occasional, and daily time recording is not occasional.
- **Notice to workers (arts. 13 and 14).** Before the crew starts, tell each worker what is recorded, why, on which legal basis, who receives it, how long it is kept and how to ask for a copy or a correction. People the company records without getting the data from them, such as a subcontractor's workers, are told within a month at the latest.
- **Impact assessment (art. 35).** Consider whether recording workers' working time and presence on sites, with trips and photos, needs a data protection impact assessment, and keep the decision with its reasons. Flie stores no location and does not track workers. Screen the company's own use against the [eight kinds of processing](privacy-inventory.md#what-a-record-of-processing-also-needs) on the Belgian Data Protection Authority's list (decision no. 01/2019). Flie's processing is not named on it, but a processing that is not listed may still need an assessment, so write the screening down.
- **Access list for health and criminal data (Belgian Act of 30 July 2018, arts. 9 and 10, § 2).** Flie asks for no health or criminal data. If the company holds some, in Flie or next to it, it lists the categories of people who have access and their role, keeps the list available to the Authority, and binds those people to confidentiality by contract or by another binding rule.
- **National number.** Enter a worker's national number only where an official registration requires it, and use it for nothing else: no other field, file, export or tool. The National Register Act of 8 August 1983 allows the use a law provides for and forbids and punishes other purposes (arts. 8 and 13).
- **Data protection officer.** Ask the company's adviser whether one is needed. The GDPR asks for one only in the cases of its art. 37. The Belgian Act adds a private body to which a federal authority passes personal data, where the processing may carry a high risk (art. 21); whether an official attendance service's answers fall under it is the adviser's question.
- **Processor contracts (art. 28).** Have a written contract with each provider that processes the data for the company, and name them in the record: the hosting provider (Cloudflare, or the provider of the portable server and its storage), the identity provider, the mail provider if the company sends copies or codes by email, and any AI agent service that is given access to production data. Check where each one processes data.
- **Breaches (arts. 33 and 34).** Decide who assesses a suspected breach and who sends the notice to the supervisory authority, which is due within 72 hours where feasible ([SEC-de44c5bf-ded1-4b80-8a38-71b25138c851](security-details.md#sec-de44c5bf-ded1-4b80-8a38-71b25138c851)).

Flie ships no template for these documents yet (proposed, not built).

## Cloudflare installation sequence

| Step | Agent action | Evidence for the owner |
|---|---|---|
| 1. Preflight | Verify the intended Cloudflare account and release-pinned Wrangler version. Confirm Workers, Static Assets, D1 and R2 availability, applicable quotas and R2 billing terms. | Redacted preflight report and monthly estimate. |
| 2. Create staging | Provision a dedicated D1 database and private R2 bucket. Record their identifiers privately. Fill the release's Wrangler template with the matching environment, database binding, bucket binding and static asset directory. Keep public bucket access off. | Binding names checked against the release; staging and production cannot share data accidentally. |
| 3. Configure identity | Register the HTTPS callback for the environment with the chosen identity provider. Set issuer, audience, allowed origin and session configuration. Put secret values in the environment secret store. Bootstrap only the designated company administrator. | Successful administrator login and a denied unauthorised login. |
| 4. Deploy | Build the Angular assets and Worker from the selected release. Check the target before applying remote D1 migrations. Deploy the Worker with its assets. Route the API and app on one origin. Verify an unknown API route returns JSON 404. | Release commit, migration version, HTTPS URL and smoke results. |
| 5. Promote | Run the field and recovery checks below. After approval, repeat with dedicated production resources and the same release artifact. Configure the production callback and only then point the approved hostname to the healthy installation. | Owner signs in on a phone, sees the correct company and retains recovery access. |

For later updates, use the release's GitHub Actions workflow in a company-controlled repository or run its deployment script from a private checkout. Scope credentials to the destination environment. Public pull requests must never receive deployment secrets. Keep upstream source and company-specific configuration separate.

## Portable installation sequence

1. Confirm the release supports the portable profile. Gate this option on the tested Node.js, SQLite and object-storage adapters. The [Node.js host](node-host.md) runs the Worker's code on Node.js with those adapters and passes the same conformance checks locally, but no release supports this profile yet: it has no container and has not been tested on a server, behind TLS or with a hosted bucket.
2. For the AWS reference profile, select a Lightsail Linux instance and a private S3 bucket in approved regions. Provision persistent storage for SQLite, reserve a stable endpoint for DNS, restrict administrative access and allow public HTTPS via a reverse proxy. For another provider, identify equivalent compute, persistent disk, private object storage, TLS and backup facilities.
3. Run the release-pinned container by digest, mount the database directory and configure object-storage endpoint, region, bucket, scoped credentials and identity settings privately. Serve app and API on one HTTPS origin. Start with one writing application instance per SQLite database. Confirm the database survives container replacement.
4. Apply the release migrations, configure administrator access, run the same acceptance checks and restore a backup on a fresh host. Document patching, certificate renewal, disk alarms, backup ownership and estimated monthly charges. Promote the tested artifact into a separate production environment.

## Acceptance the company can witness

- On a phone, sign in as a synthetic worker, see one assigned site, tap **Start work** offline, stop and reconnect. The supervisor sees one timesheet. The UI shows pending and synced states in the selected language.
- Upload a compressed synthetic photo, open it as an authorised supervisor and verify anonymous access and access by a synthetic worker not assigned to that site are denied. Confirm the database and file survive a redeploy.
- Verify the operator can see the deployed version, storage usage and errors without exposing personal data. Exercise the identity recovery procedure. Confirm alerts reach the company contact.
- Restore a consistent database backup and object manifest to isolated storage. Check object hashes and an approved timesheet. Record the observed recovery time and latest recoverable timestamp, and have the owner decide from them the data loss and restore time the company accepts. Keep all external submissions disabled during the drill.

## Updates, rollback and handover

Before an upgrade, test a copy of the previous schema in staging, take a restorable backup, and confirm old clients with pending offline events can reconnect. Roll back the application to its recorded previous artifact only if the migrated schema is compatible. Otherwise pause writes, preserve new records and use the release recovery procedure with owner approval. Before teardown, export and verify the company's data and obtain approval listing the exact resources to delete.

The private handover includes the app URL, release tag and commit, owner accounts, resource inventory, access recovery instructions, redacted verification results, backup schedule, restore procedure, rollback version, monthly estimate and next review date. Include secret references only. Give employees a one-page guide to signing in, starting work and checking sync status.

## Deliverables required from Flie maintainers

| Milestone | Deliverable required to advertise installation |
|---|---|
| A1 and A2 (done) | Pinned build, executable unit suites, local smoke tests, Wrangler template, migration commands and protected release workflow. See [local development](deployment.md#local-development) and [CI/CD](deployment.md#cicd). |
| I1 plus an identity provider | Sign-in through the company's own OIDC provider ([sign-in configuration](deployment.md#sign-in-configuration)). The company chooses the provider and how its workers sign in. |
| REL1 Cloudflare release | Publish exact copyable install, verify, upgrade and recovery commands with expected output. Test clean-account installation and a second run after partial failure. Ship a sample non-secret settings file, cost worksheet and release manifest. Have an independent operator complete the guide with a synthetic company. |
| REL2 portable release | Publish a versioned container, Compose example, disk and bucket setup, health checks, TLS instructions and equivalent backup/restore scripts. Verify clean VM deployment, persistence, upgrade and the same field workflow. |

## Provider references

- [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) · [D1 commands](https://developers.cloudflare.com/d1/wrangler-commands/) · [R2 pricing](https://developers.cloudflare.com/r2/pricing/)
- [AWS Lightsail pricing](https://aws.amazon.com/lightsail/pricing/) · [Amazon S3 pricing](https://aws.amazon.com/s3/pricing/)
