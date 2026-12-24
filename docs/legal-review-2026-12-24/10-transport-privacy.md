# Transport, company papers and privacy: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Read on 24 December 2026 against the saved texts in `legal-sources/` and a few official pages. Nothing in the repository was changed. "OK" means that I read both Flie and the text.

## 1. What was checked

| Ticket | Rule | Result | Note |
| --- | --- | --- | --- |
| BC21 | Flemish date tables per Euro standard | OK | `low-emission.ts` matches the Flemish decree of 27 November 2015, art. 2 § 3. |
| BC21 | Flemish access rules 2026 and 2027 | OK | No new stage in 2026 or 2027; the text plans a review in 2027 (art. 2 § 6). Flie ships no zone rule. |
| BC21 | Brussels stages 2026 and 2027 | OK | No stage on 1 January 2027. The 2025 stage is enforced (see question 1). Next stage: 2028. |
| BC21 | Brussels and Walloon date tables (annex images) | NOT CHECKED | I did not compare Flie with the images. |
| BC21 | Brussels exemption and exclusion lists | NOT CHECKED | Not reached. |
| BC45 | No inspection interval is computed | OK | The royal decree of 15 March 1968, art. 23ter, has regional versions, so not computing is right. |
| BC45 | Which inspection interval applies per region | UNSURE | I did not map every regional version. Flie states no interval. |
| BC45 | Papers on board | FAULT | 10-F6. |
| BC45 | Validity per category, Walloon decree of 21 March 2024 | NOT CHECKED | Flie asks for the printed end date. |
| BC60 | Federal request to name the driver, 15 days from sending | OK | Road Traffic Act, art. 67ter. |
| BC60 | Fine for not naming the driver | OK | Art. 29ter § 1: EUR 1,600 to 32,000 since 1 September 2026. The doubling on repeat within three years is not shown. |
| BC60 | Walloon request, 15 days from receipt | OK | Decree of 4 April 2019, art. 38. |
| BC60 | Flemish zone fine, 30 days | FAULT | The term is right; the way of sending is missing (10-F2). |
| BC60 | Brussels zone fine, objection and payment terms | OK | Code of 2 May 2013, arts. 3.2.21 and 3.2.23. Missing duties: 10-F7. |
| BC60 | Speeding fine from a Flemish municipality | FAULT | 10-F1. |
| BC60 | Municipal parking fine, 30 days | NOT CHECKED | ADR 0128 says itself that the Act of 24 June 2013 is not its source. |
| BC60 | Social contributions or tax on a fine the company pays | NOT CHECKED | Not reached. |
| BC63 | One month, three months, 72 hours | OK | GDPR arts. 12(3) and 33. |
| BC63 | Contents of the notices and the processing record | FAULT | 10-F3, 10-F4 and 10-F5. |
| BC63 | Offence data in fine letters | OK | Privacy Act of 30 July 2018, art. 10. |
| BC63 | Works council | UNSURE | The privacy papers do not mention it. No text I read requires informing it about these records (question 3). |
| BC67 | Yearly action plan and yearly report | OK | Code on well-being at work, arts. I.2-9 and I.2-22. |
| BC67 | Ten-year liability insurance certificate before work | OK | Act of 31 May 2017, art. 12 § 1: to the client and to the architect. |
| BC67 | Public works insurance proof, 30 and 15 days | OK | Royal decree of 14 January 2013, art. 24 § 2: the text confirms both terms. I did not re-read Flie's three translations. |
| BC72 | Protective equipment free, maintained and replaced | OK | Code on well-being at work, arts. IX.2-3 and IX.2-20. |
| BC73 | Days to report damage come from the policy | OK | Flie makes no legal claim. |
| BC73 | Terms in the insurance law | NOT CHECKED | Not reached. |
| BC78 | Load list, no limit compared, never "exempt" | OK | Limits are now known: 10-F10 and section 4. |
| Retention | Invoices, receipts: 7 years | OK | VAT Code, art. 60; Income Tax Code, art. 315. |
| Retention | Accident log: 10 years by default | OK | Code on well-being at work, art. I.6-12: at least ten years. |
| Retention | Social documents: 5 years | OK | Royal decree of 8 August 1980, art. 25. Hint without a number: 10-F11. |
| Retention | Part-time deviations | UNSURE | 10-F9. |
| Retention | Fine letters: 1 to 3 years, 3 by default | OK | Road Traffic Act, art. 68: three years. |
| Retention | Waste receipts: 5 years | OK | Flemish Materials Decree: "tot minstens vijf jaar na de datum van de afgifte". Brussels and Walloon rules NOT CHECKED. |
| Retention | Cooling gas records: 5 years | OK | Regulation (EU) 2024/573, art. 7: "ten minste vijf jaar". |
| Retention | Training records for dangerous goods | UNSURE | Employers must keep these five years (10-F10). |
| Retention | Periods without a legal ground | OK | Withholding 7, payments 7, neighbour photos 5, privacy log 5, after-sales 10, installer notices 5, sick-pay list 2, payment holds 5, inspection visits 5, sign rounds 5, lending notes 5, renovation loans 3 years; refusals 30 days; coordinator link 365 days. Flie or its ADR says that they are company choices. I found no law that contradicts them, but did not search every sector law. |

