# Subcontracting and chain liability: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Tickets: BC1, BC2, BC3, BC4, BC11, BC31, BC32, BC33, BC34, BC36, BC46, BC82.
Count: 0 HIGH, 5 MEDIUM, 6 LOW. Paths are relative to `/home/user/Flie`; `pages/` means `frontend/src/app/pages/`, `i18n` means `frontend/src/app/i18n/messages.pages.{en,nl,fr}.ts`.

Sources: the texts saved in `legal-sources/`. On 24 December 2026 I tried to check one act (12 April 1965) for later amendments on Justel. Justel answered with a CAPTCHA, so I stopped there. **I could not confirm that any act stayed unchanged after its saved copy** (for example Wage Protection Act: text updated to 14 April 2026; Act of 27 June 1969: to 2 July 2026). Nothing in this report comes from the project's memory folder.

## 1. Results

| Ticket | Rule checked | Result | In one line |
|---|---|---|---|
| BC1 | Presence threshold €500,000 | OK | "gelijk aan of hoger", Welfare Act art. 31bis § 2 |
| BC1 | Check-in and check-out from 1 January 2027 | OK | The law gives 1 January 2027; 1 April 2027 is shown only as RSZ's date (see Q1) |
| BC1, BC2 | Declaration of works: €30,000 without a subcontractor, €5,000 with one, always from two | OK | Royal decree of 27 December 2007, art. 31 |
| BC1, BC2 | Subcontractor's written notice, 5% penalty, before the start | OK | Act of 27 June 1969, art. 30bis §§ 7 and 8 |
| BC2 | Liability up the chain: order, 30 days, limit to the price, 65% cap | OK | Art. 30bis §§ 3 and 3/2 |
| BC3 | Check on the day of payment; reason for the consultation from 1 January 2027 | OK | Default of one day fits "op het ogenblik van de betaling"; art. 12 § 4 |
| BC34 | 35% RSZ, 15% tax, 15% RSVZ, base without VAT | OK | Art. 30bis § 4; Recovery Code art. 55; royal decree no. 38 art. 15/1 § 6 |
| BC34 | RSVZ part falls away when social and tax debts both exist | OK | Art. 15/1 § 1, 5° |
| BC34 | Certificate: €7,143 and 20 days | OK | Tax: royal decree of 20 December 2019 art. 5 and circular 2024/C/88; RSZ: art. 23. See Q4 for smaller invoices |
| BC34 | RSVZ start on 30 October 2026 | UNSURE | Only RSVZ's page gives that date (Q3) |
| BC34 | Advances | FAULT | F1 |
| BC34 | Credit notes | UNSURE | No text read covers them; refusing an amount is right (Q2) |
| BC46 | 14 working days, both Saturday readings, one year at most, for a company further down | OK | Wage Protection Act arts 35/1 to 35/4 |
| BC46 | The same for a company hired directly | FAULT | F2 |
| BC46 | What to do on a demand for payment | FAULT (small) | F8 |
| BC36 | Flemish duties: documents, reporting, start dates, ten years at most | OK | Decree of 7 December 2018 arts 79/1 to 79/3 |
| BC36 | Wording of the Flemish statement | FAULT | F3 |
| BC36 | Illegally staying workers outside Flanders | FAULT | F4 |
| BC36 | Statement on wages due (content, knowledge, 14 working days) | OK | Arts 35/6/1 to 35/6/3; scope for a main contractor unclear (F7, Q6) |
| BC4 | Posting papers, A1, work permit, ten-year insurance reminder | OK | Read only for the chain; permit renewal terms and country list NOT CHECKED (other field) |
| BC11 | Limosa report by the client, 8-day and 5-day exceptions | OK | Programme Act of 27 December 2006 arts 141 and 155 |
| BC11 | Other codes of the ready check (safety, pipelines, asbestos, fire, first aid) | NOT CHECKED | Outside this field |
| BC31 | Class amounts, thresholds €75,000 and €50,000, categories, provisional recognition, renewal | OK | Act of 20 March 1991, royal decree of 26 September 1991; small gaps in F6 |
| BC31 | Subcontracting levels: 3 for a category, 2 for a subcategory, one extra | OK | Royal decree of 14 January 2013 art. 12/3 § 2 |
| BC31 | List of subcontractors at the start (art. 12/1) | OK | |
| BC32 | Rows on declaration, presence, withholding, Flemish chain | FAULT | F5 and F9; all other rows NOT CHECKED (other fields) |
| BC33 | Catena comparison | OK | It reads and compares only; it judges nothing and carries no legal rule |
| BC33 | Catena, CIaO and billretainment technical contracts | NOT CHECKED | Technical interfaces, not law |
| BC82 | 15 days counted from the day after, weekend and holiday shift, addressees, consequences, tax seizure | OK | Judicial Code arts 52, 53, 1452, 1453, 1456, 1539, 1542; Recovery Code art. 21 |
| BC82 | Withholding continues during a seizure | OK | Act of 27 June 1969 art. 30bis § 11 |
| BC82 | Supporting documents and day of paying over | FAULT (small) | F10 |

