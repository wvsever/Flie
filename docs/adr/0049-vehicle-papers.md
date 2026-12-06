# ADR 0049 — A vehicle's papers: typed end dates with a reminder and a note on the plan

Status: accepted by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), for the first slice of ticket [BC45](../belgian-construction-plan.md#ticket-bc45), which the project owner accepted on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). The slice changes no sign-in, session or security rule, adds no data about a person, turns no legal rule into a block, spends nothing and calls no government service. Built locally with synthetic data. Nothing here has been validated by a specialist.

## Context

A van or crane on a Belgian road needs a valid periodic inspection certificate, and an exceptional vehicle needs a prior authorisation that states its own validity. When the paper runs out and the vehicle is still planned, nobody in Flie is told. Flie already keeps vehicles, who holds them on which days ([ADR 0021](0021-vehicles-and-mileage.md)) and their emission facts ([ADR 0035](0035-low-emission-zones.md)), and it already reminds the office of site permits before they end and notes them on the plan ([ADR 0036](0036-site-permits.md)).

What the saved texts say, as an AI reading that no specialist has checked ([legal sources](../legal-sources.md#sources)):

- Royal decree of 15 March 1968, arts. 23 and 23ter (`vehicle-technical-royal-decree-1968`): periodic inspection, with six-monthly, yearly and two-yearly bands. The regions have amended art. 23ter since 2014 and the saved copy mixes their versions, so no interval is safe to compute.
- Royal decree of 2 June 2010, arts. 5 and 7 (`exceptional-vehicles-royal-decree-2010`): a prior authorisation for an exceptional vehicle, stating its validity, by category. The Walloon decree of 21 March 2024 (`walloon-exceptional-vehicles-decree-2024`) repeals most of the 2010 decree in Wallonia and gives five years for category 1, one year for category 2, four months for category 3 and two months for category 4; the 2010 decree's header and the project's reading disagree on which region repealed it.
- Not covered by a read text: light vans (N1) specifically, trailers, tachograph calibration and insurance. Tachograph duties stay with research candidate [REG-713a4cb4](../regulations-details.md#reg-713a4cb4-e70e-449d-ae4b-e43a3f9cf067).

## Decision

- **What is recorded.** Per vehicle, an administrator records papers of two kinds: the *inspection certificate* and an *exceptional-transport authorisation*. Each has its "valid until" date (required, typed from the paper), an optional reference of up to 40 characters and, for an authorisation only, the category it states (1 to 4, optional). At most 50 papers per vehicle, ended ones included, and only for an active vehicle. A reference and a date, never a copy of the document.
- **Flie computes nothing from the law.** No inspection interval from a first registration or a category, and no validity from a category. The category is kept as the paper states it and nothing reads it. Flie checks nothing with an inspection station or a road authority.
- **Changes.** A paper is corrected or renewed in place against its version; a later end date is audited as an extension, anything else as a change. The vehicle and kind do not change. A paper recorded by mistake is removed against its version. Every change writes an audit event naming the vehicle, the kind and the version, never the reference, category or dates.
- **Who sees it.** Administrators only, as for vehicles themselves: `GET`, `POST /vehicle-papers` and `PATCH`, `DELETE /vehicle-papers/{id}`. Supervisors and workers get 403; an unknown vehicle or paper answers 404. The papers are a section under each vehicle on **Vehicles**; there is no new page or menu entry.
- **The reminder, in Flie and not by e-mail.** The Overview on Today, for administrators, lists papers of active vehicles whose last day is today or within the reminder period, unless a later paper of the same kind (and, for an authorisation, the same category) is recorded for that vehicle. The period is the one the company already sets for site permits under **Settings** (1 to 90 days, 14 until changed); its help text now names vehicle papers too. One setting keeps Settings short; a separate one can follow if companies ask.
- **The note on the plan, worked out in the browser.** For the week on screen, the Plan lists each vehicle held, on a day with a shift, by the worker planned that day, when that day is after the last day of the latest inspection certificate recorded for the vehicle: "inspection certificate ended on …", the days and who holds it. Recording a later certificate clears it. A vehicle with no certificate recorded shows nothing, since Flie does not know its interval. Authorisations are reminded but not noted on the plan: Flie does not know which trip is an exceptional transport.
- **Advice only.** Nothing blocks publishing the plan, assigning a vehicle or recording a trip ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).
- **Workers see nothing new.** Their screens are unchanged.
- **Retention and privacy.** A paper is company data about a vehicle, not about a person, and is in no person's export or erasure. Papers whose last day is before the cutoff of ended-record retention are deleted with the nightly run, as site permits are ([ADR 0012](0012-record-retention.md)), and all papers of an archived vehicle go just before the vehicle itself does. Their audit events go with the audit period once the paper no longer exists.

## Consequences

Migration 0082 adds the `vehicle_papers` table. The API gains the four routes above, in `contracts/openapi.yaml`. The Vehicles page, the Overview and the Plan each gain a section, all in lazily loaded pages, so the first download does not grow (299.07 kB of 300 measured after the change). Screens are in English, Dutch and French. Demo data records a certificate for van 1 that ends on its driver's first planned day from today, a certificate for van 2 that runs for months, and an invented category 3 authorisation on the pick-up. Each read stays within Cloudflare's free tier: Vehicles makes one more read, and the Overview and the Plan one each, plus the vehicle list only when a paper (for the Plan, a certificate) is recorded.

## Not in this slice

- The driver's "certificate ends on …" on the vehicle a worker picks for mileage, off by default and switched on under **Settings → Company choices** ([ADR 0045](0045-company-choices.md)).
- Links to the regional inspection and authorisation pages: no official page was recorded with a date, and none is invented.
- Reminders by e-mail, which would reuse [BC36](../belgian-construction-plan.md#ticket-bc36)'s mechanism once built.
- Any computed interval or validity. Gate: the three regional versions of art. 23ter are recorded first ([FEAT-26ff22a2-f655-4601-abcb-674cf45d367d](../feature-details.md#feat-26ff22a2-f655-4601-abcb-674cf45d367d)).
- Insurance, tachograph calibration, trailers and other papers no read text covers.