## 2. Findings

**10-F1 — HIGH — A company can get double the legal time to name a driver**
- Place: `frontend/src/app/pages/vehicle-letter-rules.ts:77`; `messages.pages.en.ts:1872`, `messages.pages.nl.ts:1906`, `messages.pages.fr.ts:1926`; `docs/adr/0128-vehicle-fine-letters.md:34`.
- Flie: `'flemish-municipal': { from: 'notifiedOn', days: 30 }`, whoever holds the plate.
- Text: Road Traffic Act (`road-traffic-act-1968`), art. 29quater § 2, 4°: "meerderjarige natuurlijke personen, vermoed of aangeduid overeenkomstig artikel 67bis en 67ter". Art. 67ter: "binnen een termijn van vijftien dagen te rekenen vanaf de datum waarop de vraag om inlichtingen werd verstuurd".
- Why: the fine is for a person. A company first gets the question who drove, with 15 days from sending. The only choice for a Flemish municipality shows 30 days from notification.
- Attempt to disprove: Flie does say that "a company normally gets a request to name the driver first". But that sentence gives no term, and the page still shows the 30-day date. The 15 days stand only in the explanation of the company choice (`messages.pages.en.ts:1800`), not with the letter.
- Smallest correction: when the holder is the company or the leasing company, use `sentOn` + 15 and cite art. 67ter. Keep 30 days only for a plate in a person's own name.
- Confidence: high on the texts; medium on how often municipalities send the request themselves instead of the police.

**10-F2 — MEDIUM — The Flemish zone defence must go by secured sending**
- Place: `messages.pages.en.ts:1868`, `messages.pages.nl.ts:1902`, `messages.pages.fr.ts:1922`.
- Flie: "Pay or send a written defence within 30 days of the notification".
- Text: decree of 27 November 2015 (`flemish-lez-decree-2015`), art. 10 § 3: "schriftelijk met een beveiligde zending zijn verweermiddelen". The definition refers to the Flemish planning code, art. 1.1.2, 3°: registered letter, delivery against receipt, or another permitted way with a certain date.
- Why: an ordinary letter or e-mail may not count.
- Smallest correction: add "by registered letter or against a receipt" in three languages.
- Confidence: high.

**10-F3 — MEDIUM — The privacy papers leave out how long fine letters stay**
- Place: `frontend/src/app/pages/privacy-papers-data.ts:457-458`.
- Flie: `when: ['holds.vehicles', 'choice.vehicleLetters'], periods: [ENDED]`.
- Text: GDPR (`gdpr-2016-679`), art. 13(2)(a): "de periode gedurende welke de persoonsgegevens zullen worden opgeslagen"; art. 30(1)(f): "de beoogde termijnen waarbinnen de verschillende categorieën van gegevens moeten worden gewist".
- Why: Flie has two periods for these letters, for the link to the worker (90 days by default) and for the letter (3 years by default). The drafts name the letters but print neither period.
- Smallest correction: add both choices to `periods` when the choice is on.
- Confidence: high.

