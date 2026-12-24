# Keyboard-only main flows (U1, REL1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: keyboard-only main flows (U1, REL1), 30 November 2026** — `tests/e2e/keyboard.spec.ts`: 5 flows on mobile and desktop Chromium, 10 runs, all passing. They use only Tab, Enter, the arrow keys, Escape and typed text. Every element focused on the way had to show a focus ring, and after each action focus had to land on a named element, never the page body.

- **Flows:**
  - a worker chooses a site, starts with the site pending, links it later and stops;
  - an administrator creates and assigns a work order, the worker starts and completes it with a note, and the supervisor accepts it;
  - an administrator plans and publishes a shift;
  - a reviewer adds a forgotten stop with a reason and approves the week;
  - an administrator adds a worker, deactivates them, reaches the erase refusal and closes it with Escape.
- **Found and fixed in the app:**
  - **Time actions:** after Start work, Stop work, and closing or confirming the site chooser, focus fell to the page body, because the pressed button was replaced. Focus now moves to the state line ("Working since …"), which a screen reader reads.
  - **Work orders:** after create, assign, start, complete and accept, focus also fell to the page body. It now moves to the order's title. Mark complete moves focus into the note field, and Cancel returns to the order.
  - **Disabled while saving:** adding a worker, adding a shift, publishing, adding a correction, approving and a refused erase lost focus, because a focused button that becomes disabled loses focus in Chromium. A shared helper now puts focus back on that control after the view updates, or on a sensible fallback when it is gone: the name field, the plan confirmation, the correction's first field or the person's name. It acts only if focus was actually lost.
  - **Date fields:** they showed no focus ring while their day, month or year part had focus. They now get the same ring through `:focus-within`.
  - **Erase panel:** it now closes with Escape and returns focus to its Erase button.
- **Bundle size:** the first version used Angular's `afterNextRender` and pushed the initial bundle from 297.95 kB to 300.47 kB, over its 300 kB warning budget. Waiting two animation frames does the same here, and the bundle is 298.10 kB.
- **Full check:** `npm run check` passed with 415 backend tests, 90 Angular tests and 94 Playwright tests. Two test-side problems were fixed on the way:
  - Tab enters a radio group at the checked option, so the helper starts there;
  - the chooser's options load after it opens, so the helper waits for them.
- **CI run 44 and long names:**
  - CI run 44 at `0a960ce` (https://github.com/wvsever/Flie/actions/runs/46366801899) **failed** the 320-pixel reflow check on the Hours page: 22 px too wide with WCAG text spacing.
  - Forcing DejaVu Sans locally, after the whole mobile suite had run, reproduced it. The keyboard test's worker "Keyboard leaver 1796017470173 (demo)" had a long unbreakable number, and its name heading widened the timesheet card.
  - Names in timesheet headings now wrap anywhere, as row titles already did. The reflow check now always uses DejaVu Sans, so local runs match the runners, and its failure message names the elements that stick out.
  - The first full check afterwards showed one flaky step: the site chooser re-renders its options when the site list arrives, and arrowing through them before that missed the target. The test now waits for the list, which passed three runs in a row. The flaky run also left a worker working, which made four later time and timesheet tests fail; they passed once it was fixed.
  - `npm run check` then passed with 439 backend tests, 94 Angular tests and 94 Playwright tests.
  - A local full check afterwards failed five worker-time tests: Robin was clocked in by an unknown start a minute after a test had stopped work. The keyboard tests had left signed-in pages from their extra browser contexts open for the rest of the run, which is the likely source; the cause is not proven. Each keyboard test now closes the contexts it opens. Two full runs then passed, the second as `npm run check` with 439 backend, 94 Angular and 94 Playwright tests. If an unexplained start reappears, look for another page that stays signed in as Robin.
- **Not proven:** screen-reader output itself (VoiceOver, TalkBack, NVDA), keyboard use of every other screen and dialog, and physical keyboards on phones.

**CI for the long-names fix** — Run 45 at `83ee7ca` (https://github.com/wvsever/Flie/actions/runs/46372161476): **success**.
