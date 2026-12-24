# 14 Reduced VAT rates for special buildings (BC10) and the deposit day (BC83): AI review, 24 December 2026

This is an AI review. No lawyer or accountant checked it. It covers the uncommitted, non-test code only. Line numbers are those of the checkout at the time of reading.

**Read in full, Dutch and French:** royal decree (RD) no. 20, art. 1 and 1quater/1, table A XXXI, XXXII, XXXIII, XXXVI, XL, table B X and XI. Table A XXXVII in Dutch only. RD no. 1, art. 4. The SWCS and Housing Fund clauses on payment and contract, the SWCS news page, and the Flemish energy decree art. 7.9.2/0/15 and /16.
**Read on FisconetPlus today. This is guidance, not law:**
- C6 = circular 2018/C/6 (schools), as changed by C67 = circular 2026/C/67.
- C73 = circular 2022/C/73 (heading XI).
- C47 = circular 2025/C/47 (fossil heating). Read in a republished copy, not on FisconetPlus.
- C19 = circular 2026/C/19 (heat pumps), only the parts on the customer and on new homes.
- COM = VAT Commentary "Tarieven", edition of 1 July 2024, the titles on XXXI § 2, XXXII, XXXIII, XXXVI and X. A newer edition may exist.

**Counts:** 1 HIGH, 6 MEDIUM, 7 LOW.

## 1. Result per rule

| Ticket | Rule | Result |
|---|---|---|
| BC10 | School, university, pupil guidance: 6%, any customer | OK. C6 41 and 42 confirm the owner, the tenant, the developer and the subcontractor |
| BC10 | School, work outside | FAULT (F2) |
| BC10 | School, demolition: no suggestion | OK as caution. C6 29 counts demolition as work on a building, but no text read settles demolition alone |
| BC10 | Social housing company or fund: 6%, invoiced to it | OK. "Under social policy" is missing (F4) |
| BC10 | Adapted rented home: 6% | OK. Two kinds of customer are missing (F10) |
| BC10 | Institution for people with a disability: 6% | FAULT for rooms not used for housing (F1) |
| BC10 | Home of a public body: 12%, 6% from ten years | OK on rate and customers. A condition is missing (F4) |
| BC10 | Care complex: 12%, 6% from ten years | FAULT for rooms not used for housing (F1); owner who doesn't run it (F3) |
| BC10 | Private letting: 12%, 6% from ten years | Rate OK. The 15-year term is described wrongly (F5) |
| BC10 | Ten-year switch, `occupiedIn <= year - 10` | OK. Whole calendar years. "Not occupied, or the work makes it a new building" is right, also for heavy conversions (C73, "omvangrijke werken") |
| BC10 | Heat pumps, 2026 to 2030, under ten years or new | OK. Art. 1quater/1 § 2, 1° takes in XXXI § 2, so care homes too. New homes rest on C19 only, and Flie says so |
| BC10 | Outside work, pools, saunas: 21% | OK for XXXII, XXXIII, XXXVI, X and XI |
| BC10 | Ordinary cleaning: 21% | OK for all seven kinds |
| BC10 | Business part of a home: 21%, split when mixed | OK for social, adapted, public and letting |
| BC10 | Fossil heating keeps the special rate | OK on the text. See F8 and question 1 |
| BC10 | Reverse charge before every reduced rate | OK |
| BC10 | Prescribed statements | OK. See section 2 |
| BC10 | Heading XI papers, invoice facts, copy by the last working day of the next month | OK. Gaps in F9 |
| BC10 | Quotation: same suggestion, "the rate follows the invoice" | OK. The heading XI papers are not shown there (F9) |
| BC10 | Three languages | OK. Same rates, customers and conditions |
| BC10 | "AI review" words | OK. `invoiceVat.limits` says "read by an AI and not checked by a lawyer" in all three languages, on the invoice and the quotation |
| BC83 | Deposit before the application, or before the signature (SWCS) | OK. See section 4 |
| BC83 | Deposit not asked for the Housing Fund and Flanders | OK. No such rule in the clauses read |
| BC83 | Invoice by the 15th of the next month | OK. RD no. 1, art. 4, § 1, second paragraph |

