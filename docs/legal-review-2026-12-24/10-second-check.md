# Transport, company papers and privacy: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Commit `e650da90` on branch `fix-c`. "Messages" means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`. An AI reading of the texts, not legal advice and not a legal approval.

| Id | Verdict | Reason and article read | Changed |
| --- | --- | --- | --- |
| 10-F1 HIGH | CONFIRMED | Road Traffic Act, art. 29quater, § 2, 4° (natural persons only) and art. 67ter (15 days from sending) | Company or leased plate: sent + 15 (`vehicle-letter-rules.ts`, `vehicle-letters.ts`, spec), own explanation, ADR 0128 |
| 10-F2 | CONFIRMED | Flemish decree 27-11-2015, arts. 2, 3° and 10, § 3; VCRO, art. 1.1.2, 3°: registered, or against a receipt | `vehicleLetters.why.flemish-zone` |
| 10-F3 | CONFIRMED | GDPR, arts. 13(2)(a) and 30(1)(f) | Both periods of fine letters (`privacy-papers-data.ts`, spec) |
| 10-F4 | CONFIRMED | Same articles | Period of neighbours' photos |
| 10-F5 | CONFIRMED | GDPR, art. 30(1)(c) and (f); privacy inventory, `invoices` and `installed_devices` | Two kinds added on server and browser. Quotations left out: they hold no customer name |
| 10-F6 | CORRECTED | Royal decree 2-6-2010, art. 36, clear for Flanders; Justel notes a repeal for Brussels with a doubtful reference | `vehiclePapers.onBoardHint`: Brussels says ask the authority |
| 10-F7 | CONFIRMED | Brussels Code, art. 3.2.18, § 1, 3° and § 3, and art. 3.2.22 | `vehicleLetters.why.brussels-zone` |
| 10-F8 | CONFIRMED | Road Traffic Act, art. 67ter, last paragraph: any company's vehicle, not only a leased one | Own line, shown for a company's plate too |
| 10-F9 | CONFIRMED | Programme Act 22-12-1989, art. 167; the law keeps the document, Flie reads it from the plans | Second warning when plans are kept under six years (`part-time.ts`, spec), ADR 0124 |
| 10-F10 | CORRECTED | ADR 2025 (ECE/TRANS/352), 1.1.3.6.3 and 1.1.3.6.4; royal decree 28-6-2009, art. 16 (repealed for Brussels). The code is right for a plain list | ADR 0140; five years in `settings.endedRecordHint`. Code unchanged |
| 10-F11 | CORRECTED | Royal decree 8-8-1980, art. 25 names certain documents, not every time record | `settings.recordHint` gives the periods and sends the user to the social secretariat |
