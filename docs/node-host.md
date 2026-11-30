# Node.js host (experimental)

[Back to the documentation index](README.md) · [Deployment](deployment.md) · [ADR 0022](adr/0022-node-host.md)

**Status: first slice of [REL2](implementation-plan.md#ticket-rel2), proven locally only.** Flie can run outside Cloudflare as one Node.js process with a SQLite file and a private S3-compatible bucket. The same API and app conformance tests pass on both hosts. It has never run on a server, behind TLS, against a hosted S3 provider or with a real identity provider. Use Cloudflare for a pilot; treat this page as the way to rehearse a move, not yet as an installation guide.

## What it is

The Node.js host runs the **unchanged Worker module** (`backend/src/worker/index.ts`). Only the bindings the Worker receives are different:

| Worker binding | On Cloudflare | On the Node.js host |
|---|---|---|
| `DB` | D1 | `backend/src/node/sqlite-d1.ts`: a SQLite file through Node's built-in `node:sqlite`, with D1's batch transactions, foreign keys and result shapes |
| `FILES` | R2 | `backend/src/node/s3-bucket.ts`: a private S3-compatible bucket, path-style, signed with AWS Signature Version 4 by [aws4fetch](https://github.com/mhart/aws4fetch) (MIT) |
| `ASSETS` | Static assets | `backend/src/node/static-assets.ts`: the built app from a directory, with the single-page fallback and the security headers of its `_headers` file |
| Cron trigger | `17 3 * * *` | A timer in `serve` at 03:17 UTC, or the `maintenance` command from a system timer |
| Rate-limit bindings | Cloudflare's binding | Not available: the Worker counts in the process's memory, as it does without the binding |

The client address used by the sign-in rate limit is the TCP peer address; a `cf-connecting-ip` header sent by a client is discarded.

**Object integrity.** Every write signs the body's SHA-256, sends it as `x-amz-checksum-sha256` so the store refuses a body changed on the way, and keeps it as the object's `sha256` metadata. Every read hashes the bytes it received and refuses an object whose hash differs, so a damaged or swapped photo is answered with an error, never served.

## Build and commands

Requires Node.js 22.13 or newer (for `node:sqlite`; the repository pins 22.23.5). Node prints an *ExperimentalWarning* for `node:sqlite`, which is still marked experimental in Node 22.

```sh
npm ci && npm run build          # the app, the Worker bundle and backend/dist/node-host/flie-node.mjs
node backend/dist/node-host/flie-node.mjs migrate       # apply pending migrations to the SQLite file
node backend/dist/node-host/flie-node.mjs serve         # serve the app and API; maintenance daily at 03:17 UTC
node backend/dist/node-host/flie-node.mjs maintenance   # one maintenance run, then exit
node backend/dist/node-host/flie-node.mjs import --d1-export backup/d1.sql --objects backup/objects
```

`serve` refuses to start while a migration is not applied; run `migrate` first, as `wrangler d1 migrations apply` runs before a Worker deploy.

**Settings** come from environment variables only. Keep secret values in the server's secret store, never in a file in the repository.

| Variable | Meaning |
|---|---|
| `FLIE_DATABASE` | SQLite file path (required). Its directory must be on persistent, backed-up storage. |
| `FLIE_MIGRATIONS` | Migrations directory; default `database/migrations`. |
| `FLIE_STATIC_DIR` | The built app; default `frontend/dist/frontend/browser`. |
| `FLIE_LISTEN`, `FLIE_PORT` | Address and port; default `127.0.0.1` and `8787`. Keep it on loopback behind a TLS reverse proxy. |
| `FLIE_PUBLIC_ORIGIN` | The address people use, such as `https://flie.example.invalid`, when a TLS proxy sits in front. Requests are then seen with this origin. |
| `FLIE_S3_ENDPOINT`, `FLIE_S3_BUCKET`, `FLIE_S3_REGION` | The private bucket. Without an endpoint, photo uploads are refused, as on a Worker without R2. |
| `FLIE_S3_ACCESS_KEY_ID`, `FLIE_S3_SECRET_ACCESS_KEY` | Bucket credentials, scoped to that bucket only. Secret. |
| `FLIE_MAINTENANCE` | `off` disables the built-in daily timer (use the `maintenance` command from a system timer instead). |
| `OIDC_*`, `CIAO_START_DATE` | The Worker's own settings, as in [sign-in configuration](deployment.md#sign-in-configuration). `DEV_SIGN_IN` still works only on a loopback host, and `serve` refuses to start with it unless it listens on loopback without `FLIE_PUBLIC_ORIGIN`. |

## Moving from Cloudflare

The import takes the backup the [backup runbook](deployment.md#backup-and-restore) produces: the `wrangler d1 export` file and a directory with every photo object listed as stored, each saved under its key or under its key with `/` replaced by `_`.

1. Take the backup, and stop changes on the Cloudflare installation for the duration (the export is not a snapshot of a running installation).
2. Run `import` with `FLIE_DATABASE` naming a file that does not exist yet and the `FLIE_S3_*` settings of an empty private bucket. It:
   - loads the export into the new SQLite file in one transaction, then runs SQLite's integrity and foreign-key checks;
   - for each stored photo, compares the backed-up bytes with the SHA-256 the database recorded at upload, writes the object, reads it back and compares again;
   - prints one JSON report with tables, rows, photos, bytes, missing and mismatched objects and pending migrations, and exits non-zero if anything is missing or does not match.
3. Run `migrate` if the report lists pending migrations (an export from an older release).
4. Run `serve`, sign in as an administrator and check health, a week's timesheet export and a photo, as after a restore.

`npm run rehearse:node-host` rehearses all of this on every check: a Cloudflare installation in local D1 and R2, its backup, the import into SQLite and the test bucket, every table compared with the D1 side, a changed object refused, a second import refused over the existing file, the imported photos served with their original bytes, and one maintenance run.

## Measured operating requirements

Measured by `npm run rehearse:node-host` on 30 November 2026 on one machine: a Linux container on an Intel Xeon at 2.10 GHz with 4 logical CPUs and 16 GiB RAM, Node 22.23.5, loopback HTTP, sequential requests, and the in-process test bucket. The data is the imported synthetic installation plus a measurement crew of 25 workers with 52 weeks of weekday clock-ins (13,000 time events). These are single-machine figures, not capacity claims.

| Measure | Result |
|---|---|
| Start-up to listening | 67 ms (87 and 115 ms in earlier runs) |
| Resident memory, idle | 53 MiB |
| Resident memory after 1,100 requests (peak) | 102 MiB |
| SQLite file | 6.5 MB |
| Host bundle | 373 KB, plus the built app |
| Latency p50 / p95, ms | health 1.0 / 2.6 · weekly review of 28 workers 4.0 / 8.8 · dashboard 2.0 / 5.4 · photo 2.6 / 6.0 · app page 0.9 / 1.9 |

The first measurement found the process at 584 MiB after the same requests, and above 1.9 GiB in a longer loop of weekly reviews: the shared date code built a new `Intl.DateTimeFormat` for every call, and Node frees their native memory late. The formatters are now reused per time zone, which also helps the Worker ([ADR 0022](adr/0022-node-host.md)).

## Not proven

- **A hosted S3 provider.** The adapter was tested only against the in-process test server in `backend/test/node/s3-test-server.ts`, which checks Signature Version 4 (and matches AWS's published example), the signed body hash and `x-amz-checksum-sha256`. Virtual-hosted bucket addressing, provider-specific checksum support, retries and throughput are untested.
- **A server.** No container, Compose file, service unit, TLS reverse proxy, firewall or clean-VM install exists yet; those are later REL2 slices ([company deployment](company-deployment.md#portable-installation-sequence)).
- **Sign-in.** OIDC sign-in on the Node.js host is untested; only the development sign-in was used.
- **Backups on the Node.js host.** There is no backup or restore procedure for the SQLite file and the bucket yet. A copy of a live SQLite file in WAL mode is not a backup; use SQLite's online backup or stop the process.
- **Concurrency and scale.** One process, one writer. `node:sqlite` is synchronous, so each query holds the process; only sequential requests were measured.
- **Rate limits** count per process and reset on restart. Behind a reverse proxy every client has the proxy's address unless the proxy is the only peer and this is accounted for; the host does not trust forwarded headers.
- **Exact D1 equivalence.** `meta.rows_read` is always 0 and `rows_written` counts changed rows only. D1 statement limits and error texts beyond SQLite's constraint messages are not reproduced.
- **Moving back** from the Node.js host to Cloudflare has no tool.