**10-F4 — MEDIUM — The privacy papers leave out how long neighbour photos stay**
- Place: `privacy-papers-data.ts:325-339`.
- Flie: the only period is `period.photoDays`; neighbour photos are added as data only.
- Text: as in 10-F3.
- Why: these photos stay for `neighbourPhotoYears` (5 years by default). The reader sees only the much shorter photo period.
- Smallest correction: add that choice to `periods`.
- Confidence: high.

**10-F5 — MEDIUM — The processing record misses customers' data**
- Place: `backend/src/domain/privacy-papers.ts:84-85`; `privacy-papers-data.ts:1503`.
- Flie: `installerNotices: false, installerNoticeYears: false`; the foot says "Alleen wat Flie bewaart staat erin".
- Text: GDPR art. 30(1)(c) and (f) ask for the categories of persons and data, and the periods.
- Why: Flie holds a customer's name, e-mail, phone and meter number for installed devices, and names and addresses on invoices to private customers (`docs/privacy-inventory.md`). Neither is in the record, and the draft does not warn about it.
- Smallest correction: add both kinds, or say at the foot that they are missing.
- Confidence: high on the gap; medium on the exact list.

**10-F6 — MEDIUM — The permit must be on board outside Wallonia too**
- Place: `messages.pages.en.ts:5066`, `messages.pages.nl.ts:5154`, `messages.pages.fr.ts:5200`.
- Flie: "In Wallonia the authorisation and any annexes must be on board the exceptional vehicle".
- Text: royal decree of 2 June 2010 (`exceptional-vehicles-royal-decree-2010`), art. 36: "De originele vergunning en haar eventuele bijlagen worden bewaard aan boord van het uitzonderlijk voertuig".
- Why: naming Wallonia alone suggests that the duty does not exist elsewhere. The older text also asks for the original.
- Smallest correction: add the sentence for the other regions with art. 36.
- Confidence: high for Flanders; medium for Brussels (question 2).

**10-F7 — LOW — Brussels letter: three consequences are missing**
- Place: `messages.pages.en.ts:1870` and its translations.
- Flie: "Object in writing, with reasons, within 30 days from the seventh day after sending".
- Text: Brussels Code, art. 3.2.18 § 3: a company that contests must give "de identiteit van de bestuurder". § 1, 3°: the plate holder stays jointly liable if the fine is not paid in time. Art. 3.2.22: "vermeerderd met 20 %".
- Smallest correction: add one sentence with these three points.
- Confidence: high.

**10-F8 — LOW — The usual driver is named only for leased vehicles**
- Place: `messages.pages.en.ts:1886`, `messages.pages.nl.ts:1922`, `messages.pages.fr.ts:1942`.
- Flie: "If a usual driver is registered for the vehicle, that person answers instead", shown only when the holder is a leasing company.
- Text: Road Traffic Act, art. 67ter, last paragraph: it covers any vehicle "ingeschreven op naam van een rechtspersoon".
- Smallest correction: show the sentence for the company's own plate as well.
- Confidence: high.

**10-F9 — LOW — The part-time advice covers hours but not plans**
- Place: `messages.pages.en.ts:8441` and translations.
- Flie: "Flie deletes time records after {years} years. Set at least six years to stay above what the law asks."
- Text: Programme Act of 22 December 1989 (`programme-act-1989-12-22`), art. 167: the deviation document stays five years after the month that follows the quarter.
- Why: deviations compare hours with the published plan, but plans have their own period (`planYears`). With a shorter one, Flie can no longer rebuild an old document. A printed copy solves this.
- Smallest correction: check `planYears` in the same warning.
- Confidence: medium.

