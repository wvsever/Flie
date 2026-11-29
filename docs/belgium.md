# Belgian statutory attendance integration

Status: desk review of the official sources on 29 November 2026. Not a certified implementation and not legal advice. No simulation or production access was used. Recheck before any implementation and before activation.

## Position

Flie records internal hours. It makes no official registration. Until an adapter passes BE3, Flie makes no official registration and says so. Flie builds two adapters ([D-c6725738-dbf8-4fc3-b344-2e4d1ae609ec](decisions-details.md#d-c6725738-dbf8-4fc3-b344-2e4d1ae609ec)). The Checkinatwork (CIAW) adapter serves construction until the CIaO start date, after which RSZ no longer accepts those registrations there. The Check In and Out at Work (CIaO) adapter serves badge readers from that date. Where no adapter is enabled, the worker registers in the government service and Flie points to it.

## What the regulation says

| Topic | Rule | Source |
|---|---|---|
| Legal basis | Welfare Act of 4 August 1996, chapter V, section 4 (arts. 31bis to 31octies), amended by the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131. Cleaning falls under the Programme Act of 26 December 2022. | [Programme Act 2026](https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel) · [RSZ employer page](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/index.htm) |
| Start date | RSZ states that the obligation takes effect on 1 April 2027 for works in immovable property (except cleaning) and for the delivery of ready-mixed concrete. Arts. 129 and 131 of the Act as published say "on the date set by the King and at the latest on 1 January 2027". The instrument that moved the date to 1 April 2027 was not found in this review. Confirm it before relying on the date. | [RSZ employer page](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/index.htm) · [Programme Act 2026](https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel) |
| End of CIAW for construction | From the start date it is no longer possible to register works in immovable property in Checkinatwork. CIAW continues for the meat sector. | [RSZ Checkinatwork page](https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/index.htm) |
| Threshold | Places where works are carried out with a total amount, excluding VAT, of €500,000 or more. Under CIAW the obligation starts as soon as the amount is reached, at the start or during the works. Cleaning uses the declaration-of-works thresholds: €30,000 with no subcontractor, €5,000 with one, none with two or more. | [RSZ employer page](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/index.htm) · [CIAW construction works](https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/construction-works.htm) |
| What is registered | Construction from the start date: IN at each arrival on the site and OUT at each departure. Rest breaks are not registered. Cleaning: start, end and rest breaks. | [RSZ citizen page](https://www.socialsecurity.be/citizen/nl/static/applics/check-in-and-out-at-work/index.htm) · Act art. 124 and 127 |
| Who registers | Each person registers personally, immediately and on site: employees, self-employed, temporary agency workers, student workers and trainees. The employer may not register its workers and nothing can be registered in advance. | [Who](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/who.htm) · [How to register](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/how-to-register.htm) |
| Duties of the company | Every contractor and subcontractor ensures that each person it sends can register before entering or leaving, provides a compatible registration means, and ensures its subcontractors and their workers are registered. The user company provides the means to a temporary agency worker. | Act art. 126 · [Who](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/who.htm) |
| Channels | Smartphone: the employer's own app, a QR code or link from the employer that opens CIaO, or the CIaO online service directly. Badge or another means of the employer that transmits through the web service. | [Construction leaflet](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/ciao_leaflet_nl.pdf) |
| Sign-in and location on the official smartphone routes | itsme or MyGov. Non-Belgians use eIDAS or email TOTP. Geolocation must be on. Android 8 or iOS 16 and later. | [Construction leaflet](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/ciao_leaflet_nl.pdf) · [How to register](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/how-to-register.htm) |
| Forgotten registration | No registration exists and it cannot be put right. | [Procedures v5.0](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/procedures_nl.pdf) |
| Technical failure | A fault in the employer's or vendor's system: use another channel, such as the online service. An outage of third-party infrastructure or of CIaO itself: no registration is required for its duration, which must be verifiable, and the person registers at the next moment. A forgotten phone or an empty battery: no registration, with a risk of sanction. | [Procedures v5.0](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/procedures_nl.pdf) |
| Corrections | Only for listed remarks, by web form to RSZ, within 30 days of the registration date, with evidence. | [Procedures v5.0](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/procedures_nl.pdf) · [RSZ citizen page](https://www.socialsecurity.be/citizen/nl/static/applics/check-in-and-out-at-work/index.htm) |
| Vendor software | RSZ certifies no vendor solution. Using one does not remove the company's liability. | [Web service](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm) |
| Sanctions | The CIAW sheet lists €600 to €6,000 criminal or €300 to €3,000 administrative per infringement, by role. The amended article 132/1 of the Social Criminal Code and the amounts for the new regime were not read. | [CIAW responsibilities and sanctions](https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/documents/pdf/sancties_N.pdf) |

Not read in this review: the consolidated Dutch text of arts. 31bis to 31octies, the retention and consultation rules, the release notes after web service 1.4.1, the OpenAPI file and the CIaO construction FAQ if one exists. The CIaO FAQ read here dates from 15 October 2025 and covers cleaning.

## What Flie does

1. **Internal hours stay separate.** A Flie start or stop alone is never an official registration. An official registration is a separate, explicit action through an enabled adapter and shows the authority's own result.
2. **Official link on the site.** An administrator can store the site's official CIaO link or QR target, which the declaring contractor receives for the declaration of works. Today shows **Register official attendance** next to **Start work** when a link is stored. It opens the government service, where the worker signs in and registers. Flie sends nothing and stores no result. This needs no mandate, certificate or national number. It works with or without an adapter. It is a proposal for BE2 and awaits the project owner's agreement under [Q-aa539a33-b63a-44f1-b236-c10c0d8795dd](open-questions-details.md#q-aa539a33-b63a-44f1-b236-c10c0d8795dd).
3. **CIAW adapter until the CIaO start date.** An authorised employer or representative registers a worker for the working day before work begins, and can change or cancel an advance registration until the end of that day. The adapter refuses construction registrations for dates from the configured CIaO start date.
4. **CIaO adapter from the start date.** Only the worker's own action on a qualified reader is sent. Nobody may register for another person, so foreman crew entry stays internal.
5. **No late filing.** The CIaO web service refuses a registration more than 10 minutes old and a forgotten registration cannot be corrected. An offline Flie event is never sent to CIaO, even after reconnect. A CIAW registration is due before work begins and is never backdated.
6. **Wording.** README, release notes and the app state which adapter, if any, is enabled and that Flie alone does not fulfil the attendance registration duty.

## CIAW web service

From the RSZ Checkinatwork pages and the API portal. Not exercised. The specification itself was not read.

| Topic | Finding |
|---|---|
| Operations | Register and cancel presences at the workplace. |
| Protocol | The API portal lists `PresenceRegistration` version 1.11 as a SOAP service. Confirm the WSDL and the security profile under BE1. |
| Access | The company requests a GlobalSign certificate and creates a technical user. Tests run in the simulation environment. |
| Data per registration | The worker's national register number, or the Limosa L1 number for a person not insured in Belgium; the company number; the workplace number from the declaration of works; the registration date. |
| Timing | Daily, before the person starts work. Registration in advance is allowed and can be changed or cancelled until the end of the day it relates to. No check-out exists. |
| Who may register | The worker, or an employer, representative, colleague or team leader with secured access. A posted worker can use the QR code on the Limosa L1. A supervisor role in Flie grants no government mandate. |
| End of use | RSZ accepts no registrations for works in immovable property in CIAW from the CIaO start date. |

Sources: [CIAW how to register](https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/how.htm) · [CIAW in English](https://www.socialsecurity.be/foreign/working_in_belgium/en/checkinatwork.html) · [API portal](https://apiportal.socialsecurity.be/)

Consequences for the adapter: SOAP with a certificate-based security profile may not fit a Worker. BE1 measures it, and if it does not fit, the adapter runs in a separately reviewed backend as the prerequisites below allow. The adapter holds national register or Limosa numbers in the restricted mapping.

## CIaO web service

From the REST user manual version 1.4 of 3 September 2026, which integrates release 2.0.0, and the RSZ REST documentation. Not exercised.

| Topic | Finding |
|---|---|
| Endpoints | Simulation `https://services-sim.socialsecurity.be/REST/presenceRegistration/v1`, production `https://services.socialsecurity.be/REST/presenceRegistration/v1`. Tests run in simulation. Production holds only registrations of work actually performed. |
| Version | The web service page lists OpenAPI 1.4.1 and release notes 1.7 of 11 December 2025. The manual refers to release 2.0.0. Establish the current contract and whether it covers construction under BE1. |
| Access | The company registers on the portal, appoints a main access manager and activates the REST channel in Chaman with a certificate. Calls use OAuth 2.0 client credentials with a signed JWT client assertion. The access token is valid for 10 minutes. No SOAP or XML signature is involved. |
| Whose certificate | A vendor's certificate suffices to send registrations. Consulting registrations and remarks needs the customer's own certificate. Each company runs its own Flie installation, so it would use its own. |
| Registration call | `POST /presenceRegistrations/registerInBulk`, up to 200 items. Each item carries the time, the worker's national register number (`ssin`, 11 digits), `IN` or `OUT`, the employer's enterprise number or foreign VAT number, the place of work as WGS84 coordinates or an address, and the 13-character reference of the declaration of works. |
| Real time | A registration delayed by more than 10 minutes is not accepted. |
| Result | Each registration is stored with validity `PENDING`, then `VALIDATED` or `FAILED`. `FAILED` means stored with remarks, for example a missing Dimona or Limosa, two consecutive INs, an OUT without an IN in the previous 24 hours, no GPS coordinates or a late receipt. It does not mean refused. A refused item returns an error list instead. |
| Remarks | Computed asynchronously. Poll at most once every 5 seconds while pending. A daily batch recomputes remarks on later days. |

Consequences for an adapter: it must hold each worker's national register number and the declaration reference, which the [data model](data-model.md) keeps in a separate restricted mapping. It needs the place of work as coordinates or an address. Whether a fixed badge reader may send the site address instead of a device position is to be confirmed under BE1. The signed JWT should fit a Worker's Web Crypto, to be measured under BE1.

## Workers without a company email, Flie login or personal phone

Reviewed 29 November 2026. Resolve the applicable regime for the activity, declared site and date first. A worker record can exist without a login. A company email address plays no role in selecting the statutory channel. The actor who initiates an event, the worker whose attendance is registered and the organisation authorised to transmit it are distinct.

| Regime and activity | Who acts and when | Route for a worker without a Flie account or personal phone |
|---|---|---|
| CIAW, covered construction until the CIaO start date | Register the person for each working day before work begins. The worker or an authorised representative can register using a supported channel. | An authorised employer or representative can use the official service. For a posted worker with an applicable Limosa L1, RSZ describes a representative, colleague or team leader scanning the L1 QR. Verify the employer, worker identifier and declaration before filing. A supervisor role in Flie alone grants no government mandate. [CIAW procedure](https://www.socialsecurity.be/foreign/working_in_belgium/en/checkinatwork.html) |
| CIaO, covered cleaning | The worker personally records the start, end and applicable rest breaks at the workplace in real time. The employer supplies a means of registration. | The worker may use their own badge on an employer-provided reader connected to the web service. A foreman may help operate the equipment. Bulk crew entry cannot substitute for each worker's action. [Employer instructions](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/how-to-register.htm) |
| CIaO, covered construction and ready-mixed concrete deliveries from 1 April 2027 | RSZ announces personal, real-time arrival and departure for covered worksites at or above €500,000 total works excluding VAT. Use the construction event rules. | The worker can register with a badge or other employer-provided means on a qualified system. The official smartphone route is also available. The RSZ leaflet describes its authentication options and geolocation requirement. [Construction worker leaflet](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/ciao_leaflet_nl.pdf) · [Scope and date](https://www.socialsecurity.be/citizen/nl/static/applics/check-in-and-out-at-work/index.htm) |

### What happens on site

1. Identify the worker and actual employing or contracting entity, including for subcontractors. Keep the restricted provider identifier and declaration mapping separate from the Flie login and timesheet. Verify the required identity and sender mandate for that channel. A badge token only locates the enrolled worker record.
2. For the official CIaO smartphone service, a declaration QR or URL selects the workplace. The worker authenticates separately. RSZ lists itsme or MyGov and, for non-Belgians, eIDAS or email TOTP. Follow the portal's enrolment instructions. A Flie site QR, a personal badge and a Limosa L1 QR serve different purposes. Keep optional internal site suggestions separate from the official channel's geolocation instructions.
3. For a shared CIaO reader, show the site and action and require the individual worker's own interaction. Associate it with the correct employer and qualified channel. Clear the worker view between uses. Missing mapping, failed connectivity or an unqualified reader leaves official registration unresolved. Keep internal hours available, show the official alternative or incident procedure and reconcile before retry. An offline timesheet must never become a silently backdated filing.
4. Until the appropriate adapter and channel pass BE3, direct the worker or responsible representative to the official route or an already operational employer system. Never display a successful Flie government registration based on a local badge tap.

### Simulation and release checks

- **BE1:** confirm current authority documents, sender mandates, identifier requirements for domestic and posted workers, allowed lookup/correction and outage instructions per regime. Verify whether the CIaO contract imposes location fields on the specific badge channel; smartphone instructions alone do not establish that mapping.
- **BE2:** the official link opens the stored CIaO address and sends nothing. For the optional adapter, synthetic cases cover no email, no login, no phone, a shared reader used by consecutive subcontractors, a revoked badge, a missing declaration and an event older than 10 minutes, which is never sent. A foreman's crew operation makes zero CIaO calls. A CIAW representative scenario requires a valid mandate and is refused for a date on or after the CIaO start date. Test cleaning breaks and construction arrival and departure separately.
- **BE3:** in authorised simulation, demonstrate the approved badge channel with a worker's own action, successful receipt and later processing remarks, ambiguous timeout and reconciliation. Record the environment, activity, specification version and redacted result. Include the official fallback in the pilot language. No production or simulation access was exercised in this documentation review. [CIaO web service and simulation](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm)

## Adapter contract
Domain interface: determine capabilities, register permitted attendance action, look up/reconcile status, correct/cancel only when officially allowed. Use separate adapters for CIAW and CIaO and a mock adapter for development. Do not invent endpoint paths, authentication assertions, certificate schemes or field mappings; generate/validate against official WSDL/OpenAPI and current manuals. Verify worker/site identifiers and required authorisation. Keep regulatory configuration versioned by effective date and jurisdiction.

## Workflow and failure handling
Record explicit user attendance action with capture time. Submit only authorised events under current rules. Persist pending state before request and confirmed state only on documented positive acknowledgement. Separate rejection from unknown outcome; reconcile an unknown outcome before retry. Use upstream idempotency features if available. Do not silently backdate, batch fictional events, or register workers solely from planned hours. If network/provider fails, display official registration fallback instructions and preserve an internal event only as such. Keep an audit trail with minimal sensitive information. Respect real-time/on-site requirements.

## Prerequisites
- Verify organisation registration, delegation, communication channel activation (Chaman where applicable), test certificates and production authorisation.
- Measure the CIAW SOAP security profile and the CIaO OAuth client assertion and REST calls against Worker crypto/runtime and free CPU limits. If incompatible, isolate integration in a separately reviewed backend.
- Keep credentials server-side; no real identifiers or certificates in repository. Use official simulation and synthetic data with explicit permission.
- Verify response semantics, idempotency, timezones, error handling, retry/correction windows, production endpoints and data retention. Maintain simulation evidence and a fallback runbook.

## Authoritative references
- https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel
- https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/index.htm
- https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/how-to-register.htm
- https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/procedures_nl.pdf
- https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/index.htm
- https://www.socialsecurity.be/citizen/nl/static/applics/check-in-and-out-at-work/index.htm
- https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm
- https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/who.htm
- https://www.socialsecurity.be/foreign/working_in_belgium/en/checkinatwork.html
- https://rest-documentation.socialsecurity.be/
- https://apiportal.socialsecurity.be/
