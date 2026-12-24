# BE1 — Belgian evidence matrix and signing probes

[Back to the backlog](../implementation-plan.md#ticket-be1)

**Priority** P0 · **Depends on** A0

## Deliverable and acceptance

Complete Belgian evidence matrix above for CIAW and CIaO. Confirm the legal instrument for the start date, the current contract of each web service and the CIaO place-of-work rule for a fixed reader. Use synthetic keys for a local CIAW SOAP security probe and a CIaO client-assertion signing probe. Report feasibility for each adapter separately, open questions, access prerequisites and recheck date.

**Status:** done for the public documents on 30 November 2026. The [source manifest](../belgium-sources.md) lists every contract with its version, URL and SHA-256; their reuse terms are unclear, so no copy is committed. [belgium.md](../belgium.md) records, with sources, both services' operations, fields, error and remark codes, timing, lookup and correction rules, the fixed-reader place of work and the security profiles: CIaO is OAuth client credentials with a signed JWT; CIAW is SOAP with an STS-issued SAML holder-of-key token, signed to WS-Security with RSA-SHA256 and exclusive canonicalisation. Both signing probes run in workerd with Web Crypto and no library, at about 1 ms per CIaO assertion and 4 ms per 200-item CIAW envelope locally; an independent canonicaliser and XSD validation confirm the CIAW output ([EV-14c0067c-539c-4d20-a93d-d4c3b4ee61ce](../test-and-release-evidence-details.md#ev-14c0067c-539c-4d20-a93d-d4c3b4ee61ce)). No separate backend is needed unless the CIAW key turns out to be bound to a hardware token. The start date's instrument is the royal decree of 16 September 2026, which sets 1 January 2027 while RSZ announces its service from 1 April 2027, an administrative date. Still unknown: what applies between those dates, the CIaO 2.0.0 contract and activity codes, and what needs portal access ([Q-a3193671-d875-40d7-b64e-74d1e3040143](../open-questions-details.md#q-a3193671-d875-40d7-b64e-74d1e3040143)). Recheck on any specification change and before BE3. Nothing has been sent to RSZ.