## 2. Prescribed statements
I compared every text in `invoice-statements.ts` with the decrees by program, ignoring line breaks and the kind of apostrophe. XXXI, XXXII, XXXIII and art. 1quater/1 match word for word in Dutch and French. The reverse-charge text matches RD no. 1, art. 20, § 3 in both languages.
XL, XXXVI, X and XI prescribe no fixed sentence, so showing none is right. XI does require facts on the invoice, and `lettingDuty` names them.

## 3. Findings

### 14-F1, HIGH. Care homes and disability institutions: rooms not used for housing get 6% or 12%
- **Where:** `invoice-vat-rules.ts:136` (`isSpecialHome` is false for `care` and `disability`) and `:151-153`.
- **Flie:** "Work on the building" on a whole rest home gives a firm 6% or 12%. No question is asked about other rooms and no warning is shown. Work only on other rooms gives "the texts do not settle this".
- **Text:** The rate stops where work has "geen betrekking [...] op de eigenlijke woning" (X § 2, XXXIII § 2). COM on X: "Wanneer het gebouw niet uitsluitend bestemd is voor de beoogde huisvesting [...] is het tarief van 12% slechts van toepassing in de mate dat het gebouw voor de beoogde huisvesting wordt gebruikt", and the price "dient [...] te worden gesplitst". COM on XXXIII says the same, with a sheltered workshop as example. COM on XXXI § 2: "het onthaal, het secretariaat en de vergaderzalen" are at 21%.
- **Realistic case:** a new roof on a rest home with a reception and offices. Flie suggests 12% on all of it; part is 21%.
- **What still counts as housing:** restaurants, reading rooms, staff rooms for the care itself, kitchens, laundries, cellars (COM).
- **Tried to disprove:** `workHelp.mixed` speaks only of "a home with a business". No other caveat found.
- **Correction:** for `care` and `disability`, `business-rooms` gives `normal`, and a mixed building gives `split`. Ask for these two: "Are there rooms that do not serve the residents' stay, such as a reception, offices, meeting rooms or a workshop?" Keep schools out of this: main use decides for the whole building there (C6 19 and 24).
- **Confidence:** high on the guidance. The decree itself is shorter.

### 14-F2, MEDIUM. School grounds are at 6%, and Flie says the texts do not settle it
- **Where:** `invoice-vat-rules.ts:148-149`; `reason.special-unclear` (en 7774, nl 7916, fr 7984).
- **Flie:** no suggestion, "The normal rate is 21%; ask your accountant".
- **Text:** C6 6: grounds of the campus and what is fixed there "(bv. (overdekte) speelplaats [...], sportterrein, parking, fietsenstalling, afsluitingen, toegangsweg, serre enz.) worden eveneens beoogd". C6 36 adds "tuinaanleg en –onderhoud (bv. grasmaaien)".
- **Correction:** `outside` with `school` gives `education`, with a reason that names circular 2018/C/6. Except: a pool or sports hall run by a third party, where the school only has a right of access, is not covered (C6 23). Update the code comment.
- **Confidence:** high on the guidance.

### 14-F3, MEDIUM. The owner who lets a care building to the body that runs it is missing
- **Where:** `special.letting` (en 7665, nl 7804, fr 7872), `specialHelp.letting`, `specialHelp.care`.
- **Flie:** "letting" is only "a home of a private owner". `care` says "You invoice the body that runs the home", with no word on what to choose otherwise.
- **Text:** XI § 1, 2° and § 2 also cover "de woningcomplexen die worden verhuurd aan de personen bedoeld in rubriek X, § 1, A, punt d)". Before 2017 such an owner fell under X by tolerance; XI "heeft voornoemde tolerantie vervangen met ingang van 01.01.2017" (COM).
- **Why it matters:** an investor who builds a rest home or assisted-living flats is common. An office that picks `care` gets 12% without declaration 110/1, and the rate depends on that declaration.
- **Correction:** add to the letting option "or a care building let to the body that runs it". Add to `specialHelp.care`: "If you invoice an owner who lets the building to that body, choose the private owner."
- **Note:** from ten years the 6% of XXXI also stands for such an owner, by tolerance (C19 5.1.2, which refers to XXXI). The code gives that result. For XXXIII the same tolerance is still described as in force (COM), so `specialHelp.disability` is slightly too strict.
- **Confidence:** high.

