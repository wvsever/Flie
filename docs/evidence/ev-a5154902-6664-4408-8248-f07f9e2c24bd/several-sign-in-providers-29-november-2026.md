# Several sign-in providers, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: several sign-in providers, 29 November 2026** — The change that adds [ADR 0014](../../adr/0014-several-sign-in-providers.md). `npm run check`: pass after merging into `main` on 30 November 2026, with 439 backend tests, 94 frontend tests, 14 smoke checks and 84 browser tests. Local Miniflare D1 and two synthetic providers; no real provider was contacted.

| Check | Actual result |
|---|---|
| A chosen provider receives the authorization request and its issuer is bound to the new member | Pass |
| A code issued by one provider, returned on an attempt started with another | Pass: refused as unauthenticated |
| The same subject at a second provider | Pass: 403, treated as a different person |
| A provider id the installation does not offer, or no choice when several are offered | Pass: 422 on the `provider` field |
| A provider removed from the configuration while an attempt is open | Pass: the attempt expires |
| A provider list or secret object that cannot be read, or an invalid, repeated or oversized entry | Pass: no provider is offered |
| `GET /auth/methods` with two providers | Pass: ids and names only |
| Sign-in page with two providers, viewed in a mobile browser | Pass: one button per provider |
| Deployment configuration rendered with one provider and with a list | Pass: both produce a readable configuration |

**Not yet evidenced** — A real provider of any kind. The full redirect through a provider in a browser. Linking a second identity to an existing member, which is not built.
