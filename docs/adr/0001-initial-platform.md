# ADR 0001 — Initial platform

Status: accepted by the project owner on 5 December 2026; Phase 0 validation is still pending: if the A3 measurements fail, the fallback below is proposed in a new ADR, never adopted silently. Progress 29 November 2026: the Angular PWA and Worker build and pass tests against local D1 and R2 (A1), and the Worker bundle is 19.4 KiB gzip with OIDC (I1). Edge CPU, quotas and remote D1 behaviour are not yet measured (A3).

Choose Angular PWA and a TypeScript Worker API with D1 and R2 for the initial deployment. A static frontend reduces backend load, and browser-side photo compression avoids server CPU and bandwidth. Keep a portable TypeScript domain module and provider interfaces to enable later alternatives.

Trade-offs: Cloudflare-specific bindings, free-tier resource ceilings, no guaranteed EU-only Worker execution on free tier, access scoping in D1 must be enforced by the application, and runtime compatibility must be tested. Alternative: standalone EU-hosted Node.js API with SQLite/Postgres and S3-compatible storage if measurements or privacy requirements demand it. Do not switch the architecture silently: record benchmark results and obtain review.
