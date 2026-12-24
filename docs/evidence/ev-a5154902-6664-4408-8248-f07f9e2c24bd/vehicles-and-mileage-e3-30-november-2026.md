# Vehicles and mileage (E3), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: vehicles and mileage (E3), 30 November 2026** — [ADR 0021](../../adr/0021-vehicles-and-mileage.md), decision [D-127da0a2-919a-4f84-937e-93c003683040](../../decisions-details.md#d-127da0a2-919a-4f84-937e-93c003683040), migration `0027`. Local only, synthetic data, on top of `c932b49`. `npm run check` passed (exit 0):

- backend: 589 tests in 47 files;
- Angular: 168 tests in 35 files;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18 (34 tables);
- bootstrap checks: 10/10;
- demo browser tests: 6;
- Playwright: 112.

The initial bundle is 294.62 kB (79.57 kB with Brotli); the vehicle and trip screens load as their own chunks (about 10 kB each).

| Check | Actual result |
|---|---|
| Shared vehicle reassignment | Robin holds the van from ten days ago and records yesterday's trip, 1000 to 1050. Assigning Sam from today gets 409 `overlapping-vehicle-assignment`; after Robin's assignment is ended yesterday, Sam's is accepted. Today `GET /me/vehicles` gives Sam the van with last reading 1050 and Robin nothing; Robin's trip today gets 409 `vehicle-not-assigned`, Sam's 1050 to 1080 answers 201. A forgotten trip of Robin's yesterday at 1040 to 1060 gets 409 `overlapping-trip`, and one at 1100 to 1110 gets 409 `reading-out-of-order`. |
| Readings and checks | Domain tests: touching end points allowed, overlap on any day refused, a later day starting below an earlier day's end refused, any order on one day allowed, the trip itself ignored on correction. API: fractions, a reversed range, more than 2,000 in one trip, an unknown purpose and a malformed id get 422 with the field; a later day, more than seven days back and a site the worker is not on that day are refused. |
| Replays and races | The same trip again answers 200 with `replayed: true`; the same id with another end reading gets 409 `mutation-reused`; one row is stored. Calling the store directly with an overlapping trip, as if the application's check had read first, returns `overlapping-trip` from the conditional insert. |
| Role scope | Over 30 days the administrator sees all three trips (`complete: true`), Robin his two, and Sam his own plus Robin's trip linked to Harbour Lane, which he supervises, but not Robin's trip without a site. By id, Robin gets 404 for Sam's trip and an unknown id; Sam gets 404 for Robin's unlinked trip. A period longer than 366 days gets 422. |
| Correction | An administrator's correction answers 201 with readings 1000 to 1050, the recorded 1000 to 1500 kept, version 2 and one correction row with its reason; a replay answers 200, a reused id 409, a stale version 409 `version-mismatch`. Workers and supervisors get 403; a blank reason 422; readings overlapping the next trip 409; unchanged readings 409 `nothing-to-correct`. The audit event holds identifiers only, not the reason. |
| Privacy and retention | The data export has `vehicleAssignments`, `trips` (recorded and corrected readings) and `tripCorrections`, and nothing of Kim's later assignment. Erasing Kim while he holds a van is refused with `active-vehicle-assignment`. With `mileageYears` 2, the nightly run deleted a trip 800 days old with its correction and kept one 300 days old. Archiving a van with a running assignment gets 409 `vehicle-assigned`. |
| Screens | Angular tests: the Today card is hidden without a vehicle, starts from the last reading, shows the distance, warns when the end is below the start, explains a refusal and says nothing was kept offline; **Trips** shows totals per unit, makes the CSV on the device and lets an administrator correct with a reason; **Vehicles** adds a vehicle with its unit and explains an overlapping assignment. The CSV helper escapes formulas and never adds kilometres to miles. Browser test, mobile and desktop: an administrator adds and assigns a van, Robin records 1000 to 1042 on Today, downloads the CSV from **Trips** with only his own trip in it, and the administrator corrects it; Axe passes on each screen. The accessibility gate now covers **Vehicles** and **Trips** for every role that can open them, in three languages and at 320 CSS pixels. |

- **Not proven:** recording a trip offline (not built), a handover within one day (not supported), and the screens on physical phones.

**Not yet evidenced** — A browser test of refused storage. A backup and restore rehearsal in an authorised staging account. Retention for time records and erasure. Screen-reader testing by a person. Physical iOS and Android devices, including scanning a printed site code, location accuracy outdoors, photo orientation and memory with large camera photos. Planning cost at scale (snapshot size with many future shifts). The cron trigger in a deployed staging environment. Files, dashboards and exports, including archived records in approved exports. A real identity provider in staging. Rate limiting. Log redaction review. Backup restore.
