# Environment, permits and energy: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

AI reading, not legal advice. Branch `fix-e`, commit 97300535. "Messages" means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`; other code is in `frontend/src/app/pages/`.

| Finding | Verdict | Reason (article read) | What was changed |
|---|---|---|---|
| F1 HIGH | CONFIRMED | Brussels ordinance of 5 March 2009, art. 4 §§ 1 and 2 | `pollution.tell.brussels.caused` and `.found`; ADR 0150, `bc84.md` |
| F2 | CONFIRMED, scope added | VLAREM II, arts. 5.16.3.3 §§ 3 to 7 and 6.8.1.2: from 5 t CO₂ equivalent, or 10 t if labelled hermetically sealed; VLAREL, art. 53/7, 4° | New sentence `maintenance.leak.flanders` on cooling appliances; no dates counted (`maintenance-rules.ts`, `appliance-detail.ts`, spec) |
| F3 | CONFIRMED, as guidance only | Brussels Environment guide on cooling, February 2025, opened. The decree of 29 November 2018 behind it was not read. | New sentence `maintenance.leak.brussels`, which says the guide is not the law. A sentence for Wallonia says Flie does not hold its rules. |
| F4 | CONFIRMED | Decree of 21 June 2018, art. 2.2.1 § 2, version coordinated by Brussels Environment in November 2024, opened on its website; not saved in `legal-sources/` | New sentence `maintenance.service.brussels`; no dates counted. `bc57.md`; the wrong "Flemish decree" source line no longer shows outside Flanders |
| F5 | CONFIRMED | VLAREM II, art. 5.53.6.1.3, read in the amending decree of 21 June 2024, art. 24 | New line `siteWater.return`; the 200 m rule added to `siteWater.sewer` (`site-dewatering.ts`) |
| F6 | CONFIRMED | CoDT, art. D.IV.72, and the version for the German-speaking Community | `startNotices.rule.wallonia-letter` |
| F7 | CONFIRMED | Brugel technical regulation, arts. 2.5 § 1, 3.25 § 7 and 3.71 § 3 | Customer's sheet: solar panels and batteries now say before the placing; heat pumps and charging points keep both moments of art. 2.5 (`installed-sheet-text.ts`, `installer-notices-rules.ts`, spec, ADR 0122, `bc56.md`). The "tell Sibelga first" line in the ready-to-start check was not built. |
| F8 | CONFIRMED | Flemish Energy Decree, art. 11.1/1.3; Brussels air, climate and energy code, art. 2.2.28; Walloon energy performance decree, art. 71/1 | Regional note in the form when an oil boiler is chosen (`installed-devices.ts`); "We know no rule" replaced on the sheet. Nothing is blocked. |
| F9 | CORRECTED | Walloon decree of 1 March 2018, art. 6: only above the legal values, and it binds the operator and the guard, not every contractor | `pollution.tell.wallonia.caused` and `.found` name both authorities under that condition |
| F10 | CONFIRMED | Water policy decree, arts. 4.2.1.1.6 and 4.2.4.1; VLAREM II, art. 5.53.6.1.3 § 5 | `capacityUnknown` with a note on the pump and in the yearly list (`site-log-rules.ts`, `site-pumping.ts`, `pumping-year.ts`, spec) |
| F11 LOW | CONFIRMED | VLAREMA, art. 4.3.2, 30° to 32°, from 1 January 2027 | `waste.note.flemish-2027`, comment in `waste-rules.ts`, ADR 0115 |
| F12 LOW | CONFIRMED | Decree of 1 March 2018, art. 6 | `pollution.law` |
| F13 LOW | CONFIRMED, made precise | GIPOD government decree, art. 3/1; GIPOD decree, art. 11/1 (since 23 July 2026); Brussels ordinance of 3 May 2018, art. 56 | Terms named in `startNotices.rule.gipod-entered` and `startNotices.hint`. No countdown: a Brussels one needs a new recorded date. |
| F14 LOW | CONFIRMED | Flemish Energy Decision, art. 6.4/1.1, 3° ("voor- en achternaam") | `installed.customerHint`. The list itself does not flag a missing first name: Flie cannot tell a private person from a business there. |
| F15 LOW | CONFIRMED | VLAREM II, art. 5.16.3.3 § 7 still cites Regulation 517/2014 | Said in `maintenance.leak.flanders` |

Open for a lawyer or authority: when a contractor is the guard or user of the land; which moment of Brugel art. 2.5 applies to heat pumps and charging points; the exceptions for oil boilers in Brussels; what the Flemish references to the former EU regulation mean today; who files the return for pumped water; which works above 50 m² need the GIPOD project request.

Not read: the Walloon rules on cooling and boilers, and changes to the Brussels boiler decree after November 2024. To save in `legal-sources/`: the Brussels decrees of 21 June 2018 and 29 November 2018 and the cooling guide.

Not run: browser tests.
