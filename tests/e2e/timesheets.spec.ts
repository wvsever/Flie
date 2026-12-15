import type { Page, Response } from '@playwright/test';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

test.describe.configure({ mode: 'serial' });

/** Friday to Sunday in the company's zone: Robin has no plan, so the button shows from Friday. */
async function isHandInDay(page: Page): Promise<boolean> {
  const weekday = await page.evaluate(() =>
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', weekday: 'short' }).format(
      new Date(),
    ),
  );
  return ['Fri', 'Sat', 'Sun'].includes(weekday);
}

test('a worker hands in the week, an administrator approves and exports it, then reopens it', async ({
  page,
  browser,
}) => {
  const worker = await browser.newPage();
  await signInAs(worker, /Robin Worker/);
  const card = worker.getByRole('region', { name: 'Working time' });
  // Choose the site: earlier tests may have planned a second one, which would leave it pending.
  await card.getByRole('button', { name: 'Change site' }).click();
  await card.getByLabel('Harbour Lane 12 (demo)').check();
  await card.getByRole('button', { name: 'Use this site' }).click();
  // Today is optimistic: the local outbox can show a stopped session before D1 accepts it.
  // Arm the response waits before each click and require successful server persistence.
  const timeEvent = (response: Response): boolean =>
    new URL(response.url()).pathname === '/api/v1/me/time-events' &&
    response.request().method() === 'POST';
  const [started] = await Promise.all([
    worker.waitForResponse(timeEvent),
    card.getByRole('button', { name: 'Start work' }).click(),
  ]);
  expect(started.ok(), `HTTP ${started.status()}`).toBe(true);
  await expect(card.getByRole('status').first()).toContainText('Working since');
  const [stopped] = await Promise.all([
    worker.waitForResponse(timeEvent),
    card.getByRole('button', { name: 'Stop work' }).click(),
  ]);
  expect(stopped.ok(), `HTTP ${stopped.status()}`).toBe(true);
  await expect(card.getByRole('status').first()).toContainText('You are not working.');
  // Today offers "Hand in this week" only from the last planned day, Friday without a plan
  // (decision of 6 December 2026). Earlier in the week the test hands in through the request the
  // button sends, so it passes on any day.
  const handIn = card.getByRole('button', { name: 'Hand in this week' });
  if (await isHandInDay(worker)) {
    await handIn.click();
    await expect(card).toContainText('Week handed in for review.');
  } else {
    await expect(handIn).toHaveCount(0);
    const { status, body } = await worker.evaluate(async () => {
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
        new Date(),
      );
      const day = new Date(`${today}T12:00:00Z`);
      day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
      const response = await fetch('/api/v1/me/timesheets/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ week: day.toISOString().slice(0, 10) }),
      });
      return { status: response.status, body: await response.text() };
    });
    expect(status, body).toBeLessThan(300);
  }
  await worker.close();

  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Hours' }).click();
  // Wait for the Hours page: Today's overview also lists Robin while it is still on screen.
  await expect(page).toHaveURL(/\/timesheets$/);
  const robin = page.getByRole('listitem').filter({ hasText: 'Robin Worker (demo)' });
  await expect(robin).toContainText('Handed in');
  await expectNoAxeViolations(page);

  await robin.getByRole('button', { name: 'Approve week' }).click();
  await expect(robin).toContainText('Approved');
  const href = await page.getByRole('link', { name: 'Download CSV' }).getAttribute('href');
  const csv = await page.evaluate(async (url) => (await fetch(url ?? '')).text(), href);
  expect(csv).toContain('"Robin Worker (demo)"');

  page.once('dialog', (dialog) => void dialog.accept('Checked with the crew'));
  await robin.getByRole('button', { name: 'Reopen' }).click();
  await expect(robin).toContainText('Not handed in');
  const after = await page.evaluate(async (url) => (await fetch(url ?? '')).text(), href);
  expect(after).not.toContain('Robin Worker (demo)');

  // The earlier approval is kept, with who reopened it and why, and can still be downloaded.
  await robin.getByRole('button', { name: 'Correct' }).click();
  const history = robin.getByRole('region', { name: 'Approval history' });
  await expect(history).toContainText('Approved by Alex Admin (demo)');
  await expect(history).toContainText('Checked with the crew');
  const earlier = await history
    .getByRole('link', { name: /Download approval \d+ as CSV/ })
    .last()
    .getAttribute('href');
  const kept = await page.evaluate(async (url) => (await fetch(url ?? '')).text(), earlier);
  expect(kept).toContain('"Robin Worker (demo)"');
  // Working-time advice sits beside the corrections and blocks nothing (BC22, ADR 0044).
  await expect(robin.getByRole('region', { name: 'Working-time notes' })).toContainText(
    'Labour Act of 16 March 1971',
  );
  await expect(robin.getByRole('button', { name: 'Approve week' })).toBeVisible();
  await expectNoAxeViolations(page);
});

