# Customer access, first slice (BC18), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: customer access, first slice (BC18), 3 December 2026** — Local only, synthetic data, no real identity provider. [ADR 0029](../../adr/0029-customer-access.md#first-slice-3-december-2026), migrations 0036 and 0037. `npm run check` after merging `main`: pass in 342.1 s, with 863 backend tests in the Workers pool and 21 on the Node.js host, 350 frontend tests, 148 browser tests, 11 demo browser tests, and the first download at 299.85 kB of the 300 kB budget. To stay within it, the staff pages send a device that last held a customer session straight to the customer area, which asks the server and forgets the device's note when the session has ended.

| Check | Actual result |
|---|---|
| Every staff route called with a customer session (`customer-boundary.test.ts` enumerates the route table) | Pass: none answers 2xx beyond what an anonymous request gets |
| A member session on customer routes | Pass: 401 |
| A customer reading or flagging a visit on another project, or a project before or after its access dates or archived | Pass: 404 |
| Planned visits, worker names, times, hours, costs and the street address in the customer's answer | Pass: never included; the answer has exactly the contract's fields |
| Customer invitation preview, acceptance, single use, expiry and revocation; deactivation revoking sessions and pending invitations | Pass |
| A customer invitation for a member's identity, and the reverse | Pass: refused as `identity-in-use` |
| Repeated create, visit change and flag with the same id; stale version; second open flag | Pass: same result; 409; 409 |
| Nightly retention with an archived site that has a visit | Pass: the site is kept and the run completes |
| Browser, phone and desktop (`customers.spec.ts`): an administrator invites a customer, grants a project, adds and moves a visit; the customer sees "moved from …", says they cannot be there; the office resolves it; axe passes | Pass |
| A customer opening staff pages or the sign-in page | Pass: stays in the customer area, with no staff menu, worker names, hours or address |

**Not yet evidenced** — Sign-in through a real provider, including a code by email ([Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1](../../open-questions-details.md#q-23f01140-0b5c-4d64-a89f-2533f2a81ee1)); the Worker's own callback route for customers is covered at the application level against the synthetic provider, not over HTTP. Native review of the Dutch and French texts. A screen-reader test of the customer area.
