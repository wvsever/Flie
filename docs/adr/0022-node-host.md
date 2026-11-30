# ADR 0022 — Node.js host with SQLite and S3-compatible storage

Status: accepted by the project owner on 30 November 2026 as experimental, for REL2's first slice; proven locally only. Register entry: [D-4e513975-f36e-4d9e-ac0d-cd4c7fe41750](../decisions-details.md#d-4e513975-f36e-4d9e-ac0d-cd4c7fe41750). Builds on [ADR 0001](0001-initial-platform.md) (Cloudflare first, a portable domain) and [ADR 0003](0003-scaffold-toolchain.md). Operator page: [Node.js host](../node-host.md).

## Context

The implementation plan says alternate hosting may be claimed only once a native adapter passes the same contract tests as Cloudflare ("Self-hosting and zero cost are unproven"). Companies that cannot or will not use Cloudflare need a way out, and every company needs to know that its data can leave. The Worker already keeps its domain and application code free of Cloudflare bindings: it reaches D1, R2, static assets and the cron trigger only through `env` and its `fetch` and `scheduled` handlers.

## Decision

- **Same Worker, other bindings.** The Node.js host imports the unchanged Worker module and calls its `fetch` and `scheduled` handlers. It supplies `DB`, `FILES` and `ASSETS` objects that implement only the methods Flie calls, in `backend/src/node/`. No route, use case or adapter is forked, so a fix on one host is a fix on both.
- **SQLite through `node:sqlite`.** Node's built-in module (Node 22.13+) needs no native dependency. The D1 shim keeps D1's semantics that Flie relies on: a batch is one transaction rolled back on any error, foreign keys are enforced and can be deferred inside a batch, booleans bind as 1 and 0, `undefined` is refused, and SQLite's constraint messages reach the adapters that match on them. Migrations are applied the way Wrangler applies them and logged in the same `d1_migrations` table, so a D1 export continues from the migrations it already has.
- **S3 behind the R2 binding's shape.** `S3Bucket` implements the R2 methods Flie calls (`put`, `get`, `head`, `delete`, `list`) over path-style S3, so the Worker's `R2ObjectStore` and the demo reset run unchanged. Requests are signed with AWS Signature Version 4 by aws4fetch (MIT, no dependencies) rather than by our own code. Every write signs the body's SHA-256 and sends `x-amz-checksum-sha256`; every read is hashed and refused on mismatch.
- **One bundle.** `npm run build:node -w backend` bundles the host and the Worker with esbuild (MIT, already in the tree through Wrangler, now a direct development dependency) into `backend/dist/node-host/flie-node.mjs`, with `migrate`, `serve`, `maintenance` and `import` commands. Settings come only from environment variables.
- **Conformance written once.** `backend/test/conformance/suite.ts` is a set of HTTP-level checks against a host-agnostic `fetch`: health and problem JSON, the app fallback, sign-in and the session cookie, cross-site refusal, role checks, time recording with replay and a refused changed replay, weekly approval bound to a revision and the CSV, a work-order photo stored, read back byte for byte and replayed, the personal data export, the retention policy with its version, and a maintenance run. It runs in workerd with D1 and R2 (`test/worker/conformance.test.ts`) and over real HTTP against the Node.js host with SQLite and a test S3 server (`test/node/conformance.test.ts`). Node-specific tests cover the D1 shim, the bucket and the static files.
- **A test S3 server, not a mock of the adapter.** `backend/test/node/s3-test-server.ts` verifies each request's signature with its own implementation of the published algorithm (checked against AWS's example), the signed body hash and the checksum header, and refuses anything else.
- **Import with integrity checks**, from the backup the existing runbook produces; rehearsed against a real `wrangler d1 export` on every `npm run check`.
- **Shared date formatters.** Measuring the host showed the shared date code building a new `Intl.DateTimeFormat` on every call; on Node their native memory is freed late and the process grew past 1.9 GiB in a loop of weekly reviews. `localDateIn` and the offset calculation now reuse one formatter per time zone. The time zone comes from validated company settings, so the cache stays small.

## Alternatives considered

- **Inject an `ObjectStore` into the Worker** instead of shaping S3 like R2. Cleaner as a port, but it changes the Worker's entry point that other work is editing, and the photo route checks `env.FILES` directly. The R2 shape keeps the Worker untouched; the cost is that unimplemented R2 methods are absent, which the conformance suite would expose if Flie started calling one.
- **better-sqlite3 or another native SQLite module.** Mature, but a native build per platform; `node:sqlite` suffices for one writer process.
- **AWS SDK for JavaScript.** Large, and more than four object operations need. Writing SigV4 ourselves was avoided in favour of a small, widely used library.
- **workerd itself on a server.** Possible, but it keeps the Cloudflare runtime and does not provide SQLite or S3 bindings.

## Consequences

- REL2's claim is narrow: the same API conformance checks pass on Node.js with SQLite and an S3-compatible test server, and an import from Cloudflare is rehearsed with checksums. A hosted S3 provider, a server install with TLS, OIDC on Node, backups of the SQLite file and concurrency remain unproven ([Node.js host](../node-host.md#not-proven)).
- `npm test -w backend` runs two suites: workerd and plain Node (`vitest.node-host.config.ts`). Type checks add `tsconfig.node-host.json`, which combines Node's and the Workers types for `src/node` and `test/node`.
- `node:sqlite` is still marked experimental in Node 22 and prints a warning; a change to its API would break the host before the Worker.
- One process is the only writer. Requests that query the database wait for each other.