**10-F10 — LOW — Dangerous goods: the design record is out of date**
- Place: `docs/adr/0140-vehicle-loads.md:7` and `:13`; `frontend/src/app/pages/office-rules.ts:190`.
- Flie: "The annex with those limits is not among the saved texts"; "Litres and kilograms are never added together."
- Text: ADR 2025 (ECE/TRANS/352), 1.1.3.6.3 and 1.1.3.6.4: the calculation does add kilograms and litres, after a multiplication per transport category.
- Why: right for a plain list, wrong for a later points total. A driver's training record must also stay "minimum vijf jaar" (royal decree of 28 June 2009, art. 16), while Flie's training records follow the general period for ended records.
- Smallest correction: update the ADR with section 4; note the five years at the training period.
- Confidence: high.

**10-F11 — LOW — The time-record setting gives no number**
- Place: `messages.pages.en.ts:2613`, `messages.pages.nl.ts:2662`, `messages.pages.fr.ts:2689`.
- Flie: "Choose this from your legal duty to keep working-time records."
- Text: royal decree of 8 August 1980, art. 25: five years for social documents. Programme Act of 1989, art. 167: five years and some months.
- Why: the user must find the period alone. A short period deletes proof.
- Smallest correction: repeat the six-year advice of the part-time page here.
- Confidence: medium; art. 25 lists specific documents, not every time record.

## 3. Questions for a lawyer or an authority

1. **Brussels zone.** The official Brussels page says that Euro 5 diesel and Euro 2 petrol are banned since 1 January 2026, that fines go out since 1 July 2026, and that one EUR 350 fine covers twelve months. Which text holds the twelve-month rule? I did not find it in the saved Code or decree.
2. **Exceptional vehicles.** Justel's heading says that the royal decree of 2 June 2010 is repealed for Brussels by "BWG 2024-03-21/80", which looks like a Walloon decree. Does the 2010 decree still apply in Brussels?
3. **Works council.** Must the employer inform or consult it before using the vehicle, trip and fine records about workers?
4. **Dangerous goods.** When does a van that supplies a site count as "accessoirement à leur activité principale", and when as the company's own supply, which 1.1.3.1 c) excludes?
5. **Flemish municipal fines.** Does the municipality or the police send a company the request to name the driver?

## 4. Dangerous goods: the gap is settled for a large part

- **The decree is already saved** as `dangerous-goods-royal-decree-2009`. Its number is 2009014168; the number in the assignment, 2009014187, is wrong. It applies ADR to transport inside Belgium (arts. 1 and 2).
- **It is repealed in Brussels** since 27 October 2022 by the decree of 22 September 2022 (2022-09-22/08), which is not saved. Flanders and Wallonia keep it with their own versions of some articles.
- **It gives no general exemption for small loads.** Art. 8 only lets the minister's delegate grant exceptions.
- **Small loads for sites, ADR 1.1.3.1 c).** Transport beside the main activity, such as supplying building sites, is free of ADR up to 450 litres per packaging and within the totals of 1.1.3.6. Measures against leaks stay required. It does not cover the company's own supply or its internal or external distribution.
- **Totals per vehicle, ADR 1.1.3.6.3.** Category 0: 0. Category 1: 20 (some substances 50 kg). Category 2: 333. Category 3: 1,000. Category 4: no limit.
- **Mixed loads, 1.1.3.6.4.** Category 1 × 50 (the 50 kg substances × 20), category 2 × 3, category 3 × 1; the sum may not exceed 1,000. Below it only part of ADR falls away.
- **Units.** Articles: gross kilograms without packaging. Solids and liquefied or dissolved gases: net kilograms. Liquids: litres. Compressed gases: litres of water capacity.
- **2027.** The amendment text (ECE/TRANS/WP.15/274) keeps 20, 333 and 1,000 but removes the 50 kg exception and its factor 20, with a transition until 31 December 2030. I found no change to 1.1.3.1 c). The final 2027 edition is unread: the UNECE site refused automated reading (403), and I stopped.
