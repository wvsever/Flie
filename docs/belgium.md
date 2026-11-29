# Belgian statutory attendance integration

Status: research baseline, not a certified implementation. Verified official overview on 2026-11-29; recheck before implementation and production.

Belgian social security announces that Check In and Out at Work (CIaO) will apply to covered construction/immovable-property work and ready-mixed concrete deliveries from 1 April 2027. Existing Checkinatwork (CIAW) remains relevant before the change and for applicable sectors. Determine applicability and actual site requirements using current official guidance, not merely an internal project price. Verify exact thresholds, exceptions, registration actions (including break rules where applicable), actor authorization, transition arrangements and effective dates. Do not treat planned features as compliance certification.

## Workers without a company email, Flie login or personal phone

Reviewed 29 November 2026. Resolve the applicable regime for the activity, declared site and date first. A worker record can exist without a login. A company email address plays no role in selecting the statutory channel. The actor who initiates an event, the worker whose attendance is registered and the organisation authorised to transmit it are distinct.

| Regime and activity | Who acts and when | Route for a worker without a Flie account or personal phone |
|---|---|---|
| CIAW, currently covered construction | Register the person for each working day before work begins. The worker or an authorised representative can register using a supported channel. | An authorised employer or representative can use the official service. For a posted worker with an applicable Limosa L1, RSZ describes a representative, colleague or team leader scanning the L1 QR. Verify the employer, worker identifier and declaration before filing. A supervisor role in Flie alone grants no government mandate. [CIAW procedure](https://www.socialsecurity.be/foreign/working_in_belgium/en/checkinatwork.html) |
| CIaO, covered cleaning | The worker personally records the start, end and applicable rest breaks at the workplace in real time. The employer supplies a means of registration. | The worker may use their own badge on an employer-provided reader connected to the web service. A foreman may help operate the equipment. Bulk crew entry cannot substitute for each worker's action. [Employer instructions](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/how-to-register.htm) |
| CIaO, covered construction and ready-mixed concrete deliveries from 1 April 2027 | RSZ announces personal, real-time arrival and departure for covered worksites at or above €500,000 total works excluding VAT. Use the construction event rules. | The worker can register with a badge or other employer-provided means on a qualified system. The official smartphone route is also available. The RSZ leaflet describes its authentication options and geolocation requirement. [Construction worker leaflet](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/ciao_leaflet_nl.pdf) · [Scope and date](https://www.socialsecurity.be/citizen/nl/static/applics/check-in-and-out-at-work/index.htm) |

### What happens on site

1. Identify the worker and actual employing or contracting entity, including for subcontractors. Keep the restricted provider identifier and declaration mapping separate from the Flie login and timesheet. Verify the required identity and sender mandate for that channel. A badge token only locates the enrolled worker record.
2. For the official CIaO smartphone service, a declaration QR or URL selects the workplace. The worker authenticates separately. RSZ lists itsme or MyGov and, for non-Belgians, eIDAS or email TOTP. Follow the portal's enrolment instructions. A Flie site QR, a personal badge and a Limosa L1 QR serve different purposes. Keep optional internal site suggestions separate from the official channel's geolocation instructions.
3. For a shared CIaO reader, show the site and action and require the individual worker's own interaction. Associate it with the correct employer and qualified channel. Clear the worker view between uses. Missing mapping, failed connectivity or an unqualified reader leaves official registration unresolved. Keep internal hours available, show the official alternative or incident procedure and reconcile before retry. An offline timesheet must never become a silently backdated filing.
4. Until the appropriate adapter and channel pass BE3, direct the worker or responsible representative to the official route or an already operational employer system. Never display a successful Flie government registration based on a local badge tap.

### Simulation and release checks

- **BE1:** confirm current authority documents, sender mandates, identifier requirements for domestic and posted workers, allowed lookup/correction and outage instructions per regime. Verify whether the CIaO contract imposes location fields on the specific badge channel; smartphone instructions alone do not establish that mapping.
- **BE2:** synthetic cases cover no email, no login, no phone, a shared reader used by consecutive subcontractors, a revoked badge and a missing declaration. A foreman's crew operation makes zero CIaO calls. A CIAW representative scenario requires a valid mandate. Test cleaning breaks and the construction cutover separately.
- **BE3:** in authorised simulation, demonstrate the approved badge channel with a worker's own action, successful receipt and later processing remarks, ambiguous timeout and reconciliation. Record the environment, activity, specification version and redacted result. Include the official fallback in the pilot language. No production or simulation access was exercised in this documentation review. [CIaO web service and simulation](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm)

## Adapter contract
Domain interface: determine capabilities, register permitted attendance action, look up/reconcile status, correct/cancel only when officially allowed. Use separate adapters for CIAW and CIaO; mock adapter for development. Do not invent endpoint paths, authentication assertions, certificate schemes or field mappings; generate/validate against official WSDL/OpenAPI and current manuals. Verify worker/site identifiers and required authorisation. Keep regulatory configuration versioned by effective date and jurisdiction.

## Workflow and failure handling
Record explicit user attendance action with capture time. Submit only authorised events under current rules. Persist pending state before request and confirmed state only on documented positive acknowledgement. Separate rejection from unknown outcome; reconcile an unknown outcome before retry. Use upstream idempotency features if available. Do not silently backdate, batch fictional events, or register workers solely from planned hours. If network/provider fails, display official registration fallback instructions and preserve an internal event only as such. Keep an audit trail with minimal sensitive information. Respect real-time/on-site requirements.

## Prerequisites
- Verify organisation registration, delegation, communication channel activation (Chaman where applicable), test certificates and production authorisation.
- Establish precise SOAP/REST security requirements and compatibility with Worker crypto/runtime and free CPU limits. If incompatible, isolate integration in a separately reviewed backend.
- Keep credentials server-side; no real identifiers or certificates in repository. Use official simulation and synthetic data with explicit permission.
- Verify response semantics, idempotency, timezones, error handling, retry/correction windows, production endpoints and data retention. Maintain simulation evidence and a fallback runbook.

## Authoritative references
- https://www.socialsecurity.be/citizen/nl/static/applics/check-in-and-out-at-work/index.htm
- https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm
- https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/who.htm
- https://www.socialsecurity.be/foreign/working_in_belgium/en/checkinatwork.html
- https://rest-documentation.socialsecurity.be/
- https://apiportal.socialsecurity.be/
