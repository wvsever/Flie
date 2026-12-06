import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// Goes offline: the app must come from the service worker, as on a phone.
test.use({ serviceWorkers: 'allow' });

/** A date a few days ahead, different per browser project, since the projects share one database. */
function plannedDate(project: string): { iso: string } {
  const offset = project === 'mobile-chromium' ? 2 : 3;
  const date = new Date(Date.now() + offset * 86_400_000);
  return { iso: date.toISOString().slice(0, 10) };
}

function mondayOf(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  return date.toISOString().slice(0, 10);
}

test('an administrator publishes a plan, changes it, and the worker sees what changed', async ({
  browser,
}, testInfo) => {
  const { iso } = plannedDate(testInfo.project.name);
  // The button names the day, as the app formats it ("2 Dec 2026" or "Dec 2, 2026").
  const [year, month, day] = iso.split('-').map(Number);
  const monthName = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2026, (month ?? 1) - 1, 1)),
  );
  const onDate = `(${String(day)} ${monthName}|${monthName} ${String(day)},) ${String(year)}`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  await expect(admin.getByRole('heading', { level: 1 })).toHaveText('Plan');

  async function addShift(from: string, until: string): Promise<void> {
    const form = admin.getByRole('region', { name: 'Add to the plan' });
    await form.getByLabel('Worker').selectOption({ label: 'Robin Worker (demo)' });
    await form.getByLabel('Site').selectOption({ label: 'Harbour Lane 12 (demo)' });
    await form.getByLabel('Date').fill(iso);
    await form.getByLabel('From').fill(from);
    await form.getByLabel('Until').fill(until);
    await form.getByRole('button', { name: 'Add' }).click();
    await expect(admin.getByRole('status')).toContainText('Shift added.');
  }
  async function publish(): Promise<void> {
    await admin.getByRole('button', { name: 'Publish' }).click();
    await expect(admin.getByRole('status')).toContainText('Plan published.');
  }

  await addShift('06:00', '07:00');
  await publish();
  await expectNoAxeViolations(admin);

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const plan = worker.getByRole('region', { name: 'Your plan' });
  await expect(plan).toContainText('06:00–07:00 · Harbour Lane 12 (demo)');

  // While the phone is offline, the administrator moves the shift and publishes again.
  await workerContext.setOffline(true);
  // The Plan page opens on this week; the planned day falls in the next one later in the week.
  if (mondayOf(iso) !== mondayOf(new Date().toISOString().slice(0, 10))) {
    await admin.getByRole('button', { name: 'Next week →' }).click();
    // A new week opens on its Monday; on a phone only that day's shifts are listed, so pick the day.
    const longMonth = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' }).format(
      new Date(`${iso}T12:00:00Z`),
    );
    if (testInfo.project.name === 'mobile-chromium')
      await admin
        .getByRole('button', { name: new RegExp(` ${String(day)} ${longMonth}$`) })
        .click();
  }
  await admin
    .getByRole('button', {
      name: new RegExp(`Remove the shift of Robin Worker \\(demo\\) on ${onDate} at 06:00`),
    })
    .click();
  await expect(admin.getByRole('status')).toContainText('Removed.');
  await addShift('05:00', '06:00');
  await publish();

  await workerContext.setOffline(false);
  await worker.reload();
  await expect(plan.getByRole('status')).toContainText('The plan changed since you last looked');
  await expect(plan.getByRole('status')).toContainText('Cancelled');
  await expect(plan.getByRole('status')).toContainText('New');
  await expect(plan).toContainText('05:00–06:00 · Harbour Lane 12 (demo)');
  await expectNoAxeViolations(worker);
  await adminContext.close();
  await workerContext.close();
});

test('settings moved to the account menu for administrators', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.getByRole('button', { name: 'Account' }).or(page.locator('summary')).first().click();
  await page.locator('.account-panel').getByRole('link', { name: 'Settings' }).click();
  await expect(page).toHaveURL(/\/settings$/);
});

test('an administrator plans a catch-up rest day and opens the catch-up rest ledger', async ({
  page,
}) => {
  // BC22, ADR 0044 amendment: the mark is kept with the absence; the ledger is advice only.
  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  const form = page.getByRole('region', { name: 'Add to the plan' });
  await form.getByLabel('What').selectOption('absence');
  await form.getByLabel('Worker').selectOption({ label: 'Kim Roofer (demo, no login)' });
  await form
    .getByLabel('Date')
    .fill(new Date(Date.now() + 5 * 86_400_000).toISOString().slice(0, 10));
  await form.getByLabel('From').fill('13:00');
  await form.getByLabel('Until').fill('14:00');
  await form.getByLabel(/Catch-up rest day/).check();
  await form.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('status').first()).toContainText('Absence added');

  await page
    .getByRole('link', { name: 'Catch-up rest owed for Sunday and public-holiday work' })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Catch-up rest');
  await expect(page.getByText('Labour Act of 16 March 1971, art. 16')).toBeVisible();
  await expectNoAxeViolations(page);
});
