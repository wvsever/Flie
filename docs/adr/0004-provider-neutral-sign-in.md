# ADR 0004 — Provider-neutral sign-in and server sessions

Status: accepted for ticket I1, 29 November 2026. Each company chooses its own identity provider ([D-9fb522ab-7439-4297-8243-1b23577ea5ed](../decisions-details.md#d-9fb522ab-7439-4297-8243-1b23577ea5ed)). Register entry: [D-d59070d4-e4ab-4d06-ba3e-d5613d23b146](../decisions-details.md#d-d59070d4-e4ab-4d06-ba3e-d5613d23b146).

## Context

I1 needs members, roles, invitations, deactivation and sessions. Choosing an identity provider requires a cost and recovery comparison (A3) that has not been done, and the project must not implement authentication cryptography itself.

## Decision

- **Standards OIDC, any provider.** Sign-in uses the OIDC authorization code flow with PKCE (S256), `state` and `nonce` through [oauth4webapi](https://github.com/panva/oauth4webapi), an OpenID Certified library with no dependencies. An installation configures `OIDC_ISSUER` and `OIDC_CLIENT_ID`, plus `OIDC_CLIENT_SECRET` as a Worker secret for confidential clients. The library validates the ID token's issuer, audience, expiry, issued-at and nonce. Because the token arrives directly from the token endpoint over TLS, its signature is not checked separately, as OIDC Core 3.1.3.7 allows.
- **Membership is Flie's, not the provider's.** A provider identity (issuer and subject) gets access only when it is already bound to an active member, or when it accepts a pending, unexpired invitation. Accepting creates the member and consumes the invitation in one D1 batch, so a link works once.
- **Server sessions.** A 256-bit random token is stored in a `__Host-flie_session` cookie (HttpOnly, Secure, SameSite=Lax, Path=/). D1 stores only its SHA-256 hash. Every request reads the member's current role and status from D1, so a role change or deactivation takes effect on the next request. Deactivation also revokes every session in the same batch. Sessions last 14 days for now, pending [Q-7fad07ed-5906-41c7-b36f-084d1cbc1649](../open-questions-details.md#q-7fad07ed-5906-41c7-b36f-084d1cbc1649).
- **CSRF.** State-changing requests must carry `Sec-Fetch-Site: same-origin`, or a matching `Origin` when that header is absent; otherwise they get 403.
- **Invitation tokens.** Links carry a 256-bit token in the URL fragment (`/invite#token=…`). Fragments are never sent to the server, in Referer headers or in access logs. The app sends the token in a POST body and removes it from the address bar. Only its hash is stored. Invitations expire after 7 days.
- **Authorisation.** Domain permissions are deny-by-default per role. Every handler checks the actor from the session; nothing is taken from the request body. Administrators cannot deactivate or demote themselves, and the last active administrator cannot be removed.
- **Local development sign-in.** `POST /api/v1/dev/sign-in` creates a session for a seeded synthetic member without a provider. It answers only when `DEV_SIGN_IN=enabled` **and** the request host is `localhost`, `127.0.0.1` or `[::1]`. Elsewhere it answers 404. Only the local `backend/wrangler.jsonc` sets the flag; the deployment template does not. The residual risk is recorded in [K-b1c22608-f836-4e0f-8101-81487734ec27](../risks-details.md#k-b1c22608-f836-4e0f-8101-81487734ec27).

## Consequences

Any OIDC provider that supports the code flow with PKCE can be used, and each company picks its own. An installation can offer several ([ADR 0014](0014-several-sign-in-providers.md)). How workers without an email address sign in depends on what that provider offers. Administrator MFA is the provider's responsibility and must be checked there. The full OIDC flow is tested against a synthetic provider, not a real one; a staging run with the company's provider remains a production gate. Rate limiting of sign-in endpoints is not yet implemented.

## Planned demo reviewer sessions (30 November 2026)

[ADR 0016 amendment](0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026) specifies a separate reviewer principal and server-validated synthetic effective actor. No invitation bypass on ordinary installations. Preserve secure cookies, CSRF and role checks; rotate or version context when switching personas. Local loopback development remains unchanged. Implementation pending.
