# Permit expiry reminders by e-mail to the company's own mailbox

[Back to the decision index](../decisions.md)

## D-abd2c1ef-a27c-40f2-b2b0-543df39abbba

**Permit expiry reminders by e-mail to the company's own mailbox**

**Status** — Accepted by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](d-5976a360-08f0-45f3-8a76-b0a6ea58eac6.md); built locally with synthetic data and the mock mail provider.

**Decision and reason** — When an administrator turns it on, the nightly run e-mails each site permit whose last day comes within the company's reminder period, with no later permit of the same kind recorded, once per permit and last day, to the sender address the installation already configured for its mail provider (ADR 0028). The office plans from its inbox, and the Overview only helps when someone opens Flie. Sending to the company's own mailbox adds no personal data and no processor: members have no address in Flie, the provider already receives that address, and the permit facts are company data. Each send is recorded before it leaves and the provider receives its key, so a repeated run sends nothing twice; a failure is retried on later nights. A demo never sends. Advice only: the e-mail says Flie does not know whether a permit is needed or still valid.

**Alternatives considered** — E-mail to each administrator or a typed list of addresses, which would store members' addresses and send them to the provider, a change to personal-data handling left to the owner; one digest e-mail a night, which is harder to make idempotent per permit; a second cron, which the free tier allows but the existing nightly run makes unnecessary; working the selection out in the browser, which cannot run at night.

**Affected tickets** — BC16.

**Owning detail** — [ADR 0052](../adr/0052-permit-reminders-by-email.md)
