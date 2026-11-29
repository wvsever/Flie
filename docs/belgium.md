# Belgian statutory attendance integration

Status: research baseline, not a certified implementation. Verified official overview on 2026-11-29; recheck before implementation and production.

Belgian social security announces that Check In and Out at Work (CIaO) will apply to covered construction/immovable-property work and ready-mixed concrete deliveries from 1 April 2027. Existing Checkinatwork (CIAW) remains relevant before the change and for applicable sectors. Determine applicability and actual site requirements using current official guidance, not merely an internal project price. Verify exact thresholds, exceptions, registration actions (including break rules where applicable), actor authorization, transition arrangements and effective dates. Do not treat planned features as compliance certification.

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
