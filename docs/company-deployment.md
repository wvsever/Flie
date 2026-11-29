# Deploy Flie in your company's cloud account

**Release status, 29 November 2026:** this is the installation plan. The repository currently contains specifications. An installable release must include the application, migrations, provider configuration, tested commands and recovery instructions. Until that release exists, your agent can prepare a cost estimate and a deployment proposal without creating cloud resources.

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

1. Confirm the release supports the portable profile. Gate this option on the tested Node.js, SQLite and object-storage adapters. A Cloudflare Worker bundle alone cannot be deployed as a standalone Node service.
2. For the AWS reference profile, select a Lightsail Linux instance and a private S3 bucket in approved regions. Provision persistent storage for SQLite, reserve a stable endpoint for DNS, restrict administrative access and allow public HTTPS via a reverse proxy. For another provider, identify equivalent compute, persistent disk, private object storage, TLS and backup facilities.
3. Run the release-pinned container by digest, mount the database directory and configure object-storage endpoint, region, bucket, scoped credentials and identity settings privately. Serve app and API on one HTTPS origin. Start with one writing application instance per SQLite database. Confirm the database survives container replacement.
4. Apply the release migrations, configure administrator access, run the same acceptance checks and restore a backup on a fresh host. Document patching, certificate renewal, disk alarms, backup ownership and estimated monthly charges. Promote the tested artifact into a separate production environment.

## Acceptance the company can witness

- On a phone, sign in as a synthetic worker, see one assigned site, tap **Start work** offline, stop and reconnect. The supervisor sees one timesheet. The UI shows pending and synced states in the selected language.
- Upload a compressed synthetic photo, open it as an authorised supervisor and verify anonymous access and access by a synthetic worker not assigned to that site are denied. Confirm the database and file survive a redeploy.
- Verify the operator can see the deployed version, storage usage and errors without exposing personal data. Exercise the identity recovery procedure. Confirm alerts reach the company contact.
- Restore a consistent database backup and object manifest to isolated storage. Check object hashes and an approved timesheet. Record the observed recovery time and latest recoverable timestamp. Keep all external submissions disabled during the drill.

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