test('a supervisor reviews the hours of their crew', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Hours' }).click();
  await expect(page.getByRole('heading', { name: 'Hours to review' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download CSV' })).toHaveCount(0);
  await expect(page.getByRole('listitem').filter({ hasText: 'Kim Roofer' })).toBeVisible();
  await expectNoAxeViolations(page);
});

test('an administrator adds a forgotten stop with a reason, and the week becomes approvable', async ({
  page,
  browser,
}) => {
  const worker = await browser.newPage();
  await signInAs(worker, /Robin Worker/);
  const card = worker.getByRole('region', { name: 'Working time' });
  await card.getByRole('button', { name: 'Change site' }).click();
  await card.getByLabel('Harbour Lane 12 (demo)').check();
  await card.getByRole('button', { name: 'Use this site' }).click();
  await card.getByRole('button', { name: 'Start work' }).click();
  await expect(card.getByRole('status').first()).toContainText('Working since');

  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Hours' }).click();
  const robin = page.getByRole('listitem').filter({ hasText: 'Robin Worker (demo)' }).first();
  await expect(robin).toContainText('Work is still running');
  await robin.getByRole('button', { name: 'Correct' }).click();
  const entries = robin.locator('.corrections ul.rows:not(.voided) > li');
  // Wait for the real list (Robin's running start is in it), not the loading placeholder.
  await expect(entries.filter({ hasText: 'Start' }).first()).toBeVisible();
  const before = await entries.count();
  await robin.getByLabel('Entry', { exact: true }).selectOption('stop');
  // The current local time to the second: strictly after the start (hence the pause), and not in the future.
  await page.waitForTimeout(1_100);
  const now = await page.evaluate(() => {
    const date = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    // Chromium keeps a datetime-local value with zero seconds as HH:MM, and Playwright then calls
    // HH:MM:00 malformed; write it the browser's way (CI run 46409083603 failed on such a second).
    const seconds = date.getSeconds() === 0 ? '' : `:${pad(date.getSeconds())}`;
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}${seconds}`;
  });
  await robin.getByLabel('Date and time').fill(now);
  await robin.getByLabel('Reason').fill('Forgot to tap stop');
  await robin.getByRole('button', { name: 'Add entry' }).click();
  // Wait for this correction itself, not one left by an earlier run in the same week.
  await expect(entries).toHaveCount(before + 1);
  await expect(robin.getByRole('alert')).toHaveCount(0);
  await expect(robin.getByText('added by a reviewer').last()).toBeVisible();
  await expect(robin.getByRole('button', { name: 'Approve week' })).toBeVisible();
  await expectNoAxeViolations(page);

  await worker.reload();
  await expect(
    worker.getByRole('region', { name: 'Working time' }).getByRole('status').first(),
  ).toContainText('You are not working.');
  await worker.close();
});

test('a reviewer changes the time of a recorded stop in one correction', async ({
  page,
  browser,
}) => {
  const worker = await browser.newPage();
  await signInAs(worker, /Robin Worker/);
  const card = worker.getByRole('region', { name: 'Working time' });
  await card.getByRole('button', { name: 'Change site' }).click();
  await card.getByLabel('Harbour Lane 12 (demo)').check();
  await card.getByRole('button', { name: 'Use this site' }).click();
  await card.getByRole('button', { name: 'Start work' }).click();
  await expect(card.getByRole('status').first()).toContainText('Working since');
  // Leave room to move the stop earlier while staying after the start.
  await worker.waitForTimeout(2_200);
  await card.getByRole('button', { name: 'Stop work' }).click();
  await expect(card.getByRole('status').first()).toContainText('You are not working.');
  await worker.close();

  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Hours' }).click();
  const robin = page.getByRole('listitem').filter({ hasText: 'Robin Worker (demo)' }).first();
  await robin.getByRole('button', { name: 'Correct' }).click();
  const entries = robin.locator('.corrections ul.rows:not(.voided) > li');
  const recordedStops = entries
    .filter({ hasText: 'Stop' })
    .filter({ hasNotText: 'added by a reviewer' });
  await expect(recordedStops.last()).toBeVisible();
  const added = await entries.filter({ hasText: 'added by a reviewer' }).count();
  const lastStop = recordedStops.last();
  await lastStop.getByRole('button', { name: 'Change time' }).click();
  const form = robin.locator('.change-form');
  // One second earlier than recorded, written the way Chromium keeps the field's value.
  const earlier = await form.getByLabel('Date and time').evaluate((input: HTMLInputElement) => {
    const date = new Date(new Date(input.value).getTime() - 1_000);
    const pad = (n: number) => String(n).padStart(2, '0');
    const seconds = date.getSeconds() === 0 ? '' : `:${pad(date.getSeconds())}`;
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}${seconds}`;
  });
  await form.getByLabel('Date and time').fill(earlier);
  await form.getByLabel('Reason').fill('Stop tapped late');
  await form.getByRole('button', { name: 'Save change' }).click();
  await expect(form).toHaveCount(0);
  await expect(robin.getByRole('alert')).toHaveCount(0);
  // The recorded stop now counts as voided, replaced by one added by the reviewer.
  await expect(entries.filter({ hasText: 'added by a reviewer' })).toHaveCount(added + 1);
  await expectNoAxeViolations(page);
});