## 2. Findings

### 05-F1, MEDIUM: Flie says the texts are silent on advances, but they cover part payments (BC34)
- Where: `pages/withholding-proposal-rules.ts:47` ("Advances and credit notes are in no text read") and `:121`; `i18n` key `withholdingProposal.refusal.advance` (en:6218, nl:6334, fr:6389); `docs/adr/0073-proposed-withholding.md:23`.
- Flie says: "No amount proposed: the texts the project has read say nothing about advances. Ask your accountant."
- Text: "een deel of het geheel van de prijs betaalt [...] is verplicht bij die betaling 35 pct. [...] in te houden" (`social-security-act-1969`, art. 30bis § 4). The same words are in Recovery Code art. 55 §§ 1 and 2 and in royal decree no. 38 art. 15/1 § 6. The duty hangs on paying part of the price, not on an invoice for finished work.
- Why it matters: a user can read this as "no rule for advances". Missing the RSZ part costs the amount plus a surcharge "gelijk aan het te betalen bedrag" (§ 5).
- Why not HIGH: Flie names no amount and sends the user to an accountant.
- Smallest correction: "The law asks to withhold on every payment of part of the price. An advance on the price appears to fall under that. Ask your accountant before you pay." Better: propose the normal percentages on the advance, with that note.
- Confidence: high on the text, medium that every advance is "part of the price" (Q2).

### 05-F2, MEDIUM: wrong clock for a notice about a company hired directly (BC46)
- Where: `pages/wage-notices.ts:271-279` (`lines()` gives every notice the same lines) and `:143-145`; `i18n` keys `wageNotices.starts` (en:2022) and `wageNotices.longest` (en:2024). The page's introduction accepts notices about a company working for yours "directly or further down".
- Flie says, for every notice: "Joint liability starts after 14 working days" and "It lasts one year at most". For a direct company only a short remark under the projects adds: "hired by your company: another rule applies, see the statement on wages due".
- Text: for construction the liability of the direct contracting party is "uitsluitend geregeld door deze afdeling" (`wage-protection-act-1965`, art. 35/6/2). Under art. 35/6/3 that party is liable from the first day, without any notice, unless it holds a written statement signed by both. The 14 working days apply only where such a statement exists. That section contains no one-year maximum.
- Why it matters: a company without a signed statement is told that it has 14 working days, while it is already liable.
- Why not HIGH: the remark does say that another rule applies, and the project page explains the statement. The remark is missing when the company is in no recorded chain.
- Smallest correction: when any place is `direct`, replace both lines with: "You hired this company. Without a statement signed by both, you can already be liable for the wages for your works. With one, you can be liable for work from 14 working days after you knew. The one-year limit is not in this rule." When the company is in no chain, show both cases.
- Confidence: high.

### 05-F3, MEDIUM: the Flemish statement omits one of the two elements in the law (BC36)
- Where: `pages/chain-request-text.ts:43` (nl), `:72` (fr), `:102` (en); the hint `chain.statement.hint` (en:2255, nl:2298, fr:2321) has the same gap.
- Flie prints: "Wij verklaren dat wij geen illegaal verblijvende onderdanen van derde landen tewerkstellen of zullen tewerkstellen, als werknemer of als zelfstandige."
- Text: the statement confirms "dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België" (`foreign-workers-act-1999-recopy-2026-12`, Flemish art. 12/4 § 1, second paragraph, 1°).
- Difference: the second element is about the subcontractor's own self-employed work without a right to stay. Flie's words cover only people it employs. This matters most for a sole trader. The exemption from the penalty depends on this statement.
- Smallest correction: use the words of the law, in all three languages: "... tewerkstellen en zullen tewerkstellen, en geen zelfstandige beroepsactiviteit uitoefenen zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België."
- Confidence: high that the element is missing; medium that an inspector would reject the shorter statement.

