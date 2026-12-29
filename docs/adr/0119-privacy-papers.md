# ADR 0119 — Draft privacy papers from the settings, and a log of requests and incidents

Status: accepted by the project owner on 24 December 2026 with [BC63](../belgian-construction/bc63.md) ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)), the log included (item 198). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

A company that records working time needs a record of its processing (GDPR, art. 30) and must inform its workers (art. 13) and people whose data came from others (art. 14). It had to turn the [personal data inventory](../privacy-inventory.md) into its own papers, and again after each change of settings.

## Decision

- **Three drafts, in Dutch, French or English**, under **Settings → Privacy papers**, for administrators: the processing record, a notice for the company's own workers, and one for people of others. The language is that of the paper, not of the screen.
- **The browser writes them** from what the server reports: company choices that change what is kept, the retention periods, which kinds of records exist, and which services are connected. Never a name, a count or a secret. A kind is listed when its choice is on or when such records are held, so switching a feature off does not hide what is still kept.
- **What Flie does not know is a marked blank**, such as "legal basis: to complete": the contact, a data protection officer, transfers, what happens when someone gives no data, the company's own measures, and the legal basis per kind of record. Flie suggests no legal basis. The company's answers are saved once and used in every draft.
- **Not a stored document.** The office prints a draft or downloads it as a file a word processor opens. **Keep as our draft** stores the settings it was made from (`privacy_papers`, migration 0168); the page then lists each later change with its old and new value. A draft made from settings that changed meanwhile is refused (409 `settings-changed`).
- **A new company choice must be classified.** `PRIVACY_CHOICES` on the server names every choice, and the code does not compile until a new one is added. A test checks that the browser has words for each one the papers follow.
- **The log is a company choice, off by default** (`privacy_log`, migration 0169). A request: day received, what is asked, the worker or a typed name, whether two more months were announced, what was decided and when it was finished. An incident: when the company noticed, whether the authority was informed and when, when the people were told, and what happened.
- **Dates, not judgments.** A request shows one month after receipt, or three when extended (art. 12(3)); a day that the month does not have becomes its last day. An incident shows 72 hours on the clock after noticing (art. 33(1)). "Not informed" needs a written reason, because every incident is documented (art. 33(5)). Flie informs nobody.
- **Privacy of the log.** Administrators only. A finished line is deleted after the company's own number of years, 1 to 30; five is the agent's choice, because no text read gives a number. An open line stays. A request is in that worker's export; erasure clears its text and keeps the dates. The audit never holds a name or a text.

## Consequences

The papers cover Flie only, not the company's other files or tools, and say so. They give no opinion on whether the company complies or needs an impact assessment. When a feature starts to keep something new, `privacy-papers-data.ts` changes together with the inventory.

The company's answers appear as typed in every language. A person's request can be typed with a name that is not in Flie; an erasure request for that person means removing or editing the line by hand.

The Overview and the weekly office e-mail warn of an open request or incident and of changed settings ([ADR 0171](0171-open-paperwork-reminders.md)). Not built: the notification form of the authority, a register for processors, and the papers for the company's customers. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Storing the finished papers.** The company completes and signs them outside Flie; a second copy would go out of date.
- **Suggesting a legal basis per kind.** It depends on the company, and a wrong suggestion would be copied unread.
- **Counting the month and the 72 hours in working time.** Regulation 1182/71 can move a last day that falls in a weekend. The earlier day is the safe one to show.

## Amendment: a notice for customers (24 December 2026)

A fourth draft tells customers what is kept about them. It gives what articles 13 and 14 ask, because the data can come from the customer or from whoever asked for the work on their behalf, such as an architect or a property manager. It lists only the kinds of records about customers, and leaves out recipients that receive nothing about them.

Whether a customer must give the data is a blank of its own (`customerDuty`), because the answer for workers is another one. It is stored with the other answers, without a migration.

The processing record now also names customers when the company keeps after-sales files or a maintenance register or e-mails letters, and says that a photo of the work can show the customer's home. The notification form of the authority is still not built.

## Amendment: who else receives the data (28 December 2026)

Accepted by the agent for [BC63](../belgian-construction/bc63.md). Every draft ended its list of recipients with a blank that no answer could fill. No migration: the list is one more of the company's answers.

- **What the law asks.** The processing record names the categories of recipients (GDPR, art. 30(1)(d)), the notices the recipients or their categories (arts. 13(1)(e) and 14(1)(e)). Processing by a processor is set out in an agreement, "De verwerking door een verwerker wordt geregeld in een overeenkomst of andere rechtshandeling" (art. 28(3)), in writing, which includes electronic form (art. 28(9)). An AI reading; no lawyer checked it.
- **What the company fills in**, for at most 30: a name, what for, whether it gets data about workers, customers or both, whether it handles the data on the company's behalf or for its own purposes, and the day of the agreement with a processor.
- **On the papers.** The processing record names all of them, with their role and the day of the agreement; a missing day or role stays a marked blank. A notice names only those who get data about its readers, with what for, and says nothing about agreements. The notice for people of others follows the list for workers. While none is listed for a paper, its blank stays.
- **Flie does not judge** whether a payroll office or an accountant is a processor: that depends on what was agreed. It asks for no copy of the agreement, checks no date against its end and shares nothing with a recipient.
- **An older page** that saves without the list keeps the stored one.
- **Personal data.** A recipient can be one person, such as a bookkeeper. An administrator removes the line; the audit names no one.

Not built: other processors than those of data in Flie.

## Amendment: a reminder for a missing agreement (29 December 2026)

Accepted by the agent for [BC63](../belgian-construction/bc63.md). No migration. The Overview and the weekly office e-mail count the recipients the company itself marked as handling data on its behalf, while no day of an agreement is typed in ([ADR 0171](0171-open-paperwork-reminders.md)). Only the number, never a name; the link opens **Privacy papers**. A recipient without a role gives no reminder, because Flie does not judge who is a processor, and the line says "without an agreement noted", because one can exist that nobody typed in. No extra database call.

## Amendment: drafts about a data incident (29 December 2026, second)

Accepted by the agent for [BC63](../belgian-construction/bc63.md). No migration and no new API. A line about an incident in the log links to a page with two drafts, in Dutch, French or English, to print or download and complete.

- **For the authority**, what art. 33(3) asks at the least: the nature of the breach with the groups and approximate numbers of people and records, a contact point, the likely consequences and the measures. After the 72 hours it also asks why the notification is late (art. 33(1)). What is not known may follow in steps (art. 33(4)). Flie fills in the moment, the office's note, the contact from the privacy papers and the day the people were told; the rest is a marked blank.
- **For the people concerned**, what art. 34(2) asks: the nature of the breach in clear and plain language, the contact, the consequences and the measures. The office's note is never copied into it, because it can hold remarks of the office's own.
- **Flie does not judge** whether a risk is likely or high, stores no draft and sends nothing. The authority's own form was not read, so the draft follows the article and says to use that form when the authority asks for it.
- An incident the company marked "not informed" has no link.

An AI reading of the regulation; no lawyer checked it. Not built: the authority's own form.
