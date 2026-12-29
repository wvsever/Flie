# ADR 0067 — Itemised quotations, versions and the project budget

Status: accepted by the agent on 7 December 2026 for the first slice of ticket [B1](../commercial-and-hosting-options.md#ticket-b1) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data; nothing is deployed. Register entry: [D-95bf27ec-6d38-47f7-8251-9e29a63142f1](../decisions-details.md#d-95bf27ec-6d38-47f7-8251-9e29a63142f1). [Amended by the agent on 15 December 2026](#amendment-tax-per-rate-15-december-2026): tax is grouped per rate. [Amended by the agent on 23 December 2026](#amendment-one-tax-code-list-23-december-2026): quotations and invoices share one list of tax codes, and an invoice can bill an accepted line.

None of the owner's exceptions applies: nothing is deployed, paid, filed or sent; sign-in, sessions and personal-data handling are unchanged (a quotation holds member ids and company figures only, no customer contact data); no legal rule becomes a block; and no owner decision is reversed.

## Context

B1 asks for itemised quotations with labour, materials, machine hours, quantities, units and tax codes, versioned, sent for review, and the accepted one frozen as the project budget. Its acceptance: an amendment preserves the accepted version; workers cannot read cost rates or margins; rounding is recomputed and tested from line to total. Three later tickets read what this builds: B2 compares the budget with actual costs, B3 invoices against accepted quantities and links invoice lines to quotation lines, and BC10 and BC24 add Belgian VAT treatment, extras and private-customer contract checks to the quotation page. Projects already exist ([ADR 0030](0030-project-chain.md) hangs the chain on them); the materials ledger ([ADR 0026](0026-materials-ledger.md)) fixed quantities as whole thousandths and a unit list; customer signatures ([ADR 0027](0027-customer-signatures.md)) bind a snapshot to the version a customer confirmed.

The codebase has three roles. Only administrators manage company records, customers and money; there is no separate office role.

## Decision

- **A quotation is a series of versions.** A quotation belongs to one project; a project may have several (a main job and, later, extras). Each version has a number from 1, a title, a state and lines. The states are *draft*, *in review* (sent), *accepted* and *rejected*. A draft may be sent; a sent version may be accepted or rejected; nothing else moves. At most one version per quotation is open (draft or in review), enforced by a partial unique index.
- **Only a draft changes.** Saving a draft replaces its title and all its lines in one batch against its version number. A sent, accepted or rejected version is never written again: every update statement names `state = 'draft'` or `state = 'in-review'`, a line is inserted only while its version is a draft, and an API test compares the accepted version before and after an amendment field by field.
- **An amendment is a new draft.** It copies the lines of the version it starts from (normally the accepted one, or a rejected one) under new ids; each copy names the line it came from in `sourceLineId`, so B2, B3 and BC10 can follow a line across versions. A line id that belongs to another version cannot be reused (`409 mutation-reused`).
- **The budget.** The accepted version with the highest number is the quotation's part of the project budget (`budgetRevisionId` on every read); the project's budget is the sum of its quotations' budgets before tax, worked out in the browser. An earlier accepted version stays as it was and is shown as superseded. No state is written to the earlier version, so "frozen" stays true.
- **Lines.** Each line has a kind (labour, material, machine, other), a description (1 to 200 characters), a quantity in whole thousandths (as [ADR 0026](0026-materials-ledger.md)), a unit, a price per unit and an optional cost per unit in whole euro cents, and a tax code. The units are the materials ledger's eleven plus *hour*, *day* and *lump sum*: machine hours are a machine line in hours. Discount lines, negative amounts, price revisions and texts per line are not in this slice.
- **Tax codes are the company's own.** An administrator records a label and a rate in hundredths of a percent (0 to 100%). Flie ships no rate: the regulations register does not record the standard VAT rate's instrument and effective date, and BC10 will add the VAT treatment of each line with its sources. A code's label and rate never change once made; another rate is another code, and the old one is archived (it stays on lines that already name it, but cannot be chosen for a new or changed line). Each line also copies the label and rate when it is saved, so a frozen version reads on its own. The demo company's two codes are the demo company's entries, labelled as such.
- **One rounding rule, in the browser and on the server.** (1) Each line's amount is quantity × unit price ÷ 1000, rounded half up to a whole cent; its cost the same from the cost per unit. (2) The rounded line amounts are added per rate, and each rate's tax is that sum × rate ÷ 10,000, rounded half up once (per tax code until the [amendment of 15 December 2026](#amendment-tax-per-rate-15-december-2026)). (3) Net is the sum of the rounded lines, tax the sum of the per-rate taxes, gross is net plus tax. Amounts are never negative, so half up and half away from zero agree. Products are worked out with BigInt; a line is capped at €100,000,000 and a version at 200 lines, so every total is a safe integer. Cost and margin (net minus cost) are known only when every line has a cost; otherwise they show *unknown*. The browser shows the totals while a draft is typed; the server ignores any amount or tax field sent, recomputes each line on save, and stores the version's net, tax, gross and cost when it is sent. Tests compare both implementations with an exact reference over every half-cent boundary and 50 random versions of 200 lines.
- **Who.** A new permission, `quotations:manage`, granted to administrators only. Supervisors and workers get `403` on every quotation and tax-code route, reads included, so no cost rate or margin reaches them; anonymous requests get `401`. A later supervisor view of an accepted version without costs would be a separate route with its own serialisation.
- **Concurrency and replays.** The browser chooses the ids of a quotation, its first version, an amendment, a tax code and every line. The same creation again answers `200` with what is stored and `replayed: true`; an id reused for something else is `409 mutation-reused`. Saving and moving carry the version number read; a stale one is `409 stale-version`, and the save's batch is rolled back as a whole (a guard statement breaks a CHECK when the version check changed nothing). Repeating the same move against the same version answers the stored version with `replayed: true`.
- **Sending to the customer** is a status and a printable page only: once sent, the quotation page shows a customer copy without costs or margins that the browser prints. Flie sends no e-mail and asks nothing of the customer; the administrator records the customer's answer. A customer's signature on a quotation, as [ADR 0027](0027-customer-signatures.md) does for work orders, is not in this slice.
- **Audit.** Each change writes an audit event naming the record and its version (and the number of lines for a save), never an amount, rate or text.
- **Retention.** Quotations are commercial records that later invoicing will rely on, so this slice deletes none. A project with a quotation is not deleted by the nightly run ([ADR 0012](0012-record-retention.md)) until a later slice sets a period for quotations; their audit events follow their records. Rows hold member ids only, so erasing a person leaves the quotation with the neutral member label. Quotations are company records, not about a person, and are not in a person's data export.
- **Limits.** 50 quotations per project, 50 versions per quotation, 200 lines per version.

### The accepted-quotation line, for B3, BC10 and BC24

`backend/src/domain/quotations.ts` exports the types and the rounding functions; keep them stable.

```ts
interface QuotationLine {
  id: string; // stable for the life of the version; invoice lines link to it
  revisionId: string;
  position: number; // 1, 2, 3 … as shown
  sourceLineId: string | null; // the line of the earlier version it was copied from
  kind: 'labour' | 'material' | 'machine' | 'other';
  description: string;
  quantityThousandths: number;
  unit: QuotationUnit; // materials units + 'hour' | 'day' | 'lump-sum'
  unitPriceCents: number;
  unitCostCents: number | null; // administrators only
  taxCodeId: string;
  taxLabel: string; // copied when saved
  taxRateBasisPoints: number; // copied when saved; 2100 is 21%
  netCents: number; // lineNetCents(quantityThousandths, unitPriceCents)
}
```

An accepted version is read with `GET /api/v1/quotations/{id}`: `budgetRevisionId` names it, and its `lines` and `computed` totals (`QuotationTotals`: net, tax, gross, cost, margin and the subtotal per rate, `byRate`, which was `byTaxCode` until the amendment below) are final. A later slice that needs only the budget may add a narrower read; it must not change these shapes. BC10 attaches VAT treatment per line and extras as further quotations or versions of a project; BC24 attaches its checks to the quotation page and its project facts; neither needs a change here.

## Consequences

Migration `0094_quotations.sql` adds four tables (tax codes, quotations, versions, lines). An administrator has **Quotations** under **More**, with each project's quotations and budget, a form to start one and the tax codes, and a page per quotation with its versions, a line editor for the draft, live totals with cost and margin, the moves, and a printable customer copy. Worker screens are unchanged. The first download is unchanged at 299.07 kB; both pages are lazily loaded administrator routes and their words are in the page catalogues.

Not in this slice: discounts and negative lines, VAT treatment and statements (BC10), contract checks (BC24), a customer's signature or acceptance in the customer area, sending by e-mail, a supervisor's view without costs, deleting or retaining quotations by period, comparing with actual costs (B2) and invoicing (B3).

## Amendment: tax per rate (15 December 2026)

Accepted by the agent on 15 December 2026, with [ADR 0068's amendment of the same day](0068-invoices.md#amendment-what-the-saved-texts-say-15-december-2026), under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data.

- **Why.** B1 grouped tax per tax code, which is per label: two codes at the same rate were rounded apart. Royal decree no. 8, art. 1 (`legal-sources/vat-royal-decree-8-art-1.html`) allows rounding "per goed of dienst, per tarief of anderzins", and Peppol BIS Billing 3.0 (`legal-sources/peppol-bis-billing-3.html`, not law) has one VAT breakdown per category code and rate. Invoices (B3) now group per rate, and a quotation that is later invoiced should total the same way.
- **Built.** `quotationTotals` in `backend/src/domain/quotations.ts` and `frontend/src/app/shared/quotations.ts` add the rounded lines per rate and round each rate's tax once. `QuotationTotals.byTaxCode` is renamed `byRate`, and its entries lose `taxCodeId`; `label` joins the labels of the codes at that rate with " / ". This changes the shape the Decision above said to keep stable. Nothing outside B1 read it yet, and a group of several codes has no single code id. Stored totals of versions already sent keep their figures; only a version with two codes at one rate can differ, by at most a cent per code.
- **Tests.** Two codes at 21% with 2 cents each: per code 0 + 0, per rate 1 cent, in both implementations.
- **Unknown.** As for invoices: EN 16931's rules are not saved (owner item 162). Quotation amounts are never negative, so the direction of halves does not arise here.

## Amendment: one tax-code list (23 December 2026)

Accepted by the agent on 23 December 2026 with [ADR 0068's amendment of the same day](0068-invoices.md#amendment-billing-an-accepted-quotation-line-23-december-2026), under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data.

- **One list.** A tax code recorded on Quotations can be chosen on an invoice line and the other way round. It has a label, a rate, an optional statement printed on invoices, and `active` in place of `archived`. The label and rate still never change. The list, its table and migration 0101 are described in ADR 0068's amendment.
- **Billing.** An invoice line can bill a line of the newest accepted version. `sourceLineId` is followed back to the first version, so what was billed carries over an amendment. The shape of `QuotationLine` is unchanged, and nothing is written to a quotation when it is billed.

## Amendment: extra work the customer answers (24 December 2026)

A quotation can be marked as extra work for one customer ([ADR 0163](0163-extra-work-approved-by-the-customer.md)). Their answer in the customer area moves a sent version to accepted or rejected as the office's own move does, with `decidedBy` null. The office can still record the answer itself.

## Amendment: all prices changed by a percentage (27 December 2026)

Accepted by the agent. After talking to a customer, or to bring an older quotation up to date, the office had to type every price again.

- **On a draft only.** The office lowers or raises every price per unit by a percentage with at most two decimals. Each price is rounded to the cent, so the total can differ slightly from the percentage of the old total.
- **What stays:** the company's own costs, so the margin shows what the change does; a prevention line of a safety plan, which is priced apart ([ADR 0120](0120-quotation-safety-plan.md)); a line without a price.
- **Nothing is stored by the step itself.** It fills the form; the office checks and saves. Undo brings back the prices nobody changed since.
- **The customer sees only the new prices.** A discount line of its own, and negative amounts, stay out: a stored line has no negative price, and billing part of an accepted line builds on that.
- No migration and no server change.

Evidence: [EV-8fd54632-e872-4424-a1cd-5a55cd41f78c](../evidence/ev-8fd54632-e872-4424-a1cd-5a55cd41f78c.md).

## Amendment: the accepted work on the site, without prices (28 December 2026)

Accepted by the agent on 28 December 2026. A supervisor could not see what the customer had accepted and had to ask the office what was sold and how much of it. This is the separate route named under *Who* above.

- **A company choice, off by default** (`siteQuotedWork`, [ADR 0045](0045-company-choices.md)). While it is off the route answers an empty list, administrators included.
- **What is shown.** `GET /worksites/{id}/quoted-work` answers, for each quotation of the site's project, the newest accepted version: its title and number, the day it was accepted, and per line the kind, the description, the quantity and whether it is a prevention measure ([ADR 0120](0120-quotation-safety-plan.md)). A draft, a sent or a refused version is not mentioned.
- **What is not.** No price, cost, tax code, margin or total: the database query does not read them. An amount the office typed in a description or a title does show; the choice says so.
- **Who.** Administrators, and the site's supervisors of today. Workers get `403`, and a supervisor of another site `404`. `quotations:manage` stays with administrators, so every quotation route stays closed to supervisors.
- **For the whole project.** A line belongs to no site, so a project with several sites shows the same list on each, and the card says so. It also says to ask the office before doing anything more or different: only a new version makes extra work billable.
- **Nothing is stored** and no migration is needed. The list is not kept on the phone.

Evidence: [EV-93166b48-46d5-4035-87c6-c604fa664f66](../evidence/ev-93166b48-46d5-4035-87c6-c604fa664f66.md).

## Amendment: a new quotation from an earlier one (28 December 2026)

Accepted by the agent. Every quotation started empty, so the office typed the same lines again for a similar job.

- **When starting a quotation** the office can choose another one, of any project. The first draft then has the lines of that quotation's accepted version, or of its latest one when none was accepted (`copyFromId` on `POST /quotations`). It can be changed like any draft.
- **What is copied:** the kind, description, quantity, price, own cost and tax code of each line, in the same order. The title is proposed too.
- **What is not:** the safety plan and its marked lines ([ADR 0120](0120-quotation-safety-plan.md)), the facts for a renovation premium ([ADR 0166](0166-premium-facts-on-a-quotation-line.md)), the follow-up and the contract checks. They belong to the other customer or home.
- **No link between the two.** `sourceLineId` stays empty, because it follows the versions of one quotation and what was billed on them. A later change to one never reaches the other.
- **Checking stays with a person.** The page says to check every price, cost, quantity and tax code: a rate that fitted one home can be wrong for another. A tax code archived since stays on a copied line, as on an amendment.
- No migration. Administrators only, like every quotation route.

Evidence: [EV-5d5768f9-a344-4263-9fbc-f890022a235e](../evidence/ev-5d5768f9-a344-4263-9fbc-f890022a235e.md).

## Amendment: the signed copy (29 December 2026)

Status: accepted by the agent on 29 December 2026 within [BC69](../belgian-construction/bc69.md), under the owner's wish of 24 December 2026 that Flie covers as much of the office's paperwork as possible. Migration `0316_quotation_signed_copies.sql`.

The office records that a customer accepted a quotation, but the proof stayed on paper. An administrator can now keep the copy the customer signed: a PDF or a photo, at most five per version and 5 MB each.

- **With one version.** A signature stands under one price, so an amended version starts without a copy. A draft takes none.
- **It accepts nothing.** Adding a copy does not change the version's state, and accepting never asks for one. Flie does not read the file.
- **The same files as a company paper's** ([ADR 0137](0137-office-registers.md)): sealed with the installation's key, served as a download, counted in the storage budget. Without the key nothing can be added or opened; removing still works. A table of its own.
- **Administrators only.** A supervisor who reads the accepted work without prices is not shown it, and neither is the customer.
- **When it goes.** Flie does not delete quotations, and this file holds a name and a signature. So a copy closes at once when an administrator removes it or a customer with access to its project is erased, and at night when such a customer was deactivated, or the project archived, longer ago than the period of ended records. The next nightly run deletes row and object. With two customers on one project, erasing one also removes a copy the other signed, because Flie does not know who signed. The page tells the office to keep the original too.
- **A customer's export** names each copy with its project, version, size and day. The office hands over the file itself.

How long a company must keep a signed quotation is not decided here.

Evidence: [EV-3c561541-f0e0-48f6-8c47-3fb7db0592e0](../evidence/ev-3c561541-f0e0-48f6-8c47-3fb7db0592e0.md).
