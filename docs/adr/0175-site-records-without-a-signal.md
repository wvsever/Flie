# ADR 0175 — The site diary, waste removals and safety sheets without a signal

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), for parts the tickets [BC7](../belgian-construction/bc7.md), [BC49](../belgian-construction/bc49.md) and [BC52](../belgian-construction/bc52.md) left open. No migration. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

A basement, a rural site or a full mast leaves a phone without a signal exactly where the note, the receipt or the safety sheet is needed. The outbox ([ADR 0007](0007-offline-outbox.md)) and the photo queue already carry other site records. The diary, the waste list and the sheets still needed a connection.

## Decision

- **A site opens without a signal once the phone has read it.** The list of sites and a short site page come from the account cache. That page links to the diary and to the logs this phone has read before, and shows the waste list. Everything else on the site page says that it needs a signal.
- **The diary** takes the day's weather, note and cold or heat ticks for the same seven days as online. The phone keeps the notes of those days per site, never anyone's hours. One text per day waits; a later save replaces it.
- **Two people on one day:** the request carries the version the person saw. If somebody else wrote meanwhile, the server refuses and the page shows both texts; the person puts their own in the form or throws it away. Nothing is merged or overwritten by itself.
- **The server decides on arrival.** A note that arrives after its seven days is refused and stays visible on the phone. The time of the change is when the server received it, so nothing is backdated.
- **Waste removals:** a new load and the photo of a receipt wait on the phone, the photo until its load has arrived. The phone chooses the id, so a load arrives once. A refused load can be corrected or removed. Changing or removing a stored load needs a signal. The office's linked invoices are not kept on the phone.
- **Safety data sheets:** where the company shows sheets to workers, the phone keeps the files of the sites of today, at most 25 MB together. It fetches them again when the office replaced one, drops those no longer listed, and fetches none while the phone asks to save data. A sheet recorded as a link still needs a signal, and the card says so.
- **No new right.** The server checks role, site, company choice and values when a record arrives, as online.

## Personal data

The phone keeps the diary notes, the waste lines, the site list and the sheets under the signed-in account. Like the rest of the account cache and the outbox they are not encrypted by Flie, and signing out does not delete them; another account on that phone does not see them in Flie. The diary asks not to write about anyone's health.

## Alternatives considered

- **Merging two diary texts.** Rejected: a machine-made mix is nobody's statement.
- **Keeping the whole site page.** Rejected: it holds hours, crew and papers of other people that nobody needs without a signal.
- **Reading ahead every site's diary.** Rejected: more requests and more data on the phone. A diary that was never opened still takes a note, with a line that the day was not read.

## Consequences

The first download stays under its limit; the new code loads with its pages. Clearing the browser's data loses what waits, as for time taps. Whether a sheet kept on a phone satisfies the workers' right of access is not settled by the texts read. The Dutch and French texts need a native speaker's review.
