# 14 Second check of the reduced VAT rates (BC10): AI review, 24 December 2026

This is an AI review. No lawyer or accountant checked it. It covers the uncommitted code and the words in English, Dutch and French. I changed nothing in the repository. I ran a copy of `suggestVat` outside the repository for the cases in section 3.

**Sources read:**
- Royal decree no. 20, Dutch: art. 1quater/1, table A XXXI, XXXII, XXXIII, XXXVI, XL, table B X and XI. In the French text I only looked up passages of X and XI.
- C6 = circular 2018/C/6, C67 = circular 2026/C/67 (last part only) and C73 = circular 2022/C/73, on FisconetPlus today.
- The first reviewer's saved copies of COM (VAT Commentary "Tarieven", 1 July 2024), C19 (2026/C/19) and C47 (2025/C/47). I read the passages that matter there and did not download them again. Circulars and COM are guidance, not law.

**Result:** none of the 13 findings could be disproved. The corrections fix 9 fully and 4 partly (F1, F3, F8, F10). There are 11 new findings: 2 HIGH, 2 MEDIUM, 7 LOW.

## 1. The first findings

| Id | Confirmed? | Corrected? | Why |
|---|---|---|---|
| F1 | Yes. COM on X, XXXI § 2 and XXXIII: the rate applies only "in de mate dat het gebouw voor de beoogde huisvesting wordt gebruikt". The reception example stands under boarding schools; the rule covers all | Partly | `care` and `disability` now split. A care building under `letting` does not (S2). The way to split gives a wrong rate for heating (S1). "Offices" is too wide (S5) |
| F2 | Yes. C6 6 and 36 | Yes | 6% with the circular named. The sentence on a hall run by someone else is a little too strict (S6) |
| F3 | Yes. XI § 1, 2° and § 2; COM: XI replaced the old tolerance from 1 January 2017 | Partly | The option exists in three languages. It asks the wrong question about use (S2), draws in owners of disability homes (S3) and leaves out the management mandate (S7) |
| F4 | Yes. X § 1, A and XXXVI § 1, 1° | Yes | Now a condition, in three languages. S9 adds where to go otherwise |
| F5 | Yes. C73, questions 6 and 21 | Yes | Counts from the year in which the lease or management takes effect. See question 1 |
| F6 | Yes. C6 44 and 45 | Yes | Advice added for the four kinds; only the school text says it protects. C6 45 also asks that the contractor could not determine the rate himself, and that there is no collusion |
| F7 | Yes. COM on X: "koten" are no "internaten" | Yes | Student rooms of a private owner are excluded, in three languages |
| F8 | Yes. C47 says stoves were treated as central heating only by a tolerance that has ended | Partly | The reason now starts with the stove. The help still sends the stove to this choice (S8) |
| F9 | Yes. XI § 2; C73, question 14 | Yes | Both signatures, no 12% before filing, who is invoiced, and the duty on the quotation are all there |
| F10 | Yes. XXXII § 1, 1°, c | Partly | Both customers added, but a comma was lost in all three languages (S4) |
| F11 | Yes. C73, note 2 | Yes | Named in the option and in the help |
| F12 | Yes | Yes | This sentence is right now. The same fault stands in another sentence (S10) |
| F13 | Yes, and stronger than first thought: C73, question 13, second paragraph, treats small work ordered by the social body itself in a home it rents under XI | Yes | In three languages |
| F14 | Skipped as asked | | |

## 2. New findings

Line numbers for words are en / nl / fr of `messages.pages.*.ts`.

### 14-S1, HIGH. Splitting a gas boiler in an old care home leads to 6%, which the decree forbids
- **Where:** `invoice-vat-rules.ts:159-172`; `reason.split-care` (7776 / 7918 / 7986); also `reason.split` (7755 / 7896 / 7964) for `public` and `letting`.
- **What happens:** rest home of 1990 with offices, new gas boiler. "Heating on gas" gives no rate and says: split the price, and for the residents' rooms choose "Work on the private part only". That choice gives **6%, home of at least ten years**. Without offices, the same boiler gives 12% with the fossil heating reason, so the words and the code contradict each other.
- **Source:** XXXI § 4, 3°: "Het verlaagd tarief is in geen geval van toepassing op [...] het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen".
- **The other way round:** a heat pump in a care home of eight years with offices follows the same path and gets 12%, although art. 1quater/1 gives 6% for the residents' part.
- **Cause:** "private part only" replaces the kind of work, so Flie forgets that it is a boiler or a heat pump.
- **Smallest correction:** in a mixed building, give `heat-pump` and `fossil-heating` a reason of their own: "Split the price. The part for the residents or tenants has the rate Flie shows when you answer that the whole building is for living in; the rest is at 21%. Do not choose 'Work on the private part only' for this line." Add a test for both cases.
- **Confidence:** high.