### 05-F4, MEDIUM: the federal rule on illegally staying workers is missing for Brussels and Wallonia (BC36, BC4, BC32)
- Where: `pages/obligation-inventory-data.ts:472-481` (row OBL-d4349b3b, `region: 'flanders'`); `i18n` keys `chain.statement.title` ("Statement and documents (Flanders)", en:2245) and `chain.statement.hint`. A search for "35/9" in the application and the documents outside the legal knowledge files finds nothing. ADR 0098 lists the related notice (Social Penal Code art. 49/2) as not built, but no screen says so.
- Flie: presents the written statement as a Flemish matter only.
- Text: the contractor without a chain, or the intermediate contractor, is "hoofdelijk aansprakelijk voor de betaling van het door hun rechtstreekse onderaannemer nog verschuldigd loon", unless it holds "een schriftelijke verklaring" that the direct subcontractor "geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen" (`wage-protection-act-1965`, art. 35/9, in force since 4 March 2013). It is a federal act with no regional limit. Arts 35/10 and 35/11 add liability by knowledge for indirect subcontractors and for the client.
- Why it matters: a company working only in Brussels or Wallonia learns nothing about a statement that removes this liability.
- Smallest correction: add one federal inventory row (arts 35/9 to 35/11) and one sentence in the hint: "Everywhere in Belgium, this statement also protects against liability for the wages of illegally staying workers." Offer the letter without the Flemish document list on sites elsewhere.
- Confidence: high on the text and the gap. Regional penalty rules in Brussels and Wallonia were not checked.

### 05-F5, MEDIUM: duties missing from the obligations inventory (BC32)
- Where: `pages/obligation-inventory-data.ts:308-362` has rows for the RSZ and the tax withholding only.
- Missing, by search on RSVZ/INASTI, 15/1, 35/2 to 35/6, seizure and "derdenbeslag":
  1. withholding 15% for RSVZ (`royal-decree-38-1967`, art. 15/1 § 6: "is verplicht bij die betaling 15 pct. [...] in te houden");
  2. putting up a copy of a notice on unpaid wages (Wage Protection Act arts 35/4 and 35/6/4);
  3. the third party's declaration within 15 days of a seizure (Judicial Code arts 1452 and 1539).
- Flie carries out or supports all three elsewhere (BC34, BC46, BC82), so the overview contradicts the application. The page does say: "The list is not complete".
- Smallest correction: add the three rows.
- Confidence: high.

### 05-F6, LOW: small gaps around recognition (BC31)
- `i18n` key `publicChain.class.below` (en:2179, nl:2222, fr:2244) says "No recognition needed". Art. 3 of the Act of 20 March 1991 still asks such a contractor to meet the conditions of art. 4 § 1, 1°, 4° and 7°. Add "some conditions of the Act still apply".
- `pages/recognition-rules.ts:120` tests the class held today, not on the day the contract was concluded. For a contract that already runs, this can show a wrong result.
- Temporary partnerships (art. 11) are not mentioned.
- Confidence: medium.

### 05-F7, LOW: the statement on wages due promises too much to a main contractor (BC36)
- Where: `i18n` key `chainWages.intro` (en:2258, nl:2301, fr:2324): "A written statement that you both signed takes that away."
- Text: art. 35/6/3 § 2 speaks of "De aannemer, bij gebrek aan keten van onderaannemers, of de intermediaire aannemer". Art. 35/6/1, 5° defines the intermediate contractor as "iedere onderaannemer ten overstaan van de na hem komende onderaannemer". A main contractor whose subcontractor itself subcontracts is in neither group on a literal reading.
- Smallest correction: add "If the company you hired hires others in turn, ask your adviser which rule applies to you." See Q6.
- Confidence: medium.

