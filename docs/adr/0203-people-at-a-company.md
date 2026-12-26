# ADR 0203 — Working partners, helpers and contact persons at a company, encrypted

Status: the owner agreed to recording these facts on 26 December 2026 ([D-f13a8f37-638a-4690-b5d1-e450381a8685](../decisions/d-f13a8f37-638a-4690-b5d1-e450381a8685.md#d-f13a8f37-638a-4690-b5d1-e450381a8685)), on the standing condition that personal data is encrypted and can be deleted; everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

[BC4](../belgian-construction/bc4.md) asks for the working partners and helpers of a company, and [BC36](../belgian-construction/bc36.md) for the contact person a posting employer names. Neither is a worker in Flie.

The rules, read in the saved texts:

- Since 1 July 2024, for works in immovable property, working partners and self-employed helpers are registered in the KBO before their activity starts, and its end within fifteen days. An assisting spouse is not covered (royal decree no. 38, arts. 23bis/1 and 23bis/2; `royal-decree-38-1967`).
- An employer who posts workers names a liaison person to the authorities before the posting; road-transport drivers have their own rule (Act of 5 March 2002, art. 7/2; `posting-act-2002`).

## Decision

- **Two company choices, off by default:** `workingPartners` and `companyContacts`. Administrators only.
- **One line per person**, in a new table `sealed_employer_records` (migration 0281), sealed as in [ADR 0153](0153-encrypted-personal-records.md). Readable without the key: the company, which list, and for a partner whose activity ended the last day.
  - *Partner or helper:* name, role, start, end and the day of registration as the company showed it. Also for the company itself.
  - *Contact person:* name, role, phone, e-mail and whether this is the liaison person for posted workers. Only at other companies.
- **Never recorded:** a national or bis number, the shares somebody holds, a birth date.
- **Notes in the dossier:** no day of registration recorded; registered after the start; the end to report, with its last day; and a company that has somebody posted and no liaison person recorded. A partner registered on the day they started gives no note, because Flie does not know which came first.
- **Advice only.** Flie registers nobody, looks nothing up in the KBO and blocks nothing.
- **Deleted** by an administrator, also while the choice is off or the key is missing; and by the nightly run, on the period for ended records, counted from the end of a partner's activity or from the day the company was archived.

## Consequences

- These people are no workers, so Flie has no export per person for them. The dossier shows everything recorded about them, and an administrator removes a line there.
- The privacy papers ([ADR 0119](0119-privacy-papers.md)) name them as a kind of record of their own.

**Unknown:** whether a company's partner is "really active" is a question of fact; Flie does not ask it.