### 14-S2, HIGH. An investor's care building with offices gets 12% or 6% on everything
- **Where:** `invoice-vat-rules.ts:138-139` (`isCareBuilding` is false for `letting`); `special.letting` (7666 / 7805 / 7873); `use.private` (7694 / 7833 / 7901).
- **What happens:** the correction of F3 sends the owner of a rest home to `letting`. That kind asks the question for a home: "Only or mainly to live in". A rest home with a reception and offices is mainly to live in, so the office picks that. Flie gives 12%, or 6% from ten years, on the whole roof. This is F1 again by another door.
- **Source:** COM on XXXI: the rules on main use are "niet van toepassing op de in rubriek XXXI, § 2, van tabel A, beoogde instellingen met een sociaal karakter". XI § 1, 2° covers the same complexes as X, d).
- **Smallest correction:** add to `specialHelp.letting`: "In a care building only the rooms for the residents' stay count. If it also has a reception, administrative offices or a workshop, choose the second answer about its use." Better: make the let care building a kind of its own that asks `careUse`.
- **Confidence:** high from ten years. For 12% under XI it follows from X; I found no text on XI that says it in so many words.

### 14-S3, MEDIUM. The owner who lets a home for people with a disability is sent to 12%
- **Where:** `special.letting` (7666 / 7805 / 7873), "a care building let to who runs it"; `specialHelp.disability` (7676 / 7815 / 7883), "You invoice the institution".
- **What happens:** an investor builds a group home and lets it to the institution. The help for `disability` shuts the owner out and the new option takes the owner in: 12% with declaration 110/1.
- **Source:** COM on XXXIII, still in force: the 6% "eveneens kan gelden voor de persoon die, zonder exploitant te zijn van de inrichting, het zakelijk recht [...] overdraagt, inzonderheid bij wijze van verhuur, aan de exploitant". The list in X, d) has no general entry for institutions for people with a disability, so XI does not clearly fit either.
- **Smallest correction:** add to `specialHelp.disability`: "The tax administration also accepts an owner who lets the building to the institution." Add to `specialHelp.letting`: "For a building of an institution for people with a disability, choose that institution."
- **Caution:** the fixed statement for XXXIII says that the customer runs the institution. For an owner that is not true, so tell the office to ask its accountant about the statement.
- **Confidence:** high on the guidance.

### 14-S4, LOW. A comma is missing in the list of customers for an adapted home
- **Where:** `specialHelp.adapted` (7674 / 7813 / 7881): "intermunicipal body recognised non-profit", "intercommunale erkende vzw", "une intercommunale une ASBL reconnue". It reads as one customer instead of two.
- **Source:** XXXII § 1, 1°, b names "een intercommunale" and c names "een vereniging zonder winstoogmerk".
- **Smallest correction:** a comma after "body", "intercommunale" and "intercommunale".

### 14-S5, MEDIUM. "Offices" also takes in staff rooms that have the low rate
- **Where:** `careUse.private` and `careUse.mixed` (7779-7780 / 7921-7922 / 7989-7991); `reason.split-care` (7776 / 7918 / 7986).
- **What happens:** the first answer names kitchens, dining rooms and care rooms, not staff rooms. A home with only a nurses' office must then choose "offices" and gets 21% on that part.
- **Source:** COM on XXXI § 2: "de lokalen bestemd voor het personeel ten dienste van de huisvesting"; "het bureau van de hoofdopvoeder en het opvoederslokaal [...] genieten derhalve het btw-tarief van 6%". At 21% are "administratieve lokalen".
- **Smallest correction:** say "administrative offices" in the second answer and in the reason. Add "and the rooms of the staff who care for them" to the first answer.

### 14-S6, LOW. School: two sentences do not match circular 2018/C/6
- `reason.school-outside` (7774 / 7916 / 7984): "A pool or sports hall that someone else runs does not count." C6 23 excludes a mere right of access. It accepts a hall that the school "huurt en exclusief gebruikt tijdens de normale schooluren". Say: "that someone else runs and the school may only enter".
- `invoice-vat-rules.ts:157-158`: "Work on business rooms only" in a school gives "The texts Flie read do not settle this". C6 17 counts the secretariat as part of the school, and C6 24 gives 6% for a commercial restaurant on a site used mainly for education. Suggest `education`: the help already asks for the main use.