### 05-F8, LOW: the notice page does not say what a demand for payment does (BC46)
- Where: `pages/wage-notices.ts:263-292`.
- Text: whoever is jointly liable must pay "onverwijld" once asked by registered letter by a worker or the inspection (art. 35/3 § 1). Interest runs "Vanaf de vijfde werkdag na verzending van de aanmaning" (art. 35/6).
- Also, `wageNotices.toPost` (en:2031) tells every company to put up a copy. For a direct company this is due only "indien de gemelde werkgever de aanplakking [...] niet heeft verricht" (art. 35/6/4). Doing it anyway does no harm.
- Smallest correction: one line: "If a worker or the inspection asks for payment by registered letter, act at once: interest runs from the fifth working day after it was sent."
- Confidence: high.

### 05-F9, LOW: start date of the Flemish document duty (BC32)
- Where: `pages/obligation-inventory-data.ts:507-516`, row OBL-e38d408b, `from: '2026-10-16'`.
- That is the date of the current version of the decree. The duty itself binds contractors since 1 January 2025 and principals since 1 January 2026, as the row above it says for the statement. A reader may think nothing was due before 16 October 2026.
- Smallest correction: `from: '2025-01-01'`, with a note that the present list dates from 16 October 2026.
- Confidence: medium; I did not read which list applied before that date.

### 05-F10, LOW: seizure sheet leaves out two points (BC82)
- Where: `i18n` keys `holds.sheet` (en:10389) and `holds.kind.pay-over` (en:10402, nl:10575, fr:10680: "Pay the money to the sender").
- Text: "Afschrift van de stukken tot staving wordt gevoegd bij de verklaring" (Judicial Code art. 1453, second paragraph). After an enforcement seizure, money is handed over "Ten vroegste twee dagen na het verstrijken van die termijn van vijftien dagen", counted from the notice to the debtor, and "op overlegging van het exploot van aanzegging" (art. 1543).
- Also, `holds.law` (en:10417) says "The RSZ and tax withholdings on works stay due". The RSVZ withholding stays due too: royal decree no. 38 art. 15/1 § 8 names "beslag onder derden". Add RSVZ.
- Smallest correction: add "Attach copies of the supporting documents" and "For a bailiff's seizure, pay over only when the bailiff shows the notice to the debtor, at the earliest two days after its 15 days."
- Confidence: high for bailiff seizures. A tax claim follows Recovery Code art. 21, not these two days.

### 05-F11, LOW: a stale line in the source register (BC34)
- `docs/legal-sources.md:1653` already says that partial payments are covered ("een deel of het geheel van de prijs"), while ADR 0073 line 23 and the code comment say no text covers advances. Align them when F1 is fixed.

### Tested and dropped
- Flie ignores a debt certificate for an invoice below €7,143. The acts cap the withholding at the debt for every payment, so this looked like a fault that makes users withhold too much. Circular 2024/C/88 says: "indien de factuur kleiner is dan 7.143,00 EUR (exclusief btw) is de inhouding en storting van 15 % automatisch van toepassing", and RSZ's FAQ offers the certificate only above that amount. Flie follows both. The tension with the acts remains as Q4.

## 3. Questions only a lawyer or an authority can settle

1. RSZ: what must a site register between 1 January 2027 (the law) and 1 April 2027 (RSZ's date for check-out), and will inspectors accept the old way in between?
2. RSZ, FOD Financiën, RSVZ: must one withhold on an advance, and how are a credit note and a later final invoice treated?
3. RSVZ: which instrument set the start on 30 October 2026? Art. 77 of the Programme Act of 22 December 2023 set 1 July 2024 as the latest date. Without one, was the duty already in force for debtors shown in the public database? This is already on `docs/texts-to-download.md`; the text may not exist.
4. RSZ and FOD Financiën: may a payer limit the withholding to a proven smaller debt when the invoice is below €7,143, since the acts cap it at "het bedrag van de schulden"?
5. Does Saturday count in the 14 working days of the Wage Protection Act? Flie shows both readings and advises the earlier one, which is safe.
6. Does art. 35/6/3 (or 35/9) reach a main contractor when its subcontractor subcontracts in turn, and does the signed statement then protect it?
7. Is the shorter Flemish statement already signed by subcontractors still good, or must it be signed again (F3)?
8. When the "one subcontractor" exception of the declaration of works is tested, are subcontractors at every level counted?
9. When does the 15-day term start for a tax seizure sent by registered letter: on presentation or on the third working day? Flie shows a caveat.
