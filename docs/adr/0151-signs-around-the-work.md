# ADR 0151 — Signs around the work: who answers, the rounds and the calls

Status: accepted by the agent on 24 December 2026 for [BC87](../belgian-construction/bc87.md), which the project owner accepted that day ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)) on condition that personal data "must be encrypted and it must be possible to delete it". Migration `0204_sign_records.sql`. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

A contractor with a container or a closed lane must keep the signs right the whole time, and someone must answer when the police call. After a storm nobody can show who checked the signs. The texts are on the ticket's page.

## Decision

- **A company choice, off by default** (`signRounds`, [ADR 0045](0045-company-choices.md)), and only on a site with a street permit ([ADR 0036](0036-site-permits.md)). A round, contact or call on a site without one is refused.
- **Three kinds of record:** the person who answers for the signs with a telephone number (a worker or somebody outside), a round (day, hour, reason, in order or a remark, photos), and a call (received, on site, repaired). Only administrators write contacts.
- **A round is one tap** for today, with the hour by the phone. Nothing is filled in beforehand, a day without a round stays empty on the printed sheet, and a day no permit covers asks for none.
- **No location** is asked or kept.
- **What the page says about the law:** only Walloon sites read that a check every day is required, without a written record. Elsewhere it names the ministerial decree of 7 May 1999 until 1 June 2027, when the road code behind it ends, and then says to ask the road manager. Ghent's rule for infrastructure works stands beside it. Flie never says that signs comply.
- **Training:** a safety record of the kind `road-signs` ([ADR 0039](0039-safety-qualifications.md)). The form suggests an end five years later, from the Flemish standard specification SB250, which is a contract text and not law. A site can require the kind.

## Personal data

- **Encrypted** as [ADR 0153](0153-encrypted-personal-records.md) says: names, numbers, days, hours, remarks and calls are sealed. Readable in the database are the record's id, site, kind, the worker it names, who recorded it, the day its period starts, its version and its times. Without the installation's key nothing is stored.
- **Deleted in four ways,** none of which needs the key: by a person, one by one or for the whole site at once; when the worker who is the contact is erased; by the nightly run after the company's years, 1 to 10, 5 by default; and with the site. All work while the choice is off.
- **Five years is this agent's choice.** No text read gives a period; the page says to ask the insurer.
- **Export:** a worker's export holds their contact record, and a member's export the rounds, calls and photos they recorded, readable. Without the installation's key it still names each record, as one Flie could not read.
- **After erasure of a member** the rounds, calls and photos they recorded stay under "Former member": they are the company's evidence about signs.
- **Photos of a round are encrypted too**, with the same key, before they reach the storage bucket, and opened when somebody in scope asks for one. Their size, type and a fingerprint stay readable. The page still asks to keep people out of them.
- **What stays in clear.** Who recorded a record and which worker a contact is are kept as ids, which the export and erasure need. A round or photo recorded without a signal waits readable on that phone until it is sent; otherwise the phone keeps only the permits of this page, not contacts, rounds or calls.

## Alternatives considered

- **A further part of the permit's record**, readable in the database. Rejected by the owner's condition.
- **Position at the round.** Rejected: no location tracking.

## Consequences

Not built: a reminder that today's round is missing, workers making rounds, and other towns than Ghent. The public demo has no key, so it leaves this choice off. For a specialist: the keeping period, whether rounds help in a claim, and the rules after 1 June 2027. The Dutch and French texts need a native speaker's review.

## Amendment, 26 December 2026: no round recorded today

While the choice is on, the Overview names each active Belgian site where a permit covers today and no round is recorded for today, with the day of the last one; administrators see every site, supervisors their own. A permit alone asks for no round: a site counts once a round was ever recorded there, or when it lies in Wallonia, the one region where a daily check was found in the law. That limit is this agent's choice, so that a parking ban does not give a line every day. The line says "yet" and never that a rule is broken. It uses the readable day a round's keeping period counts from, so nothing is decrypted and nobody is named. Without the key there is no line, as no round can be recorded. Still not built: other towns than Ghent. Workers can make rounds since the second amendment of this day.

## Second amendment, 26 December 2026: workers record a round

Accepted by the agent; no migration. Built locally with synthetic data.

- **A company choice, off by default** (`workerSignRounds`, under what a worker's phone shows, [ADR 0045](0045-company-choices.md)), which works only while `signRounds` is on. Today then shows each site the worker is assigned to that day and where a street permit covers the day, with "in order", or "not in order" and a remark (`GET /me/sign-rounds`).
- **They add, and nothing more.** The card says whether a round was recorded today, never by whom. Contacts, calls, other rounds, photos, changes and removals stay with the office and the site's supervisor, who read who made the round.
- **Without a signal** the round waits on the phone, as a supervisor's does. The server takes it for a day the worker was on that site, at most 7 days ago; that number is this agent's choice. A round that arrived before is confirmed again, also after the worker left the site.
- **Same record, same rules:** encrypted, no location, the company's years, in the member's export, and under "Former member" after erasure.
- The card says to call the supervisor at once when something is dangerous. Flie sends no message about a round that is not in order.
