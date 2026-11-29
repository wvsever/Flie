# ADR 0001 — Initial platform

Status: proposed, pending Phase 0 validation.

Choose Angular PWA and a TypeScript Worker API with D1 and R2 for the initial deployment. A static frontend reduces backend load, and browser-side photo compression avoids server CPU and bandwidth. Keep a portable TypeScript domain module and provider interfaces to enable later alternatives.

Trade-offs: Cloudflare-specific bindings, free-tier resource ceilings, no guaranteed EU-only Worker execution on free tier, D1 tenant scoping must be enforced by application, and runtime compatibility must be tested. Alternative: standalone EU-hosted Node.js API with SQLite/Postgres and S3-compatible storage if measurements or privacy requirements demand it. Do not switch the architecture silently: record benchmark results and obtain review.
