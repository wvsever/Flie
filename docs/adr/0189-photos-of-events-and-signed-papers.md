# ADR 0189 — Photos with a public works event, and of a signed fire permission

Status: accepted by the agent on 24 December 2026, for [BC43](../belgian-construction/bc43.md) and [BC61](../belgian-construction/bc61.md), which the project owner accepted with both photos named in them. The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed.

## Context

An event on public works is easier to prove with a photo taken that day ([ADR 0097](0097-public-works-events.md)). A signed fire permission stays on paper, and the office does not see it until the crew returns ([ADR 0121](0121-fire-permission.md)). That paper shows names and signatures.

## Decision

- **The same encrypted store** as project documents ([ADR 0188](0188-documents-of-a-project.md)): table `attached_files`, the key of [ADR 0153](0153-encrypted-personal-records.md), the photo rules of [ADR 0010](0010-work-order-photos.md) and the shared storage limit. Without the key the pages say so and take no photo.
- **With an event, up to ten photos.** Administrators see and remove them. A supervisor sees and adds photos of events recorded from a site they supervise, while the company lets sites record events. The site adds only, as with the event itself.
- **Also without a signal.** A photo waits on the phone and is sent once the server knows its event.
- **Of the signed fire permission, up to four photos**, as a company choice that is off by default (`signedPaperPhotos`). Administrators and the site's supervisor add, see and remove them. The crew does not. The permission itself must be recorded first.
- **Switching the choice off** closes the photos to everyone. They are not deleted by that; the settings page says to remove them first if they must go sooner.
- **How long:** photos of an event go with the event. Photos of a signed paper go with the work order, or when the ended-record period has passed since they were added, or after five years while the company has set no period. Five years is the agent's choice.
- **No name of who added a photo** in the table; the audit event holds that.

## Consequences

- A photo still waiting on a phone is not encrypted by Flie, as with every waiting photo.
- A photo of the paper does not replace the paper. Whether an electronic copy or signature is enough is still unknown, and the settings page says to keep the paper.
- The nightly run makes no extra database call: these files are swept with the site's logs.
- Dutch and French texts need a native speaker.

## Alternatives considered

- **Photos of the paper without a choice.** Rejected: they hold signatures, and the ADR of the fire permission said that it would be a setting that starts off.
- **Reusing the work order's photos.** Rejected: the crew sees those, and they can be shared with the customer.
