# REL2 — Alternate Node.js host

[Back to the backlog](../implementation-plan.md#ticket-rel2)

**Priority** portability · **Depends on** REL1

## Deliverable and acceptance

Prove an alternate Node.js host with SQLite and private S3-compatible storage using identical domain/HTTP conformance tests. Document import, object integrity verification and measured operating requirements.

**Status:** first slice done locally ([ADR 0022](../adr/0022-node-host.md), [Node.js host](../node-host.md)). The unchanged Worker runs on Node.js with SQLite through `node:sqlite` and a SigV4-signed S3 bucket; one API conformance suite passes in workerd with D1/R2 and over HTTP on Node.js against an in-process S3 test server that verifies signatures and checksums. `npm run rehearse:node-host` imports a real local D1 export and R2 objects, compares every table and checksum, refuses a changed object and measures one machine. Not proven: a hosted S3 provider, a container or server install with TLS, OIDC on Node.js, backups on Node.js, concurrency and moving back. Results in [EV-375f15d6-baf4-49d1-8a2b-e7484855f9b4](../test-and-release-evidence-details.md#ev-375f15d6-baf4-49d1-8a2b-e7484855f9b4).
