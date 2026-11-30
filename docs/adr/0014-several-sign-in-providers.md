# ADR 0014 — Several sign-in providers

Status: accepted by the project owner and implemented on 29 November 2026. Register entry: [D-81b41073-d7a5-4f2f-9f28-5515df6c9e0c](../decisions-details.md#d-81b41073-d7a5-4f2f-9f28-5515df6c9e0c). Extends [ADR 0004](0004-provider-neutral-sign-in.md).

## Context

Each company chooses its own identity provider. A small company often has none, and its people already hold personal accounts with different providers. One provider per installation forces everyone onto the same kind of account.

## Decision

- **A list of providers.** An installation may set `OIDC_PROVIDERS` to a JSON array of `{ id, name, issuer, clientId }`, with up to eight entries. Client secrets go in the `OIDC_CLIENT_SECRETS` secret, a JSON object keyed by provider id. The list replaces `OIDC_ISSUER`, `OIDC_CLIENT_ID` and `OIDC_CLIENT_SECRET`, which keep working for a single provider.
- **Fail closed.** If the list or the secrets cannot be read, or an entry is invalid or repeats an id or issuer, the installation offers no provider at all. A typing mistake never widens who can sign in.
- **The attempt remembers its provider.** A sign-in attempt stores the chosen provider id with its state (migration `0016`). The callback is completed with that provider only, never with one named by the callback, so a code from one provider is not accepted through another.
- **The person chooses.** The sign-in page and the invitation page show one button per provider. With one provider the choice is implied. With several, the API refuses a start without a choice.
- **Identity stays issuer plus subject.** A member is bound to the provider they accepted their invitation with. The same person at another provider is a stranger until invited again.
- **Standard providers only.** Every provider must pass the same OIDC code flow with PKCE as before. Flie adds no provider-specific code.

## Consequences

Google and Microsoft personal accounts can be offered side by side, each registered by the company as an OIDC client. Sign in with Apple needs a signed client secret that expires and is not supported. Facebook's web login is not OpenID Connect and is not supported. A company that wants those uses a broker that presents one standard issuer.

A member who loses access to their account is deactivated and invited again; the new sign-in gets a new member record, so their history stays with the old one. Linking two identities to one member is not built.

The sign-in page reveals provider ids and names to anyone, and nothing else. Only synthetic providers have been tested; a staging run with each real provider remains a production gate.

## Planned demo-specific use (30 November 2026)

Google and Microsoft are selected for the hosted demonstration only. See [ADR 0016 amendment](0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026). Reuse the multi-provider flow, qualifying Microsoft's multitenant issuer and personal/work account behavior without weakening validation. Company provider selection, invitation and issuer/subject membership binding remain unchanged. Real-provider testing pending.
