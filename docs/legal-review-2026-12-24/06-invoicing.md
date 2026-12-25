# VAT, invoices and payments: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Review of 24 December 2026, by an AI reviewer, on checkout `be1a31a1`. Tickets BC10, BC13, BC38, BC66, BC69, BC70, BC77.
Count: 2 HIGH, 7 MEDIUM, 6 LOW.

**Known gap settled.** The official Dutch text of royal decree no. 4, art. 4, § 1, 3° is on FisconetPlus (document `78a784be-1c34-497c-90e0-330c2ae62768`, coordinated, metadata effective 10 January 2026; art. 4 itself unchanged since 1 January 2004). It reads: "BTW terug te storten aan de Staat in de mate waarin ze oorspronkelijk in aftrek werd gebracht". Flie prints the same words (`frontend/src/app/pages/credit-note-statement.ts:11`), with "Btw" instead of "BTW". The French words also match the saved French collection.

**Limit on "in force today".** Justel answered with a CAPTCHA page, and financien.belgium.be with a challenge page. Both were stopped there (a few requests in the same command went out before the page was recognised). So the Justel texts below are the saved copies, not rechecked today: Economic Law Code to 4 August 2026, Late Payment Act to 1 June 2022, royal decree no. 1 to 31 December 2025. In the saved Code, no article cited here has a pending change for 1 January 2027.

## 1. Rules checked

