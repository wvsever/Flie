# ADR 0167 — The permit itself as a file, and a checklist for guiding traffic

Status: accepted by the agent on 24 December 2026, for [BC16](../belgian-construction/bc16.md), which the project owner accepted with both parts named in it. The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed. The texts had two AI readings, no lawyer's ([signal person](../legal-review-2026-12-24/13-signal-person.md), [second check](../legal-review-2026-12-24/12-13-second-check.md)).

## Context

Flie kept a permit's reference, dates and conditions, "never a copy of the document" ([ADR 0036](0036-site-permits.md)). The ticket also asks for the document, visible to the office and the site's supervisor only. The office then looks for the paper in a mailbox when somebody asks for it. The same ticket left open a checklist for the person who guides traffic at road works.

## Decision: the file

- **One PDF of at most 5 MiB per permit**, added or replaced by an administrator. It is a download, never opened inside Flie.
- **Always encrypted**, with the key of [ADR 0153](0153-encrypted-personal-records.md), because a permit can name the applicant or a contact person. Without the key nothing can be stored; removing a file needs no key.
- **Who reads it:** administrators and the supervisor of that site. The crew keeps the narrower view on Today, which does not say that a file exists.
- **How long:** the file goes with its permit. The nightly run also deletes it when the ended-record period has passed since the permit's last day, or after five years while the company has set no period. Five years is the agent's choice; no text read gives a period. A permit is deleted only once its file is gone.
- **What the page says beside it:** a digital version is enough on request for a Brussels execution permit for works on the public road, together with its changes, conditions and start notice. For other permits no such rule was found, so the permit itself stays at the works.
- **No company choice.** Nothing is stored until an administrator adds a file.
- Migration `0223` adds three columns to `site_permits`.

## Decision: the checklist

- **Text only.** Nothing to tick, no name, no record. A list of who guided traffic would be a new kind of record about people.
- **A company choice, off by default** (`signalChecklist`). When it is on, the crew reads the checklist on Today beside a permit for the street, also offline, and the office and the supervisor print it on the site's page.
- **By region and by day.** Until 31 May 2027 the 1975 Road Code applies, and from 1 June 2027 the regional codes. The disc, the vest, the powers and the title change that day.
- **Each line says *rule* or *advice*.** It is a rule only where a text read asks it for that region and day. With no region recorded, only what holds in every region is a rule.
- **The title follows the law:** *werfopzichter* and *surveillant de chantier* until 31 May 2027, because *signaalgever* is somebody else until then; *signaalgever* and *signaleur* after.

## Consequences

- The public demo has no key, so it holds no permit file.
- A file counts towards the company's storage limit for photos and files.
- Open: which word and which disc Flanders accepts from 1 June 2027; whether the 1999 decree on signs still binds in Flanders and Brussels then, so its lines become advice; whether under-18s may guide traffic, so the list sends them to the office.
- Dutch and French texts need a native speaker.

## Alternatives considered

- **Files without encryption**, like photos of a spill. Rejected: the owner asked on 24 December 2026 that new personal data be encrypted and deletable.
- **Letting the crew open the file.** Rejected: the ticket says the office and the supervisor.
- **Ticks per day.** Rejected: more work on site, and a record about a person.
