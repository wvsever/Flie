# Official attendance providers off in the 2027 release; 1 January 2027 is the legal start, 1 April 2027 only RSZ's service date

[Back to the decision index](../decisions.md)

## D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc

**Official attendance providers off in the 2027 release; 1 January 2027 is the legal start, 1 April 2027 only RSZ's service date**

**Status** — Decided by the project owner on 6 December 2026 (checklist item 54, D-A of the [5 December analysis](../open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner)), with the refinement of the [reading of 6 December 2026](../open-questions-analysis-2026-12-06.md#belgian-adapter-onboarding). Refines the dates in [D-b6a9d062-9586-458b-bd64-046363bdbd2a](d-b6a9d062-9586-458b-bd64-046363bdbd2a.md).

**Decision and reason** — The 2027 release ships with every official attendance provider disabled. Where CIaO or Checkinatwork applies, Flie shows the duty and a link to RSZ's own free service and records no official registration. The CIAW items of [Q-a3193671-d875-40d7-b64e-74d1e3040143](../open-questions-details.md#q-a3193671-d875-40d7-b64e-74d1e3040143) (the cancellation boundary, the X.509 profile, the exportable key) are dropped: there is no CIAW adapter ([ADR 0020](../adr/0020-ciaw-signing.md)). The simulation items wait for a company's own access.

The saved texts fix the legal start of the new presence registration for construction at **1 January 2027**: the Programme Act of 30 May 2026, arts. 129 and 131 ("uiterlijk op 1 januari 2027"), the royal decree of 16 September 2026, art. 8, and Justel's entry-into-force notes on the Welfare Act and the Social Penal Code. From that day registration in advance ends (art. 10 of the royal decree of 11 February 2014 is repealed) and RSZ's receipt timestamp is the time of registration. No saved text names 1 April 2027 or any tolerance: 1 April 2027 is at most an administrative date, that of RSZ's CIaO service for construction and of Catena.

**Conditions** — `CIAO_START_DATE` stays a value the company sets; the documentation states both dates with their sources and never presents 1 April 2027 as the legal start. Flie states no tolerance for January to March 2027; what RSZ expects then stays [question 5 for RSZ](../questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work). Not legal advice and not validated by a specialist.

**Alternatives considered** — Recommending `2027-04-01` as the date to configure, as D-A first read; building the providers before a company's simulation run.

**Affected tickets** — BE2, BE3, BC1 (the CIaO construction rule's start stays configured), BC33.

**Owning detail** — [Belgian attendance](../belgium.md), [regulatory dates](../regulatory-dates.md#ciao-1-january-or-1-april-2027)
