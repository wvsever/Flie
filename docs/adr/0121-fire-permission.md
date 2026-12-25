# ADR 0121 — Fire permission and safety information in a customer's business

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it keeps no document or signature, blocks nothing and sends nothing. The owner said "I want everything" about the proposed tickets BC48 to BC63 that day. Register entry: [D-1c8d5f27-b794-43f5-a891-a863cdf7c359](../decisions-details.md#d-1c8d5f27-b794-43f5-a891-a863cdf7c359). Built locally with synthetic data; nothing is deployed. This is an AI reading of the saved texts, not legal advice, and no specialist has validated it.

## Context

A crew that welds or grinds in a working bakery, shop or school may need the customer's written permission first. The Code of well-being at work, art. III.3-28, asks for a document signed by the customer, its prevention adviser and the contractor when the works add a risk. The customer gives its fire-safety information (art. III.3-27), and the contractor tells the risks of its own works and passes the customer's information on (Well-being Act, art. 10, § 1). The federal labour ministry says this chapter also applies to building works by a single contractor at a customer who employs people there ([BC61](../belgian-construction/bc61.md)). Today it is a paper filled in at the gate, and the office does not know whether it was signed.

## Decision

- **One optional record per work order,** on its own page from the site's work orders. It starts with two marks: in a customer's business that stays in use, and work that can cause fire. The rest appears only with the first mark.
- **Asked next:** whether the customer employs people there (yes, no, not known), the kind of work, the company's own risks and measures, the days the risks were sent, the customer's information was received and passed on and the signed copy came back, the validity written on it, and where the paper is kept.
- **A sheet for the customer** in Dutch, French or English, whatever the screen's language: the company's part filled in, and empty lines for the customer's part, the validity, the watching time and the signatures. The Code sets no period, so Flie suggests none.
- **A question on the ready-to-start check** for the office and the site's supervisor on the planned day: no signed copy recorded, one that ended before or starts after that day, or not known whether the customer employs people. It is a question and not a gap, because the customer decides whether its permission is needed. The shift is planned and published, and hours are recorded, all the same.
- **No question** for a private house, a customer without employees, or a site outside Belgium.
- **With another contractor in the project's chain,** the page and the sheet say that the site rules may apply instead and to ask the prevention adviser. Flie does not decide it.
- **Who:** administrators and the supervisor of the site that day. The assigned worker gets 403, so the crew's screens stay as they are.
- **Kept** in `work_order_fire_permissions` (migration 0171) with a version, and deleted with the work order. The audit event says which fields were set, never their values.

## Consequences

The recorded risk assessment ([ADR 0089](0089-site-safety-records.md)) is a reference, not a text, so a button adds a line that refers to it.

Not built: a photo of the signed copy (it shows names and signatures, so it would be a company setting that starts off), a covering letter, and passing the customer's instructions on through crew messages.

Unknown: whether an electronic signature is enough. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Holding the work until the paper is recorded.** Turning a rule into a block needs the owner and a specialist, and the customer may decide that no permission is needed.
- **A default validity and watching time.** Insurers use different ones and the Code sets neither.
- **Marking a customer or a site.** One site can hold both kinds of work; the paper is about one job.

## Amendment: a photo of the signed copy (24 December 2026)

Built as a company choice that starts off ([ADR 0189](0189-photos-of-events-and-signed-papers.md)). A covering letter and passing on the customer's instructions through crew messages are still not built.

## Amendment: a covering letter (24 December 2026)

The office can tick a covering letter that prints in front of the sheet, in the sheet's language. It names the works, the place and the planned day, asks the customer to fill in part 2 before the works begin, and with a fire risk to fill in and sign part 3. The customer's name and address and the company's contact are empty lines, because the work order does not hold them.

The letter names the Code (arts. III.3-27 and III.3-28) only as "if you employ people there". It leaves that sentence out when the customer employs nobody there or the site is outside Belgium. With other contractors on the project it says that the site rules may apply instead. Nothing is stored or sent. Passing on the customer's instructions through crew messages is still not built.

## Amendment: the customer's instructions to the crew (25 December 2026)

On the planned day and the day before, the page links to the site's crew messages ([ADR 0034](0034-crew-messages.md)) with a safety note already started: the work's name and that instructions from the customer follow. The sender adds the instructions, any translations, and sends it. Crew messages go out for today or tomorrow only, so the link shows only then.

The started text travels in the browser's history entry, is used once and is not in the address. Sending does not fill in "Passed on to the crew on": the person still records that day, because only they know that the note held the customer's instructions.
