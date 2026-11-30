# ADR 0016 — Public demo mode

Status: accepted by the project owner and implemented on 30 November 2026. Register entry: [D-5194dbd6-40ba-46de-9c65-3f7f357e9aa3](../decisions-details.md#d-5194dbd6-40ba-46de-9c65-3f7f357e9aa3). Amends the local-development sign-in in [ADR 0004](0004-provider-neutral-sign-in.md); its residual risk is [K-b9cef924-482f-4c0c-9726-51a1c4f445c2](../risks-details.md#k-b9cef924-482f-4c0c-9726-51a1c4f445c2).

## Context

Reviewers and companies deciding whether to adopt Flie want to try each role, as administrator, supervisor and worker, without registering a client with an identity provider or receiving an invitation. The local development sign-in does this, but only on a loopback host, and ADR 0004 forbids enabling it in a deployment. Relaxing that flag would also open every real installation that copied it by mistake.

## Decision

- **A separate flag with one exact value.** A demonstration installation sets `DEMO_MODE` to `public-demo`. Any other value, including `enabled` or `true`, leaves it off. `DEV_SIGN_IN` keeps its loopback-only rule and is never set on a demo.
- **Never alongside a provider.** Demo mode is on only while no sign-in provider is configured. An installation that sets `OIDC_ISSUER` or `OIDC_PROVIDERS` keeps provider sign-in and offers no one-click sign-in, even with the flag set, so a real installation that copied the flag stays closed.
- **One-click sign-in as the synthetic members.** The sign-in page offers **Try Flie** with each active member of the synthetic seed. It reuses the development routes (`/dev/members`, `/dev/sign-in`) and the normal server session, so every authorisation rule applies as it does for a real member. A deactivated member is still refused, and mutations still require a same-origin request.
- **A permanent banner.** Every screen, including the sign-in page, says that this is a public demo with invented data that anyone can see and change, that it is reset every night, and that no real information belongs there.
- **Features that would expose the operator are off.** Photo uploads are refused before the body is read, so nobody can store pictures in the operator's account, and invitations are refused because a demo needs no new members. Both answer 403 with the reason `demo-disabled`, which the app explains.
- **A nightly reset.** In demo mode, the daily cron run replaces photo and retention maintenance with a reset: one D1 batch empties every application table, discovered from the schema so a later migration's tables are included, and reloads `database/seed/demo.sql`. It then deletes every stored object, if the installation has a bucket. The migration history is kept. Signed-in sessions end with the reset.
- **Free-plan products only, no bucket.** A demo has no R2 bucket. Without one, the Worker uses an object store that holds nothing, refuses photo uploads with 503 `no-photo-storage` outside demo mode, and the reset skips object deletion. Workers and D1 never bill on the free plan, so the account needs no payment method and cannot be charged; heavy use only makes the demo unavailable until the daily allowance resets.
- **Synthetic data only.** The seed is the existing invented demo company. An operator never loads real records into a demo.

## Consequences

Anyone who finds a demo's address can act as its administrator until the next reset: rename the company, change roles, edit records or export the synthetic data. That is the purpose of the demo, and the reset limits how long any change lasts. Visible text such as the company name can be defaced until then. Demo sign-in counts against the per-client sign-in limit and every change against the per-member limit ([ADR 0015](0015-rate-limits.md)), but those limits are generous, and every reviewer who picks the same role is the same member. Anyone who uses a demo heavily can still exhaust the account's daily Workers and D1 free allowances, which makes the demo, and anything else on that account, unavailable until the next day but costs nothing. The operator should run it in an account with nothing else on its free plan and can delete the Worker at any time.

Search engines are asked not to index any Flie installation (`X-Robots-Tag: noindex, nofollow` on static assets), because a sign-in page of a private business application has no reason to be indexed either.

The demo is a separate installation with its own D1 database. It is never a step towards a company's production installation, and its data is never promoted.

## Amendment: the realistic demo company (30 November 2026)

A hosted demo may show the realistic company that `scripts/demo-data.ts` builds, instead of only the small seed. `scripts/demo-export.ts` turns the local build into one SQL file that empties every application table and inserts the company. It leaves out sessions, sign-in attempts, invitations and photo records, so a demo without a bucket shows no broken images. The company's dates are relative to the day it is built, so a scheduled GitHub Actions workflow rebuilds and loads it every morning, after the Worker's nightly reset to the seed. The Worker itself does not build the company: that would need the build script's sign-in and API calls inside a scheduled run. If the workflow fails or is turned off, the demo keeps the small seed.

## Amendment: demo photos in Workers KV (30 November 2026)

A free demo has no R2 bucket, because R2 needs a payment method and bills past its allowance. Workers KV is on the free plan without one, and past its daily allowance it refuses requests instead of billing. When no bucket is bound and a `FILES_KV` namespace is, the Worker reads photo images from KV through the same object-store port. Only the demo company's generated photos are written there, by `npm run demo:export -- --photos` and `wrangler kv bulk put`; a demo still refuses uploads, so strangers cannot fill the namespace or the account's 1,000 daily KV writes. Each image's key is derived from its SHA-256, so the daily rebuild overwrites the same ten keys instead of adding new ones. The images are uploaded before the records that point at them. KV is never used for a company's own photos, which stay in a private R2 bucket. Without a namespace the demo simply shows no photos.

