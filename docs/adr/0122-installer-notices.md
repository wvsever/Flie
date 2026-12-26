# ADR 0122 — Installed equipment and the installer's notices

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). The owner said "I want everything" about the proposed tickets BC48 to BC63 that day. Because it keeps customers' contact facts, it is a company choice that starts off. Register entry: [D-0efe550f-352e-48ae-9965-2aa8d6e8219a](../decisions-details.md#d-0efe550f-352e-48ae-9965-2aa8d6e8219a). Built locally with synthetic data; nothing is deployed. This is an AI reading of the saved texts and public pages, not legal advice, and no specialist has validated it.

## Context

In Flanders an installer tells the network operator every month which solar panels and batteries it placed (Energy Decree, art. 4.1.18/2), and the energy agency VEKA every quarter which oil boilers (art. 11.1/1.4). Fluvius has a portal and a file of fourteen columns, described for solar panels only; VEKA has a web form. In Brussels the installer and the network user share a notice. In Wallonia the customer declares, and no duty of the installer was found ([BC56](../belgian-construction/bc56.md), [report](../open-items-2026-12-24/2-sites.md)). The office rebuilds these lists from job sheets and photos, and customers often do not know that they must declare too.

## Decision

- **A company choice, off by default,** with the years a device is kept, 1 to 30 and 5 to start with. Off hides everything and refuses new devices; it deletes nothing.
- **Installed equipment per work order,** several devices each: solar panels, battery, heat pump, charging point or oil boiler. The form shows only what fits the device, and every fact can follow later. An oil boiler keeps no customer, because its list asks the address only.
- **Administrators only,** because of the customer's name, contact facts and EAN code. Supervisors and workers get 403 and see nothing new.
- **Never the national register number.** Fluvius's file has a column for it. There is no field for it, the server refuses one, the file leaves the column empty, and the page says so.
- **The EAN code is text.** One with fewer than 18 digits is saved and shown as a gap, so half-known facts are not lost.
- **Two lists for Flanders,** made in the browser from the day of installation: per month for Fluvius and per quarter for VEKA, with what is missing, a copy button, the official page and "Mark as sent". The Overview names a month or quarter that is over and not marked. It never says "late", because no filing day was found.
- **A file for Fluvius** with the open solar panels, except those declared in full in the customer's name. Fluvius publishes the fourteen columns but not the exact header names, date form or separator. Flie uses a semicolon, a decimal comma and dd/mm/yyyy, and tells the office to compare the file with the portal's example first.
- **Marked as sent** all or none, against the versions the office saw. A fact that changes afterwards shows "changed after it was sent" until it is marked again. It records what the office did, not that anyone accepted it.
- **A paper for the customer,** "What you still have to declare", in Dutch, French or English, with the facts filled in and a text per device and region. For Brussels it names both moments the regulation gives and picks neither; for solar panels and batteries it first asks for the notice before the placing (arts. 3.25, § 7, and 3.71, § 3). Where no rule was found or it is not known whether a rule applies, it says so.
- **Kept** in `installed_devices` (migration 0172), deleted after the company's years, with its work order, or by hand. The audit names the kind of device, never the customer or the connection.

## Consequences

A device is not linked to a customer account, so an administrator removes it by hand when a customer asks for erasure.

The ready-to-start check notes the network operator for Brussels ([ADR 0171](0171-open-paperwork-reminders.md)). Not built: lists for Brussels and Wallonia, and advice on when an oil boiler may still be placed.

Unknown: whether Fluvius accepts the file as it is, which only a real upload shows; whether VEKA takes a file; whether the new Walloon technical regulation applies; and how long the facts should be kept. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Sending the lists from Flie.** No public interface was found, and a real filing needs the owner's yes.
- **Asking the national register number only for the file.** The portal can ask the office directly; Flie would hold a sensitive number for one column.
- **A mark on the work order instead of a record per device.** One job often places panels and a battery, which need different facts.

## Amendment, 24 December 2026: Brussels and Wallonia

Accepted by the agent for [BC56](../belgian-construction/bc56.md). No migration. AI review, no lawyer.

- **Brussels, one notice per job.** Solar panels, batteries, heat pumps and charging points of Brussels sites are listed per month of installation, to tell Sibelga about one by one (Brugel's regulation, version of 1 April 2026, art. 2.5). The Overview names them at once, also without a day of installation, because the notice comes before the placing. Work above certain sizes needs a request first, and the page says which.
- **A charging point is also told before the placing.** Art. 3.71, § 3, says "point de recharge" in French and "opslagpunt" in Dutch, in a section on charging points. Flie follows the French text and advises the same for a battery.
- **Wallonia, a list to follow up.** The customer declares (CWaPE's new regulation, art. I.15, § 1), so the list shows who still has to and the office records the day the customer did. The Overview never names it. According to CWaPE the regulation applies since 30 November 2026, which replaces "whether it applies" above. The Gazette itself was not read.
- **Oil boilers outside Flanders** are on no list. When one may still be placed was already shown in the form per region; the line "not built" above was out of date.

Evidence: [EV-7b0e2c41-5d3f-4a86-9c1e-28f6d7a4b935](../evidence/ev-7b0e2c41-5d3f-4a86-9c1e-28f6d7a4b935.md).
