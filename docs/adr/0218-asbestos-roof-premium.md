# ADR 0218 — The Flemish premium for an asbestos roof replaced under solar panels

Status: accepted by the agent on 30 December 2026, for [BC111](../belgian-construction/bc111.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed.

## Context

Flanders pays "een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking" and new solar panels, on an unheated building that is not a home (`flemish-energy-decree-2010`, art. 6.4.1/5/2, § 3; the paragraph is the same in the versions of 1 January 2026 and 1 January 2027). A wrong order of dates or a missing line on the roofer's papers can cost the whole premium.

## Decision

- **A page per project, not a kind of work on the invoice.** The ticket proposed a new kind in the premium rules of [ADR 0088](0088-renovation-premium-sheet.md). Those rules serve private customers' homes, invoice by invoice, and this premium excludes homes and spans several invoices, two requests and a number of years. So it is one record per project (`project_roof_premiums`, migration 0322), for administrators.
- **What the office types:** four answers on the building, the roof area cleared, the areas per kind of asbestos (for the papers only, because a covering and its underlay are one roof), the panels, the prices of removal and disposal without VAT, six days, and which of eleven statements it found on the papers. It is stored as one JSON object that the server checks field by field. A day may be planned.
- **What Flie works out in the browser:** € 12 per m², capped at removal and disposal once both prices are known; whether the panels reach a tenth of the cleared roof; the last day of the first request (31 December 2029), of reporting the panels (three months after they go into service, two years after the first request, 30 September 2031) and of asking for the payment (three months after reporting, 31 December 2031); and a warning when the panels ran before the first removal invoice, when the quotation or that invoice is over two years older than the first request, or when the panels were reported before it.
- **No sheet** for a home, a heated building, a building of 2006 or later, a rebuild, or a project without a site in Flanders.
- **No certificate number.** The page notes only that the installer's number was found, so it holds no personal data.
- **Reached from Sites**, under a project with a Flemish site, when the company keeps energy evidence (`energyEvidence`, off by default, [ADR 0117](0117-energy-evidence.md)). No further company choice.

## Not built

Taking the m² per kind and the declaration number over from the asbestos record; the sector protocol for asbestos removal, which asks fewer papers.

## Consequences

Whether another premium can be combined, and the network operator's form, are not known, and the page says so. This is an AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-3abc26d6-36c9-4ab9-bb7b-e75df8dfec38](../evidence/ev-3abc26d6-36c9-4ab9-bb7b-e75df8dfec38.md).

## Amendment, 31 December 2026: a reminder of the next last day

Accepted by the agent within [BC111](../belgian-construction/bc111.md).

- **The Overview of administrators** names the project, the step and its last day: the first request, reporting the panels, or asking for the payment. Only the step whose day comes first is named, from 60 days before that day until 30 days after it. Both numbers are a choice, no legal period. After those 30 days it stops, because the premium is then probably lost and the page still says so.
- **The weekly office e-mail** counts the same premiums and names no project ([ADR 0137](0137-office-registers.md)).
- **Same rules, twice.** The page works out the days in the browser and the server does so in `roof-premiums.ts`; a test compares both.
- **A closed site counts as well.** The panels are reported and the payment is asked after the works, when the site may be closed. The page used to say then that no site was in Flanders; it no longer does.
- **No reminder** for a building the answers rule out, or once the payment is asked. As on the page, a day typed ahead counts as done.

No migration, no new data. Evidence: [EV-3d004eb5-9a2a-45ca-b598-db52bd85903c](../evidence/ev-3d004eb5-9a2a-45ca-b598-db52bd85903c.md).

## Amendment, 31 December 2026: prices, area and first invoice from the project's own papers

Accepted by the agent within [BC111](../belgian-construction/bc111.md). Page only: no migration, no new data.

- **The office says which lines of an accepted quotation are the removal and the disposal.** Flie guesses nothing from their words. It then fills in both prices without VAT.
- **The area comes from one removal line in m².** With more than one it stays as it was, because a covering and its underlay lie on one roof and count once.
- **The first invoice for the removal** is chosen from the project's issued invoices; Flie does not know which one bills it.
- **Nothing is saved** until the office saves the form. A field nothing was chosen for keeps what was typed.
- **The day the quotation was signed stays typed**: Flie records when a quotation was accepted, which can be another day.

Evidence: [EV-94770fe0-ff37-42f3-b92f-a19f6133c4db](../evidence/ev-94770fe0-ff37-42f3-b92f-a19f6133c4db.md).
