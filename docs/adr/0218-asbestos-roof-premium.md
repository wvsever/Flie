# ADR 0218 — The Flemish premium for an asbestos roof replaced under solar panels

Status: accepted by the agent on 30 December 2026, for [BC111](../belgian-construction/bc111.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed.

## Context

Flanders pays "een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking" and new solar panels, on an unheated building that is not a home (`flemish-energy-decree-2010`, art. 6.4.1/5/2, § 3; the paragraph is the same in the versions of 1 January 2026 and 1 January 2027). A wrong order of dates or a missing line on the roofer's papers can cost the whole premium.

## Decision

- **A page per project, not a kind of work on the invoice.** The ticket proposed a new kind in the premium rules of [ADR 0088](0088-renovation-premium-sheet.md). Those rules serve private customers' homes, invoice by invoice, and this premium excludes homes and spans several invoices, two requests and a number of years. So it is one record per project (`project_roof_premiums`, migration 0322), for administrators.
- **What the office types:** four answers on the building, the roof area cleared, the areas per kind of asbestos (for the papers only, because a covering and its underlay are one roof), the panels, the prices of removal and disposal without VAT, six days, and which of eleven statements it found on the papers. It is stored as one JSON object that the server checks field by field. A day may be planned.
- **What Flie works out in the browser:** € 12 per m², capped at removal and disposal once both prices are known; whether the panels reach a tenth of the cleared roof; the last day of the first request (31 December 2029), of reporting the panels (three months after they go into service, two years after the first request, 30 September 2031) and of asking for the payment (three months after reporting, 31 December 2031); and a warning when the panels ran before the first removal invoice, when the quotation or that invoice is over two years older than the first request, or when the panels were reported before it.
- **No sheet** for a home, a heated building, a building of 2006 or later, a rebuild, or a project without an active site in Flanders.
- **No certificate number.** The page notes only that the installer's number was found, so it holds no personal data.
- **Reached from Sites**, under a project with a Flemish site, when the company keeps energy evidence (`energyEvidence`, off by default, [ADR 0117](0117-energy-evidence.md)). No further company choice.

## Not built

Taking the areas, prices and declaration number over from the invoice, the quotation and the asbestos record; reminders; the sector protocol for asbestos removal, which asks fewer papers.

## Consequences

Whether another premium can be combined, and the network operator's form, are not known, and the page says so. This is an AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-3abc26d6-36c9-4ab9-bb7b-e75df8dfec38](../evidence/ev-3abc26d6-36c9-4ab9-bb7b-e75df8dfec38.md).
