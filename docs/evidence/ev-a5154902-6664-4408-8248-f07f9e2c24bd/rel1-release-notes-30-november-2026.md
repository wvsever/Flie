# REL1 release notes, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: REL1 release notes, 30 November 2026** — Drafted [0.1.0 release notes](../../release-notes.md) and an [operator checklist](../../company-deployment.md#operator-checklist-from-a-fresh-account-to-a-pilot-crew).

- **Claims checked:** each status in the release notes was checked against the feature details, and each feature against its evidence results. Four Status lines were out of date and were corrected:
  - colleague records are tested;
  - the offline grace was accepted;
  - photos are work-order evidence;
  - accessibility covers every screen.

  Two Status lines were reworded to start with a status word.
- **New check:** `npm run check:release-notes` passes with 37 features, 16 listed and 26 `npm run` commands that all exist. Changing one status in the notes to a wrong value made it fail with a message naming the feature.
- **Fixed in `check-docs`:** it took a table row linking a feature named "AI-assisted …" for a register entry. Register IDs never contain spaces, so it now ignores link text with spaces; the register count stayed at 101.
- **Not proven:** the checklist has not been followed in a real account, and the first administrator still needs SQL.

**CI for the release notes** — Run 41 at `c91641a` (https://github.com/wvsever/Flie/actions/runs/46356947620): **success**.
