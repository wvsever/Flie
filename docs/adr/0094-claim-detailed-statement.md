# ADR 0094 — The detailed statement behind a claim on a public works contract (BC25)

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it holds project data, blocks nothing, files nothing and moves no money. The owner accepted the ticket on 5 December 2026. Register entry: [D-580fa086-7e79-4a8b-8605-c76217410ea0](../decisions-details.md#d-580fa086-7e79-4a8b-8605-c76217410ea0). Built locally with synthetic data; nothing is deployed. This is an AI reading of the saved text, not legal advice, and no specialist has validated it.

## Context

[ADR 0082](0082-public-works-contracts.md) records a claim as an amount and its days. Under the royal decree of 14 January 2013, art. 95, § 1, the contractor hands over a dated and signed claim based on a detailed statement of the works. The statement can hold (1) the quantities carried out under the items of the priced list, (2) quantities above the presumed ones, (3) additional works on a written order, and (4) works at unit prices the contractor proposed and the authority has not accepted yet. The authority checks the statement and may correct it (§ 2).

## Decision

- **One page per claim**, linked from the claim, for administrators. A supervisor still sees days without amounts and gets no statement.
- **Items come from the project's accepted quotations.** The office types the quantity carried out in this claim. An item keeps its line over amended quotation versions. Without a quotation, or for an item outside it, the office types the item once; later claims know it from the earlier statement.
- **The browser adds up.** Quantities of the claims received before, the total to date, the amount per line (rounded to the cent, as on an invoice) and the part above the listed quantity. Nothing is refused for passing that quantity: the decree has a place for it.
- **Two other kinds of line**: work on a written order, and work at a proposed price.
- **A copy, not a link** (`public_claim_lines`, migration 0131). A saved line keeps its text, unit, price and listed quantity, so a statement already handed over does not change with the quotation.
- **Saving sets the claim's amount** to the statement's total. When the amount is typed differently later, the page says so. Removing the statement keeps the amount. Both go through the claim's version.
- **The document** shows the saved lines with an open day and signature, printed by the browser. Flie neither dates nor signs it, because the contractor does so when handing it over.
- **The contract reference goes into the e-invoice file.** For a project marked as a public works contract, the e-invoice card fills in the contract's reference, which the office can change or empty. The file carries it as the contract reference of Peppol BIS Billing 3.0 (section 11.3.4, `cac:ContractDocumentReference`). When the contract cannot be read, the card says so.
- **A longer request for lists of lines.** A statement of 300 lines does not fit the API's 16 KB body limit, and neither did a quotation version of 200. These two routes now accept 256 KB; every other route keeps 16 KB.

## Consequences

The lines go with their claim, also in the retention run. The audit names the claim and the number of lines, not amounts or text.

Approved hours as a source, a proposal from recorded material, a CSV of the statement, price revision and the authority's corrections came later, see the amendments; a project billed both by progress invoice and by claim gets a note since 25 December 2026 ([BC10](../belgian-construction/bc10.md)). The contract documents can ask for another form, and whether an authority wants more references on the e-invoice was not read.

The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Taking quantities from approved hours or booked materials.** They are not the items of a priced list, so a proposal would often be wrong.
- **Storing the quantity to date.** Correcting an earlier claim would leave it stale; a correction can also be a negative quantity in the next claim.
- **A separate amount next to the statement.** Two totals for one claim would drift apart.

## Amendment, 24 December 2026: a proposal from recorded material

Accepted by the agent within the ticket. An item can show the material crews recorded on the project's work orders in the same unit, up to the day the authority received the claim. A material with the item's own name is chosen at first; otherwise the office chooses. Flie shows the total to date and what the earlier claims do not hold yet, and one button takes that quantity over. The objection above still stands, so nothing is filled in by itself, the page says that material used is not always work carried out, and the choice is not stored. A booking that was taken back does not count, and with 500 bookings or more the page says that older ones are missing. Approved hours stayed out, because they hold no quantity of an item; see the amendment of 27 December for an item that is itself in hours.

## Amendment, 25 December 2026: the statement as a file

Beside **Print**, the saved statement downloads as a CSV file, made on the device: per line the kind, description, unit, unit price, the listed, earlier, current and cumulative quantity, what passes the list, and the amount. Extra work has no listed or earlier quantity, so those columns stay empty. It holds what the printed document holds; an authority can still ask for its own form.

## Amendment, 25 December 2026: the price revision

Accepted by the agent. When the contract has a revision clause (royal decree of 14 January 2013, art. 38/7), the claim asks for the revised price, so its statement needs that line. The office types the **coefficient p** its contract's formula gives, with at most five decimals, and may type the amount it applies to; without one it applies to all lines of the statement. Flie works out the difference, rounded once to the cent, and keeps it as **one line of its own kind** beside the coefficient and that amount (migration 0269). It can be negative. The document and the file show it as an amount without a quantity.

Flie holds no index values and does not say whether a revision is due or which works it covers: the contract documents decide that. The page links to the calculator of [ADR 0068](0068-invoices.md). A coefficient above ten is refused, because a percentage was probably typed.

## Amendment, 25 December 2026: what the authority accepted

Accepted by the agent within the ticket. Evidence: [EV-816289c2-a70d-4b1e-a305-23e7fe5f596a](../evidence/ev-816289c2-a70d-4b1e-a305-23e7fe5f596a.md).

The authority may correct the statement. Its record names the works it accepts for payment and the amount it says is due, and asks for an invoice for that amount within five days (royal decree of 14 January 2013, art. 95, § 2, 2°). Below a saved statement the office types, **only for the lines that were corrected**, the amount accepted without VAT (`accepted_cents`, migration 0270). Flie shows the difference per line and the total with the other lines as claimed, to compare with the record.

- **An amount, not a quantity.** The authority can correct a quantity, a price or a revision, and an amount fits all three. Quantities to date therefore stay as claimed; the page does not lower them in the next claim.
- **The claim stays.** Its amount, the document and the CSV file are what was handed over.
- **A correction belongs to the line as claimed.** It goes when that line's text, price or quantity is changed later, and stays when only other lines change.
- **Not decided by Flie:** whether a correction is right, or what the contractor can do against it.

## Amendment, 27 December 2026: approved hours for an item in hours

Accepted by the agent within the ticket. Evidence: [EV-555cfb80-1ac7-4d79-9ba4-94796c2c6597](../evidence/ev-555cfb80-1ac7-4d79-9ba4-94796c2c6597.md).

Hours are still no quantity of a wall or a gutter. An item the contract pays **by the hour** is different: its quantity is hours, and Flie holds them. Such an item now offers the approved hours at the project's sites beside the recorded material in hours. `GET /projects/{id}/stop-hours` ([ADR 0147](0147-stopped-jobs.md)) takes a last day, here the day the authority received the claim.

- **The office chooses.** Nothing is chosen at first and nothing is filled in by itself. The page says that the total covers all workers and all kinds of work, and fits one item only.
- **Less the earlier claims,** as with material, so hours approved late come in the next claim.
- **None for a long job.** The server reads at most 371 days. For a longer job a part of the hours, less all earlier claims, would propose too little, so the page proposes none and says why.
- **One total without names.** The statement never shows who worked.