### 14-S7, LOW. A care building given to manage, not let, is missing
- **Where:** `specialHelp.letting` (7682 / 7821 / 7889) and `specialHelp.care` (7680 / 7819 / 7887) name only an owner who "lets" the care building.
- **Source:** C73, questions 5 (note 3) and 17, accept a management mandate given to the body that runs assisted-living flats. This is common for single flats.
- **Smallest correction:** "lets a care building, or gives it to manage, to the body that runs it".
- The treatment and its reason (7732, 7772 and the same keys in nl and fr) still say "private home let for social housing". Add "or care building".

### 14-S8, LOW. A stove: the help and the reason send the office in two directions
- **Where:** `workHelp.fossil` (7711 / 7851 / 7919) lists "the stove" under heating. `reason.special-fossil` (7782 / 7924 / 7993) says to choose "No work on a building". The line still shows "Suggested: 6%" or "12%" in bold before that sentence.
- **Smallest correction:** add to `workHelp.fossil`: "For a stove on its own in a school, social home or care building, choose 'No work on a building'."

### 14-S9, LOW. A home let on the ordinary market: no word on what to choose
- **Where:** `specialHelp.public` (7678 / 7817 / 7885).
- **Why:** a municipality's flat of at least ten years let on the ordinary market can have 6% under XXXI, because the owner who lets is an end user (C19 5.1.2). The help only says that it does not belong here.
- **Smallest correction:** "For ordinary letting, choose an existing or a new home instead."
- **Also:** a municipality entered as "Someone else" gets 12% for a home of any age and is not asked its year (`invoice-vat-rules.ts:141-143`), while this help promises 6% from ten years. Ask the age for every customer of `public`.

### 14-S10, LOW. "A new home has no lower rate without the declaration" is not true
- **Where:** `reason.new-home` (7751 / 7892 / 7960).
- **Why:** a new home let to a social rental agency has 12% (XI § 2), a new social home 6% (XXXVI). An investor in assisted-living flats who picks "A new home" gets 21% and a sentence that ends the search.
- **Smallest correction:** add "unless it is one of the buildings with a rate of their own".

### 14-S11, LOW. After confirming, an old care building comes back as an ordinary home
- **Where:** `invoice-vat-rules.ts:247-248` (`knownAnswers`). A line confirmed as `renovation` fills in "An existing home".
- **Why:** a rest home of ten years or more is also confirmed as `renovation`. When the office opens the draft again, Flie asks the question on main use for a home, which does not apply to these buildings (see S2).
- **Smallest correction:** for `renovation`, fill in the customer only and ask again what the work is done on.

## 3. Cases I ran (invoice year 2026)

| Case | What Flie gives | Judgement |
|---|---|---|
| New rest home, with offices | No rate, split; residents 12%, offices 21% | Right |
| Rest home of 1990, with offices | Split; residents 6%, offices 21% | Right, except heating (S1) |
| Assisted-living flats, investor lets to the operator, new | 12% with the papers | Right for flats; wrong with offices (S2) |
| Municipality flat, social letting, 2018 / 1990 | 12% / 6% | Right |
| Municipality flat, ordinary letting | Help says it does not belong here | Right, no way out (S9) |
| Lease to a social rental agency, home of 2018 | 12%; heat pump 6% | Right |
| School playground, fence, mowing | 6% | Right |
| Boarding school: itself exempt as education / not | 6% as school / 12%, or 6% from ten years | Right (C6 14) |
| Heat pump in a care home of eight years | 6%, art. 1quater/1, with the right statement | Right; with offices S1 |
| Group home with a workshop | Split; home 6%, workshop 21% | Right; for an owner who lets, S3 |

The three languages give the same rates, customers and conditions in every text that was changed.

## 4. Questions for an accountant or the administration
1. The lease of fifteen years: XI § 6 lets it end "ten vroegste op 31 december". The examples in C73, question 21, say it may not end "vóór of op 31.12.2036". Flie follows the decree. Is a lease that ends on 31 December itself long enough? A lease that ends later avoids the question.
2. Fossil heating at 12% in a care home or public home of ten years or more is still open (first review, question 1).

## 5. Not checked
The French text beyond X and XI, COM on XI in full, tests, the API, the migration, `docs/` and the deposit rules of BC83.
