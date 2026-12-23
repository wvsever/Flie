# PC 124 safety refresher: what the royal decree of 3 September 2026 binds, and from when — 2026-12-23

Record for [issue #534](https://github.com/wvsever/Flie/issues/534). An AI reading (Opus) of archived texts, not validated by a specialist and not legal advice. It changes no proposition, review, finding or application rule.

## Texts read

| Source ID | Text | Archived SHA-256 |
|---|---|---|
| `pc124-safety-cao-binding-2026-09-03` | Royal decree of 3 September 2026, Gazette of 28 September 2026, NUMAC 2026202192, with the agreement as annex | `087771c8ff6ee0ccce0c88aaccbb480ce2f203dcd69e126d32dfd10ff5771b31` |
| `pc124-cao-2026-03-19-safety-refresher` | The agreement of 19 March 2026 as deposited, 199090/CO/124 | `1b89caa90c16cf9520912900d704c3a108e15440cebd6a0470ea776880ec0f00` |
| `pc124-basic-safety-cao-binding-2023-02-17` | The amended agreement of 12 May 2022, 174204/CO/124, as annex to its own decree | see [the register](../../legal-sources.md) |
| `pc124-basic-safety-cao-binding-2024-02-21` | The amendment of 14 September 2023, 183496/CO/124 | see the register |
| `cao-deposit-notice-2026-04-23` | Notice of the deposit of 199090/CO/124 | see the register |
| `collective-agreements-act-1968` | Act of 5 December 1968, arts. 25, 26, 28, 31, 32 and 51 (consolidated to 27 January 2023) | see the register |

Both files of the 2026 agreement were already archived when this record was made, and their hashes match the register. Nothing was downloaded.

**Same text.** The annex and the Dutch column of the deposited copy were read side by side. They differ only in form (chapter "IVbis" and "II" against "4bis" and "2", list layout, "moet" against "moeten" in art. 11/1, § 3, third paragraph, and OCR errors in the deposited copy). No date, number, scope or condition differs.

## Three dates that must stay apart

| Date | What it is | Basis |
|---|---|---|
| 1 April 2026 | Entry into force of the agreement itself | Agreement, art. 5 |
| 8 May 2026 | Fifteen days after the deposit notice of 23 April 2026: the clauses on individual relations would bind other employers and workers in scope unless a written individual contract departs from them | Act of 1968, arts. 25 and 26 |
| 1 April 2026, known only since 28 September 2026 | Start of the generally binding effect | Act of 1968, art. 32 |

The first and third dates coincide here, but for different reasons. The decree gives no date of its own. Art. 32 makes it take effect on the day the agreement enters into force, and adds: "Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken." One year before publication is 28 September 2025, which is earlier than 1 April 2026, so the limit does not cut anything off.

The limit does matter for the agreement being amended. It entered into force on 1 April 2022, but its decree was published on 24 April 2023, so its generally binding effect starts on 24 April 2022. For the amendment of 14 September 2023 (in force 15 April 2023, decree published 6 March 2024) the limit again changes nothing.

Once generally binding, the agreement binds every employer and worker in the joint committee's scope who also falls within the agreement's own scope (art. 31), and ranks above the individual contract (art. 51). What the retroactive period means for sanctions was not examined.

## Effect on the existing safety training rules

- **Scope: unchanged.** Art. 1 has the same scope as the 2022 agreement: employers under PC 124 and the manual workers they employ. The decree does not extend it to white-collar staff, self-employed people or employers of another joint committee.
- **Existing articles: unchanged.** Arts. 3 and 4 of the 2026 agreement only insert chapter IVbis with arts. 11/1 to 11/3. The initial training (arts. 3 to 5), the equivalences (art. 6), training followed in another EU country (art. 7) and the new-entrant deadline (art. 8, as changed in 2023) keep their wording.
- **After the training of chapter II** (art. 11/1, § 2): first refresher ten years after the date on the attestation, then every ten years. Chapter II exists from 1 April 2022, so on this reading no refresher under § 2 can fall due before 1 April 2032.
- **After an art. 6 equivalence** (§ 3): by 31 December 2035 for a worker who entered the sector before 1 April 2026; within ten years of entry for one who enters after 31 March 2026; then every ten years.
- **VCA** (§ 4): the text says "Het behalen van een nieuw VCA-diploma", so it is obtaining a new diploma that replaces the refresher. An existing certificate is an art. 6 equivalence for the initial duty and leads to § 3; it is not itself a refresher.
- **Content** (art. 11/2): at least eight hours, half on general prevention and half on welfare-law themes or the risks of the trade.
- **Posted workers** (art. 11/3): the management committee of Constructiv must analyse how to include them. No rule for them follows from this text.

## Compared with what Flie already records

| Where | Result |
|---|---|
| `lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209` (duty, deadlines) and `lk-56637bd9-12f9-4482-8997-b5c8009cb75e` (content, VCA) | Agree with both texts. Their limitation that the start of the binding effect "was not analysed" is answered above; the records themselves are unchanged |
| `lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de` (art. 6) | Art. 6 is not amended in 2026. The start date of 24 April 2022 that it calls unverified follows from art. 32 |
| `lk-4957b17a-810f-436a-8b11-9a31ba667785` (quality assurance of training centres, art. 4) | Not affected: the 2026 agreement does not change art. 4. This says nothing about its other review findings, which stay as they are |
| [Source register](../../legal-sources.md) and [ADR 0039](../../adr/0039-safety-qualifications.md) | The same binding dates and deadlines |
| `pc124Refresher` in `frontend/src/app/pages/safety-rules.ts` | Uses 1 April 2022, 1 April 2026, 31 December 2035 and ten years as above. It is advice only and never blocks |

No gap was found that needs a new proposition.

## Still open

- `lk-f9fe26b9` mentions an attestation already more than ten years old on 1 April 2026. On the reading above no chapter II attestation can be that old. Whether training from before 1 April 2022 counts under art. 6 is not said in any saved text; Flie shows *unknown* for it (ADR 0039).
- The texts do not say from which day the second ten years run, what "intrede in de sector" means for someone who left and came back, or who bears the cost.
- Wording changes to the propositions belong to their normal independent review.
