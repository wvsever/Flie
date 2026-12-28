# BC7 — Inspection mode and site diary

[Back to the delivery queue](../belgian-construction-plan.md#ticket-bc7)

**Priority** P1 · **Depends on** F1, F2, T3, BC2, BC4

## Scope and status

Daily worksite summary of hours, crew, work, weather, quantities/deliveries and photos with missing-data labels. Generate scoped inspection dossier against current SIOD checklist, evidence manifest, recipient and audit; export only authorised scope.

**From the 6 December 2026 second reading (proposed):** the dossier's evidence manifest follows the SIOD checklist of 31 March 2026 (not law): shown as a reference with dates, the declaration of works and Checkinatwork link, Limosa and L-1, A1, permits, insurance, safety training, lifting-equipment reports and, once kinds exist, Dimona, professional cards and diisocyanate training (missing document kinds today); a printout of time records labelled *internal working time, not Checkinatwork*; listed as *outside Flie, ask your social secretariat or adviser*: contracts, pay, control cards, health forms and the share register. Never in the dossier: national numbers, which the inspector checks on identity documents, and findings of offences that name a person (GDPR art. 10) ([analysis](../legal-analysis-2026-12-06.md)).

**Third reading, 6 December 2026** (proposed, not built): for a site with a recorded declaration of works, the inspection dossier could list "copy of the declaration available on site" as an item the office confirms, from the PC 124 agreement of 4 December 2014 on informing Constructiv, art. 4 ([BC2](bc2.md)).

**Status:** site diary, first slice, done locally on 6 December 2026 ([ADR 0051](../adr/0051-site-diary.md), accepted by the agent; migration `0084`): a **Site diary** page per site and day, opened from the site page, for administrators and the site's supervisors that day; the browser assembles hours per person and employer, who was assigned without time recorded, the day's work orders, their photos that day and the snags recorded that day from records Flie already keeps, and labels what was not recorded or could not be read; the server stores only the day's weather from a fixed list and a short note, writable for today and the six days before, versioned and audited without the text. The inspection dossier was built in [BC37](bc37.md) on 23 December 2026 ([ADR 0110](../adr/0110-inspection-dossier.md)). Not built: quantities and deliveries, the cold and heat tick list (BC47 in BC37). Later built: the day's deliveries and the tick list on 23 December 2026 (ADR 0051), and writing the day without a signal on 24 December 2026 ([ADR 0175](../adr/0175-site-records-without-a-signal.md), [EV-b27c4a90-3f5e-4d18-9c61-7a0e52d8f346](../test-and-release-evidence-details.md#ev-b27c4a90-3f5e-4d18-9c61-7a0e52d8f346)).

**Legal review, 24 December 2026:** an AI specialist agent compared the built rules with the official texts and a second one checked its findings; no lawyer did. What was checked, corrected and left open: [first check](../legal-review-2026-12-24/04-safety.md), [second check](../legal-review-2026-12-24/04-second-check.md).

**Checked against the code, 24 December 2026:** the inspection dossier now says, under a recorded declaration of works, that a copy belongs on the site ([ADR 0110](../adr/0110-inspection-dossier.md#note-24-december-2026-the-copy-of-the-declaration), [EV-64fcc592-eda5-4c85-a63d-18672c0e1c0a](../evidence/ev-64fcc592-eda5-4c85-a63d-18672c0e1c0a.md)). Flie asks for no confirmation and records none. Older "not built" notes on this page describe the day they were written.

Built locally on 28 December 2026 ([amendment](../adr/0051-site-diary.md#amendment-material-of-the-day-and-a-day-on-paper-28-december-2026), accepted by the agent; no migration, [EV-08fbedfb-780f-4f95-9f5b-e408c79ff5e1](../evidence/ev-08fbedfb-780f-4f95-9f5b-e408c79ff5e1.md)): the diary lists the material booked that day, and a day can be printed with people and hours per company, without names. Deliveries were added on 23 December 2026.

Built locally on 28 December 2026 as well ([amendment](../adr/0051-site-diary.md#amendment-who-was-planned-and-the-crews-messages-28-december-2026), accepted by the agent; no migration, [EV-419b7718-baa7-4a31-877d-52ae93ff52d9](../evidence/ev-419b7718-baa7-4a31-877d-52ae93ff52d9.md)): the diary says who was planned in the published plan without time recorded, and lists the day's crew messages. Neither is printed.

Built locally on 28 December 2026 as well ([amendment](../adr/0051-site-diary.md#amendment-several-days-on-one-paper-28-december-2026), accepted by the agent; no migration, [EV-b9b5f19e-4cf3-4b40-bf8c-9c49501ef793](../evidence/ev-b9b5f19e-4cf3-4b40-bf8c-9c49501ef793.md)): up to 31 days of the diary on one page and one paper, with people and hours per company and without names.

## Acceptance evidence

Two sites and multiple employers; inspector export excludes unrelated sensitive records and clearly labels missing or unconfirmed evidence.