| Ticket | Rule | Result |
|---|---|---|
| BC10 | Credit note: VAT payback statement, Dutch and French | OK (text settled, see above) |
| BC10 | Credit note refers to the corrected invoice (RD 1, art. 12, § 3) | OK |
| BC10 | Rounding of VAT per rate, halves up (RD 8, art. 1) | OK |
| BC10 | Reverse charge: no rate and no VAT amount on the invoice | FAULT, F3 |
| BC10 | Reverse charge: wording, release from liability, French words | FAULT, F4 and F5 |
| BC10 | 6% renovation (rubric XXXI): conditions as written on the ticket page | OK on the page; not built; the app gives only a hint, F4 |
| BC10 | 6% demolition and rebuilding (rubric XXXVII) | Not built; the page's summary is incomplete, F13 |
| BC10 | 6% heat pumps, 2026 to 2030 (RD 20, art. 1quater/1) | OK for period, rate and exclusion of hybrids; not built |
| BC10 | Price-revision formula (FPS Economy note) | OK |
| BC10 | Public works, €120,000 and 120 working / 180 calendar days (RD 14 January 2013, art. 38/7) | OK, three languages alike |
| BC10 | Private contracts, art. 57 of the Act of 30 March 1976 | UNSURE: text not available; the page says so honestly, but see question 3 |
| BC10 | Fixed-price extras (old art. 1793), end on 1 September 2027 | OK for the date (Book 7 Act, published 23 September 2026, art. 50); the rule itself NOT CHECKED here |
| BC13 | Requests, orders, deliveries, matching | OK: no legal rule is stated |
| BC38 | Invoice particulars (RD 1, art. 5, § 1) | OK, apart from F3 to F5 |
| BC38 | Term for issuing an invoice (RD 1, art. 4) | FAULT, F9 |
| BC38 | Fines A, B, C (RD 44, annex, section 2, rubric I) | OK |
| BC38 | Kept seven years from 1 January after the date (VAT Code, art. 60, § 3) | OK |
| BC38 | Peppol as default between Belgian businesses (RD 1, arts. 13ter, 13quater) | OK for the wording shown, which mentions exceptions; exceptions of art. 53, § 2bis NOT CHECKED one by one |
| BC38 | UBL field rules and code lists | NOT CHECKED (a format, not a law) |
| BC66 | Free first reminder and term (Economic Law Code, art. XIX.2, §§ 1 and 2) | OK: count, Saturday rule, electronic start, both end days |
| BC66 | Required content of the first reminder (art. XIX.2, § 3) | FAULT, F1 |
| BC66 | Interest and flat fees, consumers (art. XIX.4) and businesses (Act of 2 August 2002) | Not built; the app says it adds none. Omission in F8 |
| BC66 | Payment term offered on invoices | FAULT (omission), F8 |
| BC69 | Validity of a quotation | OK: no legal claim is made. Whether a late acceptance binds: NOT CHECKED in full |
| BC70 | Due day of a supplier invoice | FAULT (omission), F8 |
| BC70 | Withholding advice shown beside it | NOT CHECKED (withholding is another reviewer's field) |
| BC77 | Last day to enter a claim (art. XX.155, § 1) | OK: taken from the judgment, never computed |
| BC77 | Late claim (art. XX.165) | FAULT, F6 |
| BC77 | Own goods on site (art. XX.194) | FAULT, F2 |
| BC77 | Content of the claim (art. XX.156) | FAULT, F7 |

"RD" is royal decree. File references are to the Dutch texts; the French and English lines say the same unless noted.

## 2. Findings

### 06-F1, HIGH: the first reminder to a consumer lacks content the law requires (BC66)
- **Where:** `frontend/src/app/pages/customer-payments.ts:457-520`; `frontend/src/app/i18n/messages.pages.nl.ts:8808` and `:8811`.
- **Flie:** the letter gives the balance, the invoice and "Je hebt tot en met {day} om te betalen", then "Deze herinnering is gratis. We rekenen er geen rente en geen kosten in aan." It never states a penalty amount, and never says that costs may follow after the term. The page cites art. XIX.2 as its source and later reports that "de termijn van de eerste herinnering" has run.
- **Text:** `economic-law-code-2013`, art. XIX.2, § 3: "De eerste herinnering bevat minimaal": 1° "het verschuldigde saldo en het bedrag van het schadebeding dat zal worden geëist bij niet-betaling"; 3° a description of the product and the date the debt fell due; 4° the term "vooraleer enige kost, interesten of vergoedingen [...] mogen worden gevorderd". Art. XV.125/2/1, 1° punishes a breach of §§ 1 to 3, including "de verplichte vermeldingen", with a level 2 sanction.
- **Why it matters:** a company whose terms contain a penalty clause and that sends this letter has not sent a valid first reminder. It cannot rely on the clause on that basis, carries the burden of proof (§ 5), and risks the sanction.
- **Tried to disprove:** § 1 ties the reminder to cases where "een schadebeding van toepassing is", so a company without such a clause is probably not affected. No page, hint or ADR 0133 tells the office that the amount is missing.
- **Also:** the due date is left out when the invoice has none, and the work is described only by the project's label.
- **Smallest correction:** ask whether the contract has a penalty clause and its amount. If yes, print the amount and the sentence that it can be claimed only after the term. Until that exists, say on the page: "This text is not a complete first reminder if your terms contain a penalty clause (art. XIX.2, § 3)."
- **Confidence:** high on the text, medium on the case without a clause.

### 06-F2, HIGH: no warning that your own goods must be reclaimed in court earlier (BC77)
- **Where:** `messages.pages.nl.ts:8930` ("Materiaal van ons op de werf"), `:8904`, `:8958`; `frontend/src/app/pages/bankruptcy-rules.ts:12`; ADR 0136.
- **Flie:** the office lists its own material on site as a line of the claim, with an amount in the total, under one last day: that of the claim. After it, the page says that a late claim is still possible for a year.
- **Text:** `economic-law-code-2013`, art. XX.194: "Op straffe van verval moet de rechtsvordering tot terugvordering worden ingesteld voor de neerlegging van het eerste proces-verbaal van verificatie van de schuldvorderingen." The bankruptcy "doet geen afbreuk aan het recht van terugvordering van de eigenaar".
- **Why it matters:** getting goods back is a separate legal action with its own cut-off, and the one-year rule for late claims does not extend it. An office that follows the file could lose its material.
- **Tried to disprove:** the page sends the user to a lawyer for "voorrang, schuldvergelijking en het stilleggen van het werk", not for reclaiming goods. The curators may agree to a request (art. XX.201), but that is a favour. No text in Flie names art. XX.194.
- **Smallest correction:** under that line: "Is it still yours? Entering a claim does not get it back. A court action to reclaim it must be started before the first report on the claims is filed, or the right is lost (art. XX.194). Call your lawyer now." The day of that report is set in the judgment (art. XX.161), so a second typed day would fit.
- **Confidence:** high on the text; which goods are still the contractor's property is for a lawyer.

### 06-F3, MEDIUM: a reverse-charge invoice prints a rate and a VAT amount (BC10, BC38)
- **Where:** `frontend/src/app/pages/invoice-print.ts:186` and the totals below it; `messages.pages.nl.ts:7174`.
- **Flie:** prints "{label} (0%) op {net}: 0,00" and "Btw 0,00" for every 0% line, reverse charge included.
- **Text:** `vat-royal-decree-1-art-20`, § 3: such invoices "maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting". `vat-royal-decree-1-art-5`, § 1, 9°bis: "Btw verlegd" stands "in de plaats van" the rates and total. The small-business scheme (10°quater) likewise takes the place of the tax.
- **Why it matters:** the paper invoice does not follow the form, which is the kind of defect fined per invoice (RD 44, rubric I, B). The structured file is a different matter: its format requires a 0 rate.
- **Smallest correction:** on the print, for a tax code marked as reverse charge, show the statement in place of the rate and the VAT total. This needs the reason for 0% on the tax code or invoice, which today is asked only for the file.
- **Confidence:** high on the text, medium on how strictly a printed 0% is treated.

### 06-F4, MEDIUM: the statement that protects the contractor is not mentioned (BC10, BC38)
- **Where:** `messages.pages.nl.ts:7424` and `:7430`; `frontend/src/app/pages/invoice-particulars-rules.ts`.
- **Flie:** says that the words for a reverse-charge line are "Btw verlegd", and for other rules only "zoals bij het verlaagde tarief voor renovatie".
- **Text:** RD 1, art. 20, § 3 prescribes a long statement ("Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur [...]") when the customer has not given the information of § 1, second paragraph. If the customer does not contest, the contractor is "ontslagen van de aansprakelijkheid" for the customer's status. Rubric XXXI, § 1, 5° (`vat-rates-table-a-xxxi`) has its own fixed text for the 6% rate, with the same release.
- **Why it matters:** without the statement the contractor may owe the VAT when the customer was not entitled to reverse charge. For 6% the statement is itself a condition of the rate. The ticket page records both; the user never sees the reverse-charge one.
- **Caveat already shown:** the tax-code card says that Flie proposes no legal statement and that the accountant supplies it (`:995`). That is why this is not HIGH.
- **Smallest correction:** name both statements in the check, and offer their exact Dutch and French words to copy (RD 1 is saved in both languages).
- **Confidence:** high.

### 06-F5, MEDIUM: the French page tells users to use Dutch words (BC38)
- **Where:** `frontend/src/app/i18n/messages.pages.fr.ts:7492`.
- **Flie:** "« Btw verlegd » (en néerlandais) [...] Demandez la mention française à votre comptable".
- **Text:** `vat-royal-decrees-fisconet-collection-2026-02`, RD 1, art. 5, § 1, 9°bis: "la mention « Autoliquidation »"; 10°quater: "Régime particulier de la franchise de taxe".
- **Why it matters:** the French words are in the repository. The file's own comment that only the Dutch text is saved (ADR 0068, amendment of 23 December) is out of date.
- **Smallest correction:** give those two French statements and drop the last sentence.
- **Confidence:** high.

### 06-F6, MEDIUM: the right to a late claim can end before one year (BC77)
- **Where:** `messages.pages.nl.ts:8958`; `frontend/src/app/pages/bankruptcy-rules.ts:52`; ADR 0136.
- **Flie:** "Dat recht eindigt één jaar na het vonnis, rond {day}."
- **Text:** art. XX.165, second paragraph: the right exists only "Tot de oproeping voor de vergadering bedoeld in artikel XX.170", the closing meeting. The third paragraph adds the one-year limit, with exceptions for claims fixed in third-party or indemnity proceedings; the fourth gives six months after a final judgment of another court.
- **Why it matters:** a small bankruptcy can close within the year, so the day shown can be too late. In the rarer cases of the exceptions, "eindigt" (`bankruptcy.lateOver`) is too strict.
- **Smallest correction:** "That right ends when the creditors are called to the closing meeting, and at the latest one year after the judgment, around {day}. Exceptions exist."
- **Confidence:** high.

### 06-F7, MEDIUM: the printed list for the claim confuses the numbers and omits required content (BC77)
- **Where:** `frontend/src/app/pages/bankruptcies.ts:594-598`; `messages.pages.nl.ts:8966`.
- **Flie:** prints "Schuldeiser: {our company}" and directly below it "Ondernemingsnummer: {number}", which is the number of the **bankrupt** party. The creditor's own number is not printed. The list to attach names invoices, order and proof only.
- **Text:** art. XX.156: the claim contains the creditor's "identiteit, zijn ondernemingsnummer" and "het bedrag en de oorzaken van zijn schuldvordering, de eraan verbonden voorrechten, hypotheken of zakelijke zekerheden [...], en de titel waarop zij berust". If not, "dan kunnen de curatoren de schuldvordering verwerpen of beschouwen als niet preferente schuldvordering". A creditor with a personal surety must name that person in the claim or within three months of the judgment, or the surety (a consumer) is released.
- **Smallest correction:** label the number as the bankrupt party's, add our own number, and add the line: "State any priority, security or personal guarantee. Without it the claim can be treated as ordinary (art. XX.156)."
- **Confidence:** high.

### 06-F8, MEDIUM: without a due day, nothing says that the law sets one between businesses (BC66, BC70, BC10)
- **Where:** `messages.pages.nl.ts:8864` ("Zonder vervaldag"); `frontend/src/app/pages/supplier-to-pay-rules.ts:54`; `customer-payment-rules.ts` `groupOf`; `backend/src/domain/invoices.ts:217` (term of 0 to 365 days).
- **Flie:** a supplier invoice without a due day is never "overdue" or "this week". A customer invoice without one is never late. A term of up to 365 days is accepted without remark.
- **Text:** `late-payment-act-2002`, art. 4, § 1: without an agreed term, payment "binnen een termijn van dertig kalenderdagen" from the day after receipt of the invoice (or of the goods or services, if later). An agreed term may not exceed "zestig kalenderdagen"; a longer one is "voor niet geschreven gehouden". Arts. 5 and 6: interest and €40 follow "van rechtswege en zonder ingebrekestelling".
- **Why it matters:** the office can pay a supplier late without a warning and owe interest and €40. For its own invoices it misses that the customer is late.
- **Smallest correction:** in both "no due day" groups: "Between businesses the law gives 30 days from receipt when nothing was agreed, and at most 60 days can be agreed." On the invoice form, a note when the term exceeds 60 days. No block.
- **Confidence:** high.

### 06-F9, MEDIUM: the term for issuing an invoice is called unknown and is never shown (BC38)
- **Where:** `docs/belgian-construction/bc38.md:11` ("Still unknown: the deadline for issuing an invoice"); the invoice page is silent.
- **Text:** `vat-royal-decree-1-1992` (saved), art. 4, § 1: "uiterlijk de vijftiende dag van de maand na die waarin het belastbare feit van de belasting heeft plaatsgevonden", or in which the tax falls due on (part of) the price. For works invoiced by successive statements, § 3: the fifteenth day of the month after the period.
- **Why it matters:** a late invoice is fined per invoice (rubric I, A), and the user is not told of the term.
- **Smallest correction:** correct the page, and add one line to "Wat de factuur moet vermelden" under the date of the work.
- **Confidence:** high.

### LOW
- **06-F10** (BC77): art. XX.165 has no "§ 1", but the page, ADR 0136 and `bankruptcy-rules.ts:4` cite "XX.165, § 1". Write "XX.165, second and third paragraphs". Confidence high.
- **06-F11** (BC10): `credit-note-statement.ts:5-6` and ADR 0068 say that the Dutch text is not saved and that the words come from UNIZO. They are the decree's own. Replace the source once the text is downloaded; "BTW" in capitals is optional. Confidence high.
- **06-F12** (BC10): the register of correcting documents is a condition for the refund, not a formality to ignore: without it the company "moet [...] de belasting terugstorten" (RD 4, art. 4, § 2). ADR 0068 lists it as not built; the user is not told. One line beside a credit note is enough. Confidence high.
- **06-F13** (BC10): `docs/belgian-construction/bc10.md` sums up rubric XXXVII as "only with the customer's declaration copy". Before anything is built, add: a natural-person builder's only and own home with immediate domicile and at most 200 m² habitable area, the same cadastral parcel, VAT due by 31 December of the year of first occupation, the declaration sent before VAT falls due, the facts stated on the invoice; other rules for letting (§§ 2 and 4) and for sale (§ 3, 175 m²). Source `vat-rates-table-a-xxxvii`, text from 2 March 2026. Confidence high.
- **06-F14** (BC77): a possible refund is not mentioned. For VAT on a lost claim, the right to a refund arises "in geval van faillissement, op de datum van het vonnis van faillietverklaring" (RD 4, art. 3, with VAT Code art. 77, § 1, 7°: "wanneer de schuldvordering van de prijs geheel of ten dele verloren is gegaan"; both read on FisconetPlus). A hint "ask your accountant to recover the VAT" would save money. Confidence high on the date, medium on the conditions.
- **06-F15** (BC66): a second reminder made while the first term still runs says "We vragen je dit bedrag nu te betalen" (`customer-payments.ts:502`). This contradicts the term just given. Keep the first term's last day in the text until it has passed. Confidence high.

## 3. Questions for a lawyer, an accountant or an authority

1. First reminder: does art. XIX.2, § 3 apply in full when the contract has no penalty clause, only statutory interest? (F1)
2. Must the long reverse-charge statement stand on every construction invoice, or only when the customer has given no information? Literally the text asks for it when the customer "de [...] bedoelde informatie niet heeft verstrekt", which is the ordinary case. (F4)
3. Price revision in private contracts: what does art. 57 of the Act of 30 March 1976 require today, and does it cap the revisable part? The calculator accepts weights up to 100% of the price. UNKNOWN until the text is read.
4. Is a printed "0%" beside "Btw verlegd" accepted in practice? (F3)
5. Which material on site still belongs to the contractor after it was fixed to the building? (F2)
6. Whether the credit note's statement may be left out for a consumer. Flie prints it for everybody, which the text does not forbid.
