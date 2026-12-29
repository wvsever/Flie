# ADR 0143 — Trainings: who was there, Constructiv's refund and a draft of the yearly plan

Status: the owner accepted the ticket on 24 December 2026 ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions/d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)); everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC74](../belgian-construction/bc74.md): Constructiv refunds part of a training to PC 124 companies that have an approved training plan (agreement of 26 June 2023, arts. 20, 21, 36 and 38). Its extension, registered as 198497, ends on 31 December 2026 and no later one was found. A company with 20 workers or more also makes a training plan each year.

## Decision

- **A company choice, off by default** (`trainingRecords`). Administrators only.
- **One record per training** (`trainings`, `training_attendance`, migration 0196): title, provider, Constructiv's kind, formal or informal, the days, an expected number of people, the days the plan was sent and approved, where the proof is kept, the days the refund was asked and answered, and per worker and day the minutes present. No result, certificate, wage or copy.
- **What could stand in the way of a refund**, worked out in the browser as advice: no plan sent or approved, past the agreement's last day, a winter training outside 1 December to 31 March, no proof named, under 4 hours, or over Constructiv's caps per worker: 140 hours for weekday and in-company training and 40 in the evening, both from 1 September, and 160 a winter.
- **The claim list on paper** gives the hours and the amount at the published hourly rate, with the day that rate was read, 24 December 2026, and "extension not confirmed". Evening and Saturday courses are refunded only when the worker qualifies for the premium (art. 43), which Flie does not check and the page says.
- **The year per worker:** formal and informal hours, and days of eight hours. Eight hours is Flie's choice; the texts read give none.
- **The draft of the yearly plan** lists the year's trainings with expected numbers, never names. The attention to groups at risk and the advice asked are left blank to fill in.
- **Kept** as long as ended records, on the company's own period. Erasure deletes a worker's attendance; the training stays. Attendance is in the worker's data export.

## Consequences

Flie sends nothing to Constructiv and never says that a refund is due. The premium paid to the worker was added on 29 December 2026 (amendment below).

**Unknown:** until when a refund can be asked, and which proof Constructiv accepts. Neither was found on its site.

**For a specialist:** the training days owed to part-time workers and to those who start or leave during the year.

## Amendment: the premium for the worker (29 December 2026)

Accepted by the agent for [BC74](../belgian-construction/bc74.md). No migration and no new data. Under a finished winter, Saturday or evening course, the page shows what Constructiv could pay each worker who was there.

- **Winter and Saturday:** €55 per day of at least 8 hours, for a course taken at the employer's request (agreement of 26 June 2023 on training, art. 42; premium agreement of the same day, registered as 181720, art. 6).
- **Evening:** €10 per hour, on evenings of at least 4 hours, "tot maximum 300 EUR per schooljaar" (premium agreement, art. 7). The agreement does not define a school year; Flie counts from 1 September, as art. 43 does for the refund. Earlier evening courses use the maximum up first.
- **Both agreements** were extended to 31 December 2026 (agreement of 5 February 2026). A course with a later day gets a line saying so.
- **What Flie does not know, it says:** whether the worker followed it all and passed, whether the centre is recognised, and how the premium is asked. Constructiv's management committee decides on that (art. 8) and can reduce the amount for some courses (art. 9).
- The company pays none of it, so nothing goes to payroll.

An AI reading; no lawyer checked it. Not built: the premium of €200 for basic training of the unemployed (arts. 2 to 4), which concerns the time before the job.
