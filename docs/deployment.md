# Deployment and local development

Construction companies can use the [AI-assisted deployment plan](company-deployment.md) to prepare their own Cloudflare or portable cloud installation.

## Phase 0 tasks (not yet implemented)
Install supported Node LTS, package manager and Wrangler; pin toolchain/package versions and commit lockfiles. Scaffold Angular strict app with PWA shell and TypeScript Worker. Document exact reproducible commands after they pass. Provide local development scripts that use emulated D1/R2; never target remote bindings by default. Add synthetic seed data, schema migrations, API health endpoint and storage smoke tests.

## Cloudflare target
Use distinct dev/staging/production resources. Provide `wrangler.example.jsonc` with placeholder resource IDs, `assets` binding, D1 and R2 binding names and environment declarations. Never commit real resource credentials. Create private EU-jurisdiction storage if required, validate actual processing locations separately. Avoid enabling public R2 access. Set same-origin API routing, CSP, secure headers, asset cache policy, deployment versioning and SPA navigation fallback (not for API routes).

## CI/CD
PR CI: format, lint, type-check, Worker and Angular unit tests and Worker build, local integration tests, Angular build and Playwright smoke tests. Pin GitHub Actions to reviewed versions/commit SHAs and use minimal token permissions; no secrets on untrusted fork PRs. Deployment separate from CI, with protected environment approval and narrowly scoped credentials. Test migrations on a disposable database; backup and plan rollback before production. Verify deployment health and revert code safely, considering schema compatibility.

## Operational limits
Check current official limits and set conservative monitoring thresholds. Free quotas may hard-fail and R2 can incur billable overages. Evaluate CPU for auth/signing, D1 query efficiency, photo size, storage, upload operations and account-wide limits. Establish retention, backup and restoration costs; no assumption of free production availability. For statutory registration, provide direct official fallback in the app and operating procedure.
