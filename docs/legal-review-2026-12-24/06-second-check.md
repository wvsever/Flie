# VAT, invoices and payments: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

AI reading, not legal advice. Branch `fix-d`, commit e9e96f83. "Messages" means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`; other code is in `frontend/src/app/pages/`. WER is the Economic Law Code, RD a royal decree.

| Finding | Verdict | Reason (article read) | What was changed |
|---|---|---|---|
| F1 HIGH | CONFIRMED | WER art. XIX.2 § 1 and § 3, art. XV.125/2/1: the first reminder also states the amount of the penalty clause | `customer-payments.ts`: optional field for the clause, printed in the letter and not stored; hint on work and due day; new spec; ADR 0133 |
| F2 HIGH | CONFIRMED | WER arts. XX.194, XX.161 and XX.201: own goods are reclaimed in court before the first verification report is filed | Warning on the bankruptcy page beside material on site (`bankruptcies.ts`, messages), new spec, ADR 0136. No day is worked out: Flie does not record it. |
| F3 | CONFIRMED | RD 1 art. 5 § 1, 9°bis and 10°quater; art. 20 § 3 | `invoice-statements.ts` (new, with spec), `invoice-print.ts`: on paper the words replace rate and VAT. The structured Peppol file is unchanged and keeps rate 0. ADR 0068 |
| F4 | CONFIRMED | RD 1 art. 20 § 3; RD 20, table A, heading XXXI, § 1, 5° | The exact statements are shown to copy to the invoice note (`invoice-particulars.ts`). A tax code's own statement holds 300 characters, too short. |
| F5 | CONFIRMED | RD 1 art. 5 § 1, French text in the saved FisconetPlus collection | Messages (French words given), ADR 0068 |
| F6 | CONFIRMED | WER art. XX.165, second to fourth paragraphs, and art. XX.170 | Messages on late claims, ADR 0136 |
| F7 | CONFIRMED | WER art. XX.156 | Printed claim list: own number and bankrupt party's number named apart, missing particulars listed |
| F8 | CORRECTED | Act of 2 August 2002, arts. 4 to 6. Added to the finding: the 30 days run from delivery if later, and a royal decree can allow more than 60 days in a sector | Hints on the invoice, customer payment and supplier pages. No day is worked out: the day of receipt is unknown. |
| F9 | CONFIRMED | RD 1 art. 4 §§ 1 and 3 | Advice `issue-by` on the invoice, bc38.md |
| F10 LOW | CONFIRMED | WER art. XX.165 has no § 1 | References in messages, `bankruptcy-rules.ts`, ADR 0136 |
| F11 LOW | CORRECTED | Not opened by this second check: the Dutch text of RD 4 is not saved. Only the first review read it (FisconetPlus) | Comment and ADR 0068 name that reading and say the text is not saved yet. The printed words did not change. |
| F12 LOW | CONFIRMED | RD 4 art. 4 § 1, 2° and § 2 (French text) | One line beside a credit note |
| F13 LOW | CONFIRMED | RD 20, table A, heading XXXVII, text from 2 March 2026 | bc10.md only; nothing is built |
| F14 LOW | CORRECTED | RD 4 art. 3 gives the day of the judgment. The conditions in VAT Code art. 77 were not opened | Hint "you can sometimes get back the VAT; ask your accountant" |
| F15 LOW | CONFIRMED | WER art. XIX.2: the first term still runs | `letterTerm` in `customer-payment-rules.ts`: the letter keeps the first term's last day; spec |

Open: does art. XIX.2 § 3 ask all particulars without a penalty clause (lawyer); is the long reverse-charge statement needed on every such invoice (accountant); which goods remain the company's own (lawyer); a tax-code statement longer than 300 characters needs a migration; save the Dutch RD 4 and VAT Code art. 77. Art. 57 of the Act of 30 March 1976 (price revision in private contracts) was not read.
