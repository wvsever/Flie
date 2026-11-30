# ADR 0020 — How the CIAW adapter could sign, and whether to build it

Status: accepted by the project owner for ticket BE2, 30 November 2026 (option C). Register entry: [D-79544ca0-6f91-4515-acf6-3f96215f2bbf](../decisions-details.md#d-79544ca0-6f91-4515-acf6-3f96215f2bbf). 
## Context

CIAW (Checkinatwork, SOAP `PresenceRegistration` v1.11) registers a worker's daily presence on covered construction sites until the CIaO start date, which RSZ announces as 1 April 2027 and Flie configures as `CIAO_START_DATE` ([belgium.md](../belgium.md#ciaw-web-service)). Each call needs two signed messages:

- A WS-Trust request to the security token service, signed to the X.509 token profile.
- The business call itself, signed holder-of-key with the returned SAML 1.1 assertion. Both use exclusive canonicalisation and RSA-SHA256.

BE1's probe showed this can run in a Worker, but only with Flie's own canonicaliser and signing code. The project's rule against implementing authentication cryptography itself excludes that in production code.

CIAW also asks for a qualified GlobalSign "Personal Class 3 pro" certificate. Whether GlobalSign issues it with an exportable key or only on a hardware token is unknown.

## Options

| | A. Audited library in the Worker | B. Separate signing host | C. Official route only, no CIAW adapter |
|---|---|---|---|
| How | `xmldsigjs` 3.1.0 (MIT, PeculiarVentures, maintained in November 2026) signs with Web Crypto and supports exclusive canonicalisation. It needs a DOM, `@xmldom/xmldom` 0.9 (MIT), registered once. Flie would build the SOAP envelope, WS-Security header and the holder-of-key key reference around it. `xml-crypto` 6.4.0 (MIT) is the other mature library, but it is written for Node's `crypto`, which a Worker supports only in part. | A small program next to the company's certificate signs, or relays, the two messages. The Worker sends it the unsigned envelope over an authenticated channel. | Where CIAW applies, the official attendance page tells the administrator to register through the official Checkinatwork service and records nothing. The resolver, lifecycle and mock stay, so an adapter can be added later without changing them. |
| Works with a hardware-token certificate | No: a Worker cannot use a key that cannot leave the token | Yes | Not affected |
| Own cryptography in Flie | None, but the WS-Security and SAML holder-of-key structure around the library is Flie's own and needs review | None in the Worker; the host's library choice decides | None |
| What a small company runs | Nothing extra beyond the certificate | An always-on host it must patch, secure and keep reachable, beside the certificate | Nothing extra |
| Useful for | About four months for construction, longer only if the start date moves | The same four months | Permanently: CIaO replaces CIAW for construction |
| Effort before BE3 | A probe of `xmldsigjs` with a holder-of-key reference in a Worker, then the adapter, fixtures and the STS assertion cache | Designing, building and documenting a second deployable | Small |

Neither library has a published independent security audit that this review found. Their maturity rests on wide use. `xml-crypto` has had signature-wrapping vulnerabilities fixed, which matters when verifying, not when signing.

## Decision

**C.** Build no CIAW adapter now. A company with covered construction before the CIaO start date registers daily presence through the official Checkinatwork service, as it can today. Flie's official attendance page then shows the CIAW decision with a pointer to that service, never a submission or a success.

Reasons:

- The adapter would serve construction for about four months.
- Its certificate may force a second host, which conflicts with Flie's low-cost, single-Worker installation.
- It could not be proven before BE3, which itself needs a registered company.
- CIaO, which applies for good, already has an adapter.

**If the owner chooses to build it:** take option A with `xmldsigjs` if the certificate's key can be exported, and option B only if it cannot. Start with a Worker probe of `xmldsigjs` producing the STS request and a holder-of-key signature, verified independently as in BE1.

## Contributing a CIAW adapter

Flie is open source, so a construction company that wants CIAW automated before the start date can build the adapter and contribute it. The owner accepted this on 30 November 2026. It should follow these rules:

- **Ports:** implement `OfficialAttendanceProvider` for `ciaw` in `backend/src/integrations/ciaw/`, as the CIaO adapter does (ADR 0018). The resolver, lifecycle and administrator's page already handle CIAW presence through the mock.
- **Signing:** use option A, `xmldsigjs` in the Worker, if the certificate's key can be exported. Use option B, a separate signing host, only if it cannot. Never use Flie's own canonicaliser or signing code.
- **Identifiers:** take the national number and company number from the restricted store (ADR 0019). Take the declaration reference from the site's declaration.
- **Off by default:** keep the adapter behind its own flag and credentials, unset in every configuration in the repository.
- **Tests:** test it with invented fixtures. Pass BE3 in simulation with the contributing company before any production use.
- **Records:** record the design in a new ADR that amends this one.

## Consequences

- The meat sector still uses CIAW, but Flie does not model it; the resolver already sends it to review.
- If `CIAO_START_DATE` is moved far into the future, this decision should be revisited.
- The mock CIAW provider stays for tests of the lifecycle and the administrator's page. No installation can enable a real one.
