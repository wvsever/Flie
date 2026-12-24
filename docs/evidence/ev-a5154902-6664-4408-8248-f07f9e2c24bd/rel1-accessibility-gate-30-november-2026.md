# REL1 accessibility gate, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: REL1 accessibility gate, 30 November 2026** — Commit `6346c2d4268f921ad43088d24892de8a6fe74502`. `npm run check`: pass, with 375 backend tests, 90 Angular tests, the cost workload, 14 of 14 smoke checks, 17 of 17 rehearsal checks and 80 Playwright tests (10 of them for this gate).

- **Coverage:** 8 administrator, 4 supervisor and 1 worker screens, each in English, Dutch and French on mobile and desktop Chromium. Every one passed Axe (WCAG 2.0 A and AA, 2.1 AA and 2.2 AA rules), set the page language and did not scroll sideways.
- **Reflow:** the administrator screens also passed at 320 CSS pixels in French. That check found the Hours page 2 pixels too wide once a timesheet row exists; fixed with tighter cells below 360 pixels and a table box that scrolls on its own.
- **CI run 34 and text spacing:**
  - CI run 34 at `386e323129cc5aab832b0e258b4fe551998dc8d8` (https://github.com/wvsever/Flie/actions/runs/46339242091) **failed** the 320-pixel check on desktop: the Hours page was 25 pixels too wide.
  - The runner's fonts are wider than the local ones. Widening the letters locally found two causes: the six-tab bar's longest label, and timesheet cards growing to their table's width.
  - Fixed: tab items now shrink and clip a long label with an ellipsis, keeping the full accessible name, and cards shrink so their table scrolls inside its own box.
  - The test now also applies WCAG 1.4.12 text spacing (letter spacing 0.12 em, word spacing 0.16 em, line height 1.5) to every administrator screen at 320 pixels, so it no longer depends on the runner's fonts.
  - CI run 35 at `7cc9815731f2e1956c1ee4788ad7bfc8bf9d66e5` (https://github.com/wvsever/Flie/actions/runs/46341641561) then **failed** on Axe's `scrollable-region-focusable` rule: with the runner's fonts the tables really scroll inside their boxes, and a scrollable box must be keyboard-reachable.
  - Each box is now focusable, with a region role and the same "hours of …" name as its table caption.
  - Axe now also runs after the text spacing is applied. Locally that check failed without the fix and passed with it.
- **Keyboard:** a supervisor started and stopped work using only Tab and Enter, and every element that took focus showed an outline or ring.
- **Not proven by automation:**
  - screen-reader use (VoiceOver, TalkBack, NVDA);
  - native-speaker review of Dutch and French;
  - colour contrast in sunlight on site;
  - physical-device zoom and text-size settings;
  - keyboard use of the site chooser, approvals, work orders and planning, which are covered only by Axe and pointer tests.

**CI for the accessibility gate** — Run 36 at `2fb15cb` (https://github.com/wvsever/Flie/actions/runs/46343749328): **success**, after the focusable table boxes.
