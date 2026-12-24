# Absence, leave and training: second check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

Commit `d5b33a6e` on `fix-a`. AI reading, no legal approval. Every row changed the texts in `messages.pages.{nl,fr,en}.ts` unless it says otherwise.

| Finding | Verdict | Reason and article read | Changed |
| --- | --- | --- | --- |
| F1 MEDIUM | CONFIRMED | CAO 181689 art. 17 § 2: 3 days in 2026, 3.5, 4, 4.5, 5 from 2030. The Act of 3 Oct 2022 itself is not saved | `trainings.days` |
| F2 MEDIUM | CORRECTED | CAO 199120 art. 12 § 1 (six-day week, per employer), art. 14 (conversion). The CAO gives no rounding, so none is applied and the text says so | `economic-unemployment-plan-rules.ts`; the weather count had the same fault, so `weather-year-rules.ts` too; specs, e2e quote, ADR 0064, ADR 0091, bc42, demo guide, feature page |
| F3 MEDIUM | CONFIRMED | CAO 199120 arts. 14, 15 §§ 1–3 (€2 for the first 24 days; other rule without a valid card) | Text, ADR 0091 |
| F4 MEDIUM | CONFIRMED | Employment Contracts Act art. 31 § 2/1 and art. 31/2 | `sickPay.oneDayNote`, `sickList.oneDayMore` |
| F5 MEDIUM | CONFIRMED | CAO 181689 art. 43 § 1 with CAO 181720 arts. 5, 7: €10 an hour on conditions | `training-rules.ts` and spec, text, ADR 0143 |
| F6 MEDIUM | CONFIRMED | CAO 181689 arts. 21, 41 § 3, 43 § 1, 44: 140 hours weekday and in-company, 160 a winter, 40 in the evening, none for Saturday | `training-rules.ts` and spec, two new remarks, ADR 0143 |
| F7 MEDIUM | CONFIRMED | Employment Contracts Act art. 52 § 2 (eight weeks, two exceptions) | `sickPay.oneDayNote`, `sickList.firstHint` |
| F8 MEDIUM | CONFIRMED | Labour Act art. 32 § 1 | `apprentice-rules.ts` and spec: notes for public holidays and Saturdays; ADR 0144 |
| F9 LOW | CONFIRMED | Flemish decree 10 June 2016 art. 15 (official extract); French-language guide of 2017 (38 hours on average, training included) | Text: school hours count too, Flie does not add them |
| F10 LOW | CONFIRMED | Official French-language guide of 3 May 2017. Not verified: whether it still applies, and which rules hold for Dutch-language training in Brussels | Text with "may have changed"; ADR 0144, bc75 |
| F11 LOW | CONFIRMED | CAO 181689 arts. 28, 34 § 1 | `trainings.remark.too-short` |
| F12 LOW | CONFIRMED | CAO 181689 art. 38 §§ 2, 3; CAO 181722 arts. 4–7, 9 | `trainings.source` |
| F13 LOW | CONFIRMED | Employment Contracts Act art. 51 §§ 1, 2bis, 3quater | Three texts of the economic page |
| F14 LOW | CONFIRMED | CAO 172954 art. 4; CAO 200903 art. 8 | `leaving.c4` |
| F15 LOW | CONFIRMED | Programme Act 22 Dec 1989 arts. 157, 159, 164, as amended from 1 Jan 2024 | `partTime.formIntro`; it does not say that Flie is such a system |
| F16 LOW | CONFIRMED | CAO 179607, chapter III (patronale vereveningsdienst, office patronal de compensation) | Texts, `privacy-papers-data.ts` |
| F17 LOW | CONFIRMED | Royal decree 22 Oct 2026, Gazette 12 Nov 2026 | ADR 0064, ADR 0091, bc6 |

Checks: 10 spec files, 56 tests passed; typecheck frontend and backend, eslint, prettier and check:docs passed. The e2e quote was changed but e2e was not run. There is no spec for the trainings, sick-list, apprentices or weather-year pages themselves.
