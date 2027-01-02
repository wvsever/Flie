# ADR 0034 — Crew messages in each worker's language

Status: accepted by the project owner on 3 December 2026 and implemented locally as the first slice of ticket [BC20](../belgian-construction-plan.md#ticket-bc20), with synthetic data only. Register entry: [D-4fc4dd04-82c1-4e47-b323-3c33938d6d67](../decisions-details.md#d-4fc4dd04-82c1-4e47-b323-3c33938d6d67).

## Context

A foreman who needs a crew to know something today ("the crane arrives at 10:00, keep the east gate clear", "wear harnesses on the scaffold from level 3") tells them in person or in a group chat. On a Belgian site the crew often reads Dutch, French, Polish, Romanian or Portuguese, and nobody can later show who received the note, in which words, and who said they read it. Flie already knows who is assigned to which site on which day ([ADR 0005](0005-worksite-access-and-effective-dates.md)), and the phone already shows Today in the language the person chose ([D-bd36ac5b-3295-43ee-b59c-72b378946289](../decisions-details.md#d-bd36ac5b-3295-43ee-b59c-72b378946289)). BC20 applies no rule of law, so no register entry has to be recorded before it is built.

## Decision

- **Who sends, to whom.** An administrator sends to the crew of any active site; a supervisor to the crew of a site they supervise today. The crew is every worker with an assignment to that site on the message's day, which is today or tomorrow in the company's time zone, except the sender. The recipients are fixed when the message is sent, so a later assignment change does not change who was asked to read it. A worker without a login is listed to the sender as *cannot read this in Flie*, so the sender knows to tell them in person.
- **What a message holds.** A kind (*instruction* or *safety*), the language the sender wrote in and the text, up to 1 000 characters, and up to five further versions, each in another language with its own text. Every version is typed or pasted by a person; Flie translates nothing and calls no translation service. Since the [amendment below](#amendment-suggestions-from-the-browsers-built-in-translator-3-december-2026), the sender's own browser may suggest a version on the device, which the sender checks before sending. Languages come from a fixed list of codes (Dutch, French, German, English, Polish, Romanian, Portuguese, Spanish, Italian, Bulgarian, Turkish, Ukrainian); the browser names them with `Intl.DisplayNames`. A message may ask the crew to confirm they read it.
- **Sent is final.** A message is not edited or deleted after it is sent. A mistake is corrected by a new message. Each send has an id chosen by the browser, so a repeated request returns the stored message and a different body under the same id is `mutation-reused`.
- **Each worker's language, chosen on the phone.** The server returns every version of a message to each recipient, and the phone picks the one in the person's message language: the language of the app unless they choose another under the messages card, a choice kept only on the device. Flie stores no language preference on the server, since a language can hint at a nationality the office does not need. Without a matching version, the phone shows the original, marked *not translated into your language*. The worker can open any other version.
- **Confirming.** When asked, the worker taps **I have read this** under the version they are shown. The server records the time it received the confirmation and the language of that version, once: a second confirmation returns the first. Confirming needs a connection, so the recorded time is when Flie received it and never a time the phone claims. The phone keeps the last list it saw, to read offline, and offline the button says to connect first.
- **What each role sees.** A worker sees the messages sent to them, from the last 14 days, on Today's **Messages** card, newest first, unconfirmed ones on top. Senders see, on the site page, the site's messages from the last 14 days with every recipient, whether they can read it in Flie, and when they confirmed and in which language. Supervisors see this for the sites they supervise today; administrators for every site. Anyone else gets 404, including a worker asking for another worker's message or confirmation.
- **Retention, erasure and export.** Messages follow the plan retention period ([ADR 0012](0012-record-retention.md)) by their day, deleted with their versions, recipients and confirmations. Erasing a worker ([ADR 0013](0013-erasure.md)) deletes their recipient and confirmation rows; a message they sent stays, signed by the neutral label. The personal data export lists the messages a person received, with their confirmations, and the messages they sent.
- **Limits.** At most 20 messages per site per day and five extra versions per message; a message's recipients are written in the same D1 batch as the message. Listing a worker's messages and a site's messages each costs a fixed number of queries.

## Consequences

Three tables (`crew_messages`, `crew_message_versions` and `crew_message_recipients`, which holds the confirmation), a **Crew messages** section on the site page, a **Messages** card on Today, screens in English, Dutch and French, demo data with a Dutch safety note with a French version, sent to a crew of two, one of whom has confirmed, and API tests for another worker's message, an unassigned site, a replayed send and a replayed confirmation. No navigation entry is added: the card is on Today and the section on the site page.

Not in this slice: editing or withdrawing a sent message, sending to several sites at once (see the amendment of 2 January 2027), attachments and photos, push or e-mail notifications, confirming offline, and reminders to people who have not confirmed.

## Amendment: suggestions from the browser's built-in translator (3 December 2026)

Accepted by the project owner on 3 December 2026, who asked for a translator tool and chose this option. Register entry: [D-4fc4dd04-82c1-4e47-b323-3c33938d6d67](../decisions-details.md#d-4fc4dd04-82c1-4e47-b323-3c33938d6d67).

Three tools were weighed: the browser's built-in, on-device translator (the Translator API of the W3C Web Machine Learning group, shipped in recent Chromium browsers), a translation model on the company's own Cloudflare Workers AI, and a paid service such as DeepL or Google Translate. The owner chose the browser's translator: it costs nothing, the text never leaves the device, it needs no key, no server code and no new processor in the privacy inventory, and it adds nothing to the first download.

- **A suggestion, never a translation Flie sends on its own.** Where the sender's browser can translate from the original's language into a version's language, that version offers **Suggest a translation**. On the sender's tap the browser translates the original on the device and fills in the version; the sender reads and corrects it. Where the browser has no translator, or no model for that pair, the button is not shown and the form is as before. A browser may download the language model on the first tap; Flie sends no text anywhere and calls no translation service.
- **The sender confirms having checked it.** While any version came from the translator, the form asks the sender to tick **I read the suggested versions and they say what I mean** and refuses to send until they do; any later change to a text, or to a version's language, asks again. A suggested version stops being one when emptied or moved to another language.
- **The crew knows.** A version keeps a `suggested` mark (migration 0048, a column on `crew_message_versions`, false for every message sent before it and never true for the original, which the database refuses). The mark is part of the message, so a repeat with or without it under the same id is `mutation-reused`. A worker reading a suggested version sees *Translation suggested by a translator and checked by* the sender. The mark appears with the versions in a person's data export.
- **Unchanged.** Every version is still checked by the sender before it is sent, the phone still picks the version, and a language without one still shows the original marked as not translated. Nothing is translated on the server or at the worker's end, so a worker never sees words nobody checked.

## Amendment: fewer steps for the sender (4 December 2026)

Status: proposed on 4 December 2026 and accepted by the project owner on 5 December 2026. Built locally with synthetic data. It applies the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) that legal features advise, never block, and ask only what a duty or the job needs.

- **Confirmation by default only for safety notes.** **Ask each person to confirm they read it** starts off for an instruction and on for a safety note, and follows the kind when the sender changes it; the sender can still tick or untick it. The server is unchanged: it records what the sender chose.
- **No checkbox for suggested versions.** The form no longer asks the sender to tick **I read the suggested versions and they say what I mean** before sending. The version keeps its `suggested` mark, which the crew sees with the text, and a plain note under the version says it was suggested and asks the sender to read it. The worker's card now says the translation was suggested and *sent* by the sender, not *checked*, since Flie no longer records a separate check.
- **The site's usual languages first.** **Add a version in another language** offers first the languages of the latest message sent on the site, then the others, so the usual crew's languages come up without choosing. Nothing is stored for this: the browser reads the site's messages it already shows.

## Note: the language picker only when there is a choice (6 December 2026)

[ADR 0045 amendment of 6 December 2026](0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026): the crew card shows **Show messages in** only when a message has a version in another language. Messages themselves always show (safety; Welfare Act art. 5, royal decree of 25 January 2001).

## Amendment: one message to several sites (2 January 2027)

Accepted by the agent under the owner's wish of 24 December 2026 that Flie takes over as much of the paperwork as possible. A heat warning or the start of the building holiday concerns every crew, and the sender typed it again on each site. No migration, no new route and no company choice.

- **Under the message, "Send to other sites too"** opens the sender's other active sites to tick, or all at once. The site whose page it is starts ticked and can be unticked. Without opening it nothing changes.
- **Each site gets a message of its own,** with its own recipients, confirmations and history. The server checks each one as before: a supervisor reaches only the sites they supervise today, and the 20 messages a day count per site.
- **A ticked site shows how many people** the message would reach there, and that site's note on instructions to another company's workers ([ADR 0047](0047-another-companys-crew.md)).
- **The result stands per site.** A site that failed stays ticked with the text, and the next try sends to it alone, under the same id, so nobody gets it twice by that.
- **Somebody planned on two of these sites gets two messages.** Joining them would need a message that belongs to no site, and would mix the lists of who confirmed.

Choosing the sites of one project with one tick came later that day (last amendment). Evidence: [EV-d914cc24-e9ee-4312-9653-cbf142311dec](../evidence/ev-d914cc24-e9ee-4312-9653-cbf142311dec.md).

## Amendment: looking up older messages (2 January 2027)

Accepted by the agent under the same wish. Messages are kept as long as the plan, but the site page lists 14 days, so after an accident or a dispute the office could not show which safety note was given and who confirmed it. No migration, no new personal data and no company choice.

- **`GET /worksites/{id}/crew-messages` takes `from` and `to`**, at most 92 days, and answers as before: each message with its versions, recipients and confirmations. Administrators only. A supervisor keeps the 14 days of the sites they supervise today, and gets 403 for a period.
- **The page "Crew messages and who read them"**, linked from a site's crew messages, shows a period, all messages or only the safety notes, and prints it. At the server's limit of 200 messages it says that older ones are missing.
- **What it proves is limited, and the page and the paper say so:** a confirmation is a tap under the version shown. Who was told in person is not known. "No login" is today's state, not that of the day of the message.

Not built: a file to download, and the same for a worker across sites; the data export of a person already holds what they were sent and confirmed. Evidence: [EV-403ca09f-2c83-4107-98a1-3741f7642919](../evidence/ev-403ca09f-2c83-4107-98a1-3741f7642919.md).

## Amendment: the sites of one project with one tick (2 January 2027)

Accepted by the agent within [BC20](../belgian-construction/bc20.md). Under "Send to other sites too", a button ticks the other active sites of the project this site belongs to. It shows only when there are any, and adds to what is already ticked. A supervisor sees only the sites they may read, as before. No migration, no new route, no company choice.

Evidence: [EV-6af63335-2b0a-42ef-8100-89ac35b833b5](../evidence/ev-6af63335-2b0a-42ef-8100-89ac35b833b5.md).