### 14-F4, MEDIUM. "Under social policy" is missing from the conditions for public bodies and housing companies
- **Where:** `specialHelp.public` (en 7677, nl 7816, fr 7884) and `specialHelp.social` (en 7671, nl 7810, fr 7878).
- **Flie:** the body "lets the private home". That is the whole test.
- **Text:** X § 1, A and XXXVI § 1, 1°: only "wanneer die goederen bestemd zijn voor de huisvesting in het kader van het sociaal beleid" / "destinés au logement dans le cadre de la politique sociale".
- **Realistic case:** a municipality lets a flat above the town hall on the ordinary market. Flie suggests 12%; the text points to 21%.
- **Caveat found:** `reason.public-housing` starts with "Housing under social policy", but not as a condition to check.
- **Correction:** add "The home serves housing under social policy, not ordinary letting."
- **Confidence:** high on the condition. No text read says how to prove it.

### 14-F5, MEDIUM. The fifteen years are counted from the wrong day
- **Where:** `specialHelp.letting` (en 7681, nl 7820, fr 7888).
- **Flie:** the term ends no earlier than 31 December "of the fifteenth year after the year of first occupation". The same page uses "first occupied" for the ten years, where it means the first use of the home ever.
- **Text:** XI § 6 says "eerste ingebruikneming". C73, questions 6 and 21, says that this is "het tijdstip waarop het contract van de hoofdhuur of van het beheersmandaat uitwerking heeft".
- **Example:** home first lived in in 2019, lease to a social rental agency from 2026. Flie's words give 31 December 2034; the administration's reading gives 31 December 2041. A lease that is too short loses the rate.
- **Correction:** "of the fifteenth year after the year in which the lease or the management mandate takes effect (circular 2022/C/73)".
- **Confidence:** high on the guidance.

### 14-F6, MEDIUM. No advice to get the customer's written confirmation where no fixed statement protects the contractor
- **Where:** `specialHelp.school`, `.social`, `.public`, `.care`.
- **Flie:** says nothing about proof for these four.
- **Text:** in XXXI, XXXII and XXXIII the invoice statement releases the contractor. XL, XXXVI and X have no such clause. For schools, C6 45 accepts release if the contractor "van de afnemer een schriftelijke bevestiging heeft ontvangen betreffende de aard en de bestemming van de beoogde gebouwen". Without it, C6 44 lets the administration claim the extra VAT from the contractor.
- **Correction:** add "Ask the customer to confirm in writing what the building is and what it is used for." For schools, name circular 2018/C/6. For the others, give it as advice, not as a rule.
- **Confidence:** high for schools; for the others I found no text that promises release.

### 14-F7, MEDIUM. Boarding school: ordinary student rooms are not excluded
- **Where:** `specialHelp.care` (en 7679, nl 7818, fr 7886).
- **Flie:** "a boarding school depends on a school or university".
- **Text:** COM on X: a boarding school also gives services such as meals and has organised community life; "koten" "kunnen niet worden gelijkgesteld met internaten". Rooms that the school or its own legal entity lets to its students do count (COM on XXXI § 2).
- **Realistic case:** a private owner builds student rooms near a university. An office may pick this kind and get 12%; it is 21%.
- **Correction:** add "Student rooms of a private owner do not count."
- **Confidence:** high on the guidance.

### 14-F8, LOW. A stove on its own: the words say 21%, the suggestion says 6% or 12%
- **Where:** `reason.special-fossil` (en 7772, nl 7914, fr 7982); `workHelp.fossil` puts the stove under this choice.
- **Text:** XXXI § 3, 3° a covers parts of central heating only, so 21% is the careful answer.
- **Correction:** tell the office to choose "No work on a building" for a stove on its own, or start the reason with it.

