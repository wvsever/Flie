# Reminder of extra days a customer did not answer about (BC97)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-0cd83ce1-cddc-4629-a604-fdfe8f414adc

**Reminder of extra days a customer did not answer about (BC97)**

**Owner** — Engineering

**Results, 1 January 2027** — Local only, with synthetic data: 2,465 server tests, 825 unit tests, the nightly run’s limit, 3,035 page tests, type check, lint, build, bundle size (299.95 of 300 kB) and repository checks passed. The browser tests of the Overview passed; the one of `project-term.spec.ts` failed once on the desktop size, because it typed before the form had opened the request. It now waits for the form and passed three times in a row on both sizes. Hosted CI runs on the pull request.

- Server test: nothing after 13 days, one line on the Overview and one in the weekly count after 14 days, and nothing once the answer is noted.
- Page test: the line names the project and the day, and links to the page of the term.
- Not checked: the Dutch and French texts by a native speaker.
