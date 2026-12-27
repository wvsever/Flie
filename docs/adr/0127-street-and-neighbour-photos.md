# ADR 0127 — Photos of the street and the neighbours, and access over their land

Status: the owner accepted ticket [BC54](../belgian-construction-plan.md#ticket-bc54) on 24 December 2026 ("I want everything, but analyse the open items with subagents"), knowing that it needs a choice on privacy. That it is a company choice, off by default, and everything else here was accepted by the agent that day under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6) and has not been put to the owner in detail. Built locally with synthetic data; nothing is deployed. Register entry: [D-8378d60c-46f1-455a-9146-4c18e0b8330a](../decisions-details.md#d-8378d60c-46f1-455a-9146-4c18e0b8330a). Migration `0179_site_condition.sql`.

## Context

A crack next door or a broken kerb is blamed on the contractor, and nobody can show what it looked like before. A scaffold on a neighbour's land is often arranged orally. A photo tied to an address can say something about the people who live there. The [analysis of 24 December 2026](../open-items-2026-12-24/2-sites.md) has the sources.

## Decision

- **A company choice, off by default** (`neighbour_photos`): **Settings → Company choices → Street and neighbours before the work** ([ADR 0045](0045-company-choices.md)). Photos inside a neighbour's home need a second choice, also off. While it is off nothing new is recorded and the site page shows nothing; what exists can still be removed, and is still exported and deleted on time.
- **Rounds, places, photos.** A round is before or after the work, on a day. It holds places ("number 14, front wall"), each with a remark and up to five photos. With both kinds of round, the last of each stand side by side, matched by the words of the place.
- **No names of neighbours.** The forms ask for an address or a place and say not to type names; free text can still hold one.
- **Who:** administrators on every site, a supervisor on a site they supervise today. Everyone else gets 404, the crew included. A supervisor removes only what they recorded.
- **Offline:** rounds, places and photos wait on the phone and arrive once, under ids chosen there. The page must have been opened once with a connection. The moment a photo was taken is the phone's own clock and is labelled so, beside the server's moment of receipt.
- **Printouts,** made in the browser: the report with room for both signatures, an invitation for a visit, a privacy note for the neighbours, and the access notice in the client's name. The photos can be downloaded together for the authority's own system.
- **Access notices** (Civil Code, art. 3.67, § 2): address, purpose, days, part of the land, protection, the day sent, the answer and the day the land was left as it was. The right belongs to the neighbouring owner, so the letter is the client's. Administrators record them; Flie sends nothing.
- **Advice only.** [Start notices](../belgian-construction-plan.md#ticket-bc11) names a coming site without photos from before the work or with a notice not sent. No shift or start is refused.
- **Region's line** on road works: Brussels asks for photos before the start notice, in its own system; Wallonia for a joint record at least seven days before the start, only when the condition is disputed; Ghent's rule covers infrastructure works. Without a recorded region no line is shown.

## Privacy

- **Retention:** the years the company chose, 1 to 30, 5 by default, after the site's latest round or notice day, deleted on 1 January, also while the choice is off. No official period was found.
- **Export:** the rounds, places and photos a member recorded are in their export.
- **Erasure:** a member's photos stay, under "Former member" and a number. They show a street or a house, not the member, and are the company's evidence. This differs from snag photos, which are deleted with the member.
- **Neighbours** have no account. The privacy note tells them what is kept, how long and whom to ask; an administrator removes a photo, a place or a round at once, with its stored files.
- Audit events hold the record's id and version, never what was typed.

## For the owner or a specialist

The legal ground for these photos and the balance of interests; whether five years is right; and whether a member's photos may stay after erasure.

## Not in this slice

A link from **Today**; blurring faces or number plates; sending the invitation or the letter; a claim or a finding on who caused damage; cities other than Ghent. No specialist validated the readings, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Reusing work-order photos.** Rejected: those belong to a task and the crew sees them.
- **Always on.** Rejected: photos of other people's homes should be the company's own choice.

## Amendment: by e-mail (24 December 2026)

An administrator can e-mail the invitation from the same page, as a company choice that is off by default ([ADR 0190](0190-letters-by-email.md)). Since 26 December 2026 the notice of access can be e-mailed to the client too, who signs and sends it.
