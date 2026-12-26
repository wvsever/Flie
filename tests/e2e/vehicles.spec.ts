import { readFileSync } from 'node:fs';
import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, setWorkerScreens, signInAs } from './support';

test.describe.configure({ mode: 'serial' });

// A worker's phone shows these only when the company switches them on (ADR 0045, 6 December
// 2026); a new installation has them off.
test.beforeEach(async ({ baseURL }) => {
  await setWorkerScreens(baseURL, true);
});

test('an administrator assigns a van, the worker records a trip from odometer readings and exports it', async ({
  page,
  browser,
}) => {
  // Both browser projects share one database: each run brings its own van.
  const label = `Van ${String(Date.now()).slice(-6)} (demo)`;

  await signInAs(page, /Alex Admin/);
  await page.getByRole('link', { name: 'Vehicles' }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Vehicles' })).toBeVisible();
  // From here on, nothing on the administrator's pages may fail. (Today itself answers 409 for
  // an administrator without a worker record, which is expected. On a busy machine that answer can
  // arrive after the Vehicles page opened, so let Today's requests finish first.)
  await page.waitForLoadState('networkidle');
  const problems = collectProblems(page);
  await page.getByLabel('Name').fill(label);
  await page.getByLabel('Plate (optional)').fill('1-abc-123');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Vehicle added.');
  const row = page.getByRole('listitem').filter({ hasText: label });
  await expect(row).toContainText('1-ABC-123');
  await row.getByLabel(`Assign ${label} to`).selectOption({ label: 'Robin Worker (demo)' });
  await row.getByRole('button', { name: 'Assign', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Vehicle assigned.');
  await expect(row.locator('.vehicle-assignments')).toContainText('Robin Worker (demo)');
  await expectNoAxeViolations(page);

  // A context of its own, so Axe can scan the worker's page too.
  const context = await browser.newContext();
  const worker = await context.newPage();
  await signInAs(worker, /Robin Worker/);
  const card = worker.getByRole('region', { name: 'Mileage' });
  await expect(card).toBeVisible();
  // The form opens on request, so a day without a trip keeps Today short.
  await expect(card.getByLabel('Odometer at end (km)')).toHaveCount(0);
  await card.getByRole('button', { name: 'Enter a trip' }).click();
  await expect(card.getByLabel('Odometer at start (km)')).toBeVisible();
  // An earlier run may have left Robin another van: choose this one.
  const choose = card.getByLabel('Vehicle');
  if ((await choose.count()) > 0) await choose.selectOption({ label });
  await card.getByLabel('Odometer at start (km)').fill('1000');
  await card.getByLabel('Odometer at end (km)').fill('1042');
  await expect(card).toContainText('Distance: 42 km');
  await card.getByLabel('Purpose').selectOption({ label: 'Site travel' });
  await card.getByRole('button', { name: 'Record trip' }).click();
  await expect(card.getByRole('status')).toContainText('Trip recorded: 42 km.');
  await expectNoAxeViolations(worker);

  await card.getByRole('link', { name: 'My trips' }).click();
  await expect(worker.getByRole('heading', { level: 1, name: 'Trips' })).toBeVisible();
  const trip = worker.getByRole('listitem').filter({ hasText: label });
  await expect(trip).toContainText('42 km');
  // The company lets drivers put a mistyped reading of their own right (ADR 0021).
  await trip.getByRole('button', { name: /Correct the readings/ }).click();
  await trip.getByLabel('End reading').fill('1041');
  await trip.getByLabel('Reason').fill('Read it wrong');
  await expectNoAxeViolations(worker);
  await trip.getByRole('button', { name: 'Save correction' }).click();
  await expect(trip).toContainText('Recorded as 1,000 to 1,042');
  await expect(trip).toContainText('Corrected by Robin Worker (demo): Read it wrong');
  await expectNoAxeViolations(worker);
  // The CSV is for the office: a worker's Trips page offers none (6 December 2026).
  await expect(worker.getByRole('button', { name: 'Download CSV' })).toHaveCount(0);
  await context.close();

  // The administrator corrects the end reading with a reason; what was recorded stays visible.
  await page.goto('/trips');
  const recorded = page.getByRole('listitem').filter({ hasText: label });
  await recorded.getByRole('button', { name: /Correct the readings/ }).click();
  await recorded.getByLabel('End reading').fill('1024');
  await recorded.getByLabel('Reason').fill('Typed 42 instead of 24');
  await recorded.getByRole('button', { name: 'Save correction' }).click();
  await expect(page.getByRole('status').first()).toContainText('Correction saved.');
  await expect(recorded).toContainText('Recorded as 1,000 to 1,042');
  await expect(recorded).toContainText('Typed 42 instead of 24');
  await expectNoAxeViolations(page);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download CSV' }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(
    /^flie-trips-\d{4}-\d{2}-01-\d{4}-\d{2}-\d{2}\.csv$/,
  );
  const csv = readFileSync(await download.path(), 'utf8');
  expect(csv.split('\r\n')[0]).toContain('"tripDate","workerReference","workerName","vehicle"');
  expect(csv).toContain(`"Robin Worker (demo)","${label}","1-ABC-123","km"`);

  // A trip the worker missed is recorded for them, with a reason (ADR 0021 amendment).
  const missed = page.getByRole('region', { name: 'Record a missed trip' });
  await missed.getByLabel('Vehicle').selectOption({ label });
  await missed.getByLabel('Worker').selectOption({ label: 'Robin Worker (demo)' });
  // Today in the company's time zone, as the period's end shows it.
  const day = await page.getByLabel('To', { exact: true }).inputValue();
  await missed.getByLabel('Date').fill(day);
  await missed.getByLabel('Start reading').fill('2000');
  await missed.getByLabel('End reading').fill('2010');
  await missed.getByLabel('Why it is recorded now').fill('Phone was broken (test)');
  await missed.getByRole('button', { name: 'Record trip' }).click();
  await expect(
    page.getByRole('status').filter({ hasText: 'Trip recorded for Robin Worker (demo).' }),
  ).toBeVisible();
  await expect(
    page.getByRole('listitem').filter({ hasText: 'Phone was broken (test)' }),
  ).toContainText('Recorded later by an administrator');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});