### 14-F9, LOW. Heading XI papers: three gaps
- `lettingDuty` (en 7796, nl 7939, fr 8007) does not say that the social body also signs declaration 110/1 (XI § 2, 1° a).
- It does not say that 12% may not be invoiced before the declaration is filed: "Zolang de verklaring niet wordt ingediend kunnen de handelingen niet gefactureerd worden met toepassing van het tarief van 12 %" (C73, question 14).
- `quotation-vat.ts` does not show the duty, although the customer must act before the first invoice. Show it there too.
- `specialHelp.letting` also never says who is invoiced: the owner, or the main tenant for smaller work (XI § 2, 2°).

### 14-F10, LOW. Adapted home: two kinds of customer are missing
`specialHelp.adapted` names only a recognised non-profit. XXXII § 1, 1° c also names a foundation of public utility and a cooperative recognised as a social enterprise.

### 14-F11, LOW. Assisted-living flats are not named
Recognised groups of assisted-living flats count as homes for the elderly (COM on X; C73, note 2). Offices may not find them under "rest home". Name them in `specialHelp.care`.

### 14-F12, LOW. "The lower rates are only for a private home" is no longer true
`reason.job-other` (en 7748, nl 7889, fr 7957). Schools and care buildings now have rates on the same page. Add "or one of the special buildings above".

### 14-F13, LOW. A housing company that only rents the home
A company that has small work done in a home it rents from a private owner may pick "home of a social housing company" (6%). C73, question 13 treats such work under XI (12%, certified copy of the lease). Add to `specialHelp.social`: "If it rents the home from a private owner, choose the private owner." Confidence: medium. XXXVI § 1, 2° can be read more widely.

### 14-F14, LOW. References
- ADR 0174 is cited in the code but did not exist in `docs/adr/` when I looked.
- Circulars 2022/C/73, 2018/C/6 and 2026/C/67 are not in `docs/legal-sources.md`. The code cites the first.

## 4. Deposit without an invoice (BC83)
- **SWCS, before the application:** the rules ask that "aucune somme n'a été versée à l'entrepreneur au titre de ces investissements". They name no day. Flie only says to ask the lender. OK.
- **SWCS, before the signature:** the news page says "aucun acompte ne peut être versé avant cette date", the signature of the loan. Flie calls this guidance, not law. OK.
- **Housing Fund:** art. 22 § 4 speaks of the contract and the start of the work, not of payment. OK.
- **Flanders:** the loan is paid on invoices dated from the application. No rule on a deposit. OK.
- **Other lender:** Flie says it does not know the rules. OK.
- No text claims that a loan is safe or lost. The three languages agree.

## 5. Could a suggested rate be wrong in a realistic case?
Yes:
1. Whole rest home or institution with offices or a workshop: too low for that part (F1).
2. Municipality letting on the ordinary market: 12% instead of 21% (F4).
3. Private student rooms taken for a boarding school: 12% instead of 21% (F7).
4. Investor's care building filed under `care`: 12% without the papers it depends on (F3).
5. A stove on its own: 6% or 12% suggested, 21% in the words (F8).
6. School grounds: no suggestion although 6% is accepted, so the customer may pay too much (F2).

## 6. Questions for an accountant or the administration
1. A new gas boiler in a care home or public home of ten years or more: XXXI leaves it out, X has no age limit and no fossil exclusion, so Flie suggests 12%. C47 says its comment is "enkel" for XXXI and XXXVII. Does the administration accept 12%?
2. Which proof shows that a municipality's home serves social policy?
3. Demolition alone of a school or a social home, before rebuilding: does the reduced rate of XL or XXXVI apply?

## 7. Not checked
The royal decree of 18 December 2026 on RD no. 1 (see 12-F1), the full COM title on XI, tests, and the API and migration beyond the list of treatments.
