# ADR 0091 — Weather stops: recorded on site, hours lost for payroll

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), for ticket [BC6](../belgian-construction-plan.md#ticket-bc6). The owner accepted what is recorded about a worker and shown to the office on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776), item 140), and the payroll kind on 5 December 2026 ([D-d61894fa-dda4-4bf3-9634-c68298e78de4](../decisions-details.md#d-d61894fa-dda4-4bf3-9634-c68298e78de4)). Migration 0140. Synthetic data only; no legal validation.

## Context

When rain or frost stops a crew that has already started, payroll needs facts that are lost by the end of the month: who was there, when the work stopped, when it resumed, and whether the crew was told to stay. For manual workers of a company whose normal activity is on the list of the royal decree of 16 December 1981, the worker keeps the wage of the day (art. 1bis), and the employer may pay half for the hours lost when the sector's fund pays the rest (art. 2) ([legal sources](../legal-sources.md#bad-weather-wages-in-construction-royal-decree-of-16-december-1981)).

## Decision

- **One tap on site.** The **Weather stop** page, opened from the site page, fills in the crew from the published plan and recorded starts, the time as now and the person as the one who decided. The supervisor picks the weather and can change the rest. **Resume work** and one tick, that the crew was told to stay available (art. 3), are optional. A stop recorded by mistake is withdrawn: it stays readable and counts nowhere.
- **Offline.** Every change waits in the phone's outbox under its own id and is stored once. A phone that never read the day has no crew list; the server then takes who is planned at the site or has time there.
- **The planned times are kept.** The server copies each worker's planned times at the site on receipt, so a later change of the plan does not change the hours lost.
- **The browser counts the hours.** Hours lost are the planned hours between the stop and the resumption, or the end of the planned day, less any recorded time and approved leave in between. Planned breaks are not known and not taken off; the page says so. Someone without a recorded start at the site before the stop gets no hours, only "no start recorded before the stop, check". Someone recorded as other staff gets none either, as the decree covers manual workers.
- **For the office only.** The month sheet under **Payroll** adds the hours up per worker and kind of weather. Someone who was told to stay and left before the work resumed is marked "Art. 4: the half wage may not be owed; check with payroll" to administrators, not to the supervisor.
- **Payroll.** The file gains an optional kind, *bad-weather stop after work started* (royal decree of 10 June 2001, art. 23, 3°), for approved weeks. Flie ships no code, and a missing code never holds the file back.
- **One company choice.** Is the company's normal activity on the 1981 list: yes, no or not known (the default). Not known only changes wording. **No** leaves the hours out of the payroll file. Flie does not decide it from the joint committee.
- **Who.** Administrators for every site, a supervisor for a site they supervise on that day, for today and the six days before. Workers get 403 and see nothing new. A supervisor sees time at that site only; the office also gets time at another site, without its name, since it is not lost.
- **Nothing is decided or blocked.** No amount, no entitlement, no message to the RVA or the fund, and no refusal of any other work.

## Personal data

New is that a named worker was in a crew that was stopped, with that day's planned times; no reason about the person and no free text. It follows the plan: deleted with its audit events under the plan retention period, listed in the person's export, and removed from the crew on erasure. Audit events hold the action, the version and the number of workers, never a name.

## Not in this slice

- A worker told not to come, or who arrived and could not start: recorded since the [amendment of 24 December 2026](#amendment-24-december-2026-whole-days-not-worked-as-a-company-choice), as a company choice. The two other payroll kinds of the same decision, which concern temporary unemployment, stay unbuilt.
- The list for the RVA's monthly notice, and public holidays and rest days inside a period of unemployment, which need those days.
- Someone told to stay who left on a day the work never resumed is not marked, as everyone then leaves at some point.

## Consequences

The hours lost follow the recorded time: a correction to a time record changes them until the week is approved. A company that plans without breaks taken off sees slightly more hours than it pays; its payroll office corrects that.

## Amendment, 24 December 2026: whole days not worked, as a company choice

Decided by the project owner on 24 December 2026 as a setting of the company's administrator ([D-0c6b1f52-8d3e-4a97-b1c4-6e2f7a905d18](../decisions-details.md#d-0c6b1f52-8d3e-4a97-b1c4-6e2f7a905d18)); the design below is accepted by the agent. Migration 0151. Synthetic data only; no legal validation.

- **The setting.** **Weather: told not to come or could not start** under Company choices ([ADR 0045](0045-company-choices.md)), off by default. While it is off, the server refuses a new record or a change (409 `choice-off`) and returns none; what is stored stays, and is still covered by the person's export, erasure and the plan retention.
- **What is recorded.** On the same **Weather stop** page, also offline, the supervisor or administrator picks what happened: the work had started and was stopped, the crew was told not to come, or the crew arrived and could not start. The last two are a whole day: no time, no resumption, no "stay available". The crew and its planned times are kept as for a stop. A record made by mistake is withdrawn. Never a reason about the person.
- **One table.** They are rows of `weather_stops` with a `kind`, so access, retention, export, erasure and audit are the same. `stopped_at` holds the start of that local day.
- **No hours and no payroll line.** The month list shows the day, the site, the weather, the case and the planned times, without hours lost. The payroll week leaves them out: its weather kind is for a day that had started. Whether the day is paid or is temporary unemployment is for payroll; Flie decides neither and sends nothing to the RVA.
- **Contradictions are shown, not refused.** When time was recorded that day, the site page and the month list say "time was recorded that day, check". A supervisor sees this only for time at that site.
- **Not built.** Recording a day ahead (the choice covers today and the six days before), the list for the RVA's monthly notice, and a warning when time is approved on such a day.

## Amendment, 24 December 2026: the facts for the RVA's monthly notice

Status: accepted by the agent on 24 December 2026 on the same terms, for the last two items of [BC6](../belgian-construction-plan.md#ticket-bc6). No migration. Synthetic data only; no legal validation.

- **Where.** The month list under **Payroll** gains a card, for administrators, when whole days not worked are recorded in the month; so only where the company's administrator switched that choice on.
- **What.** Per worker: the first whole day not worked in the month, the working day after it, the site's full address and the weather. With the employer's name these are what Flie holds of the royal decree of 14 November 2011, art. 1bis. The card names what is missing: the employer's address and enterprise number, the worker's national number, the work under way and why it was impossible. Flie does not show the national number there.
- **The last day** is the next working day. The decree does not define it; Flie uses leaflet E21's count for economic reasons, as in [ADR 0064](0064-economic-unemployment-pc124.md), and the text says that the first day itself is in time either way.
- **Catch-up rest first.** Full rest days owed for earlier Sunday or public-holiday work and not given before the day are named (Employment Contracts Act, art. 51bis), from the ledger of [ADR 0044](0044-working-time-advice.md). That ledger reads six weeks of recorded time, so the card says when it cannot cover everything. Rest owed under other rules is not known.
- **Left out:** other staff, and days with recorded time. Each line names the worker's employer that day, since that employer makes the notice, which for hired or posted workers is another company.
- **Nothing is decided.** Flie does not know whether a worker is put on temporary unemployment, stores nothing new, sends nothing and refuses nothing.

The warning when time is approved on such a day [followed on 25 December](#amendment-25-december-2026-a-note-beside-time-to-approve). The RVA's receipt number followed in the [last amendment](#amendment-24-december-2026-the-number-on-the-rvas-receipt).

## Amendment, 24 December 2026: bad-weather days since 1 October against the 24 days

Status: accepted by the agent on 24 December 2026 on the same terms, for the count proposed in the fifth reading of [BC6](../belgian-construction-plan.md#ticket-bc6). No migration. Synthetic data only; no legal validation.

- **Source.** The PC 124 allowances agreement of 5 February 2026 (199120/CO/124, 1 October 2025 to 30 September 2027), art. 12, §§ 1 and 2: once construction allowances are granted for more than 24 bad-weather days in the service year, Constructiv reclaims from the employer those for the days above 24, up to day 60. The €15 and €30 a day of § 3 are for economic days only. The royal decree of 22 October 2026 (Gazette 12 November 2026) makes it generally binding. Art. 15 adds the legal allowance of €2 a day: for the first 24 days, and for all days up to day 60 for a worker without a valid legitimation card.
- **Where.** A card in the month list under **Payroll**, for administrators, when whole days not worked are recorded in that month. The count is made only when asked, because it reads up to twelve months.
- **What counts:** each recorded whole day not worked, once per worker, from 1 October to the end of the month shown. Left out: days with recorded time, days that started and were stopped (guaranteed wage, never an unemployment day), other staff, and workers recorded outside PC 124.
- **Unknown, and said on the card:** which days were temporary unemployment or were accepted, and how Constructiv rounds when days of a five-day week are converted to the six-day week the 24 days are counted in: more than 20 recorded days is above 24. Outside the agreement's two service years the days are counted and not compared.
- **Nothing is decided** or stored, no amount is worked out, and nothing is refused.

## Amendment, 24 December 2026: the number on the RVA's receipt

Status: accepted by the agent on 24 December 2026 on the same terms, for the last remaining item of [BC6](../belgian-construction-plan.md#ticket-bc6). The table is that of migration 0206. Synthetic data only; no legal validation.

- **Source.** Royal decree of 14 November 2011, art. 2: after the electronic notice the employer gets a receipt with a unique number.
- **What.** On the card for the monthly notice, an administrator types that number per worker and calendar month, changes it, or clears it. A worker without one reads "none typed". Flie never says that a notice was made or was in time, and cannot check the number; its form is in no saved text, so only its length (40) is limited.
- **Switch.** It belongs to the existing choice for whole days not worked, off by default. While that is off, no number is listed or taken; one that is stored can still be removed through the API, on erasure and by the nightly run.
- **Encrypted.** That somebody was reported for temporary unemployment is a fact about a person, so the month and the number are sealed as in [ADR 0153](0153-encrypted-personal-records.md), in `sealed_worker_records`. Readable without the key: whose record it is, that it is such a number, and its year. Without a key the card says that numbers cannot be shown or kept.
- **One per worker and month.** The table cannot compare sealed months, so the server reads the list first and answers `already-there`. Two requests at the same instant could both pass; the card then shows one of them.
- **Deleted** by the administrator, on erasure of the worker with the audit events, and by the nightly run with ended records, counted from the end of the year of the notice. The person's data export opens it.

## Amendment, 24 December 2026: a reminder about the control card

Accepted by the agent within [BC6](../belgian-construction/bc6.md); no migration. Evidence: [EV-64fcc592-eda5-4c85-a63d-18672c0e1c0a](../evidence/ev-64fcc592-eda5-4c85-a63d-18672c0e1c0a.md).

- **A company choice, off by default** (`weatherReturn`, a row of `company_choice_values`), which needs the choice for whole days not worked too.
- **On Today**, a worker whose last whole day not worked because of the weather lies at most 31 days back sees a reminder about the control card. It goes away once time was recorded on a later day, or when the worker closes it on that phone.
- **`GET /me/weather-return`** gives the signed-in worker their own last day and nothing else. Nothing new is stored on the server.
- **Sources:** royal decree of 25 November 1991, arts. 71 and 71ter, and the RVA's leaflet T71, which is guidance and not law. This is an AI reading; no lawyer checked it.

## Amendment, 25 December 2026: a note beside time to approve

Accepted by the agent within [BC6](../belgian-construction/bc6.md); no migration. Evidence: [EV-8553ac07-696e-4971-86a3-c8b8321d846d](../evidence/ev-8553ac07-696e-4971-86a3-c8b8321d846d.md).

- **On Timesheets**, a person's week names each day that is recorded as a whole day not worked because of the weather while time is recorded that day too, and asks to check it before approving. It is there before a week is opened, so also before all ready weeks are approved at once.
- **Advice only.** The week can still be approved. Flie does not say which of the two records is wrong. Without an answer from the server the note is missing and the page works as before.
- **`GET /weather-stops`** now also answers a supervisor, with the same rule as the site page: the sites they supervised on each day, with the time at that site only. So a supervisor gets no note for time at another site; the office does.
- **Only while** the company records whole days not worked (`weatherAbsences`).
