import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// The office's lists about workers (BC71, BC74, BC75; ADRs 0141 to 0144). Their choices are off for
// the seeded company and sit in one row that other tests save at the same time, so the switched-on
// answers are stubs; the backend tests cover the real ones. Synthetic data only.
const LEE = '11111111-1111-4111-8111-111111111111';
const MIA = '22222222-2222-4222-8222-222222222222';

async function stubWorkers(page: Page): Promise<void> {
  await page.route('**/api/v1/workers', (route) =>
    route.fulfill({
      json: {
        workers: [
          { id: LEE, displayName: 'Lee Example (demo)' },
          { id: MIA, displayName: 'Mia Example (demo)' },
        ].map((worker) => ({
          ...worker,
          userId: null,
          active: true,
          erased: false,
          version: 1,
          engagements: [],
        })),
      },
    }),
  );
}
/** One list that starts empty and keeps what the page sends. */
async function stubRegister(page: Page, path: string): Promise<unknown[]> {
  const records: unknown[] = [];
  await page.route(`**/api/v1/${path}`, async (route) => {
    if (route.request().method() === 'POST') {
      const record = { ...(route.request().postDataJSON() as object), version: 1 };
      records.push(record);
      await route.fulfill({ status: 201, json: record });
    } else await route.fulfill({ json: { enabled: true, records } });
  });
  return records;
}
async function expectFits(page: Page): Promise<void> {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
}

test('each list says it is off until an administrator switches it on', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan');
  for (const [link, path] of [
    ['Leave: taken and left', '/plan/leave-balances'],
    ['Trainings and refunds', '/plan/trainings'],
    ['Apprentices and young workers', '/plan/apprentices'],
  ] as const) {
    await page.goto('/plan');
    await page.getByRole('link', { name: link }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator('[data-off]')).toBeVisible();
    await expect(page.locator('form')).toHaveCount(0);
  }
  await page.goto('/settings/choices');
  await expect(page.locator('input[name="sickPayList"][value="false"]')).toBeChecked();
});

test('the office keeps a certificate and is asked twice before removing it', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await stubWorkers(page);
  await stubRegister(page, 'sick-pay-claims');
  await page.goto('/plan/sick-pay-list');
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Lee Example (demo)' });
  await page.getByLabel('First day of the illness').fill('2026-10-05');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('#register-notice')).toHaveText('Saved.');
  await expect(page.locator('[data-step="send"]')).toContainText('Lee Example (demo)');
  await page.getByRole('button', { name: /^Remove Lee Example/ }).click();
  await expect(page.getByRole('button', { name: /^Yes, remove Lee Example/ })).toBeVisible();
  await expectFits(page);
});

test('the office records a training with who was there', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await stubWorkers(page);
  const records = await stubRegister(page, 'trainings');
  await page.goto('/plan/trainings');
  await page.getByLabel('Training', { exact: true }).fill('Formwork (demo)');
  await page.getByLabel('First day').fill('2026-10-05');
  await expect(page.getByLabel('Last day')).toHaveValue('2026-10-05');
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Mia Example (demo)' });
  await page.getByRole('button', { name: 'Add this person' }).click();
  await expect(page.locator('[data-attendance]')).toContainText('Mia Example (demo) · 8:00');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('[data-remarks]')).toContainText('No training plan was sent.');
  expect(records).toMatchObject([{ attendance: [{ workerId: MIA, minutes: 480 }] }]);
  await expectFits(page);
  // A Saturday course also shows what Constructiv could pay the worker (ADR 0143 amendment).
  await page.getByLabel('Training', { exact: true }).fill('Welding (demo)');
  await page.getByLabel('Kind according to Constructiv').selectOption('saturday');
  await page.getByLabel('First day').fill('2026-10-10');
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Mia Example (demo)' });
  await page.getByRole('button', { name: 'Add this person' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('[data-premiums]')).toHaveText('Mia Example (demo): 1 × €55 = €55.00');
  await expectFits(page);
});

test('the office records an apprentice with a mentor and school days', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await stubWorkers(page);
  await stubRegister(page, 'apprentices');
  await page.goto('/plan/apprentices');
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Lee Example (demo)' });
  await page.getByLabel('Mentor at work').selectOption({ label: 'Mia Example (demo)' });
  await page.getByLabel('First day of the agreement').fill('2026-09-01');
  await page.getByLabel('Monday').check();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator(`[data-worker="${LEE}"]`)).toContainText('School on Monday');
  await expect(page.locator(`[data-worker="${LEE}"]`)).toContainText('Mentor: Mia Example (demo)');
  await expectFits(page);
});

test('the office types holiday days and reads what is left', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await stubWorkers(page);
  const allowances: unknown[] = [];
  await page.route('**/api/v1/leave-allowances*', async (route) => {
    if (route.request().method() === 'POST') {
      const record = { ...(route.request().postDataJSON() as object), version: 1 };
      allowances.push(record);
      await route.fulfill({ status: 201, json: record });
      return;
    }
    await route.fulfill({
      json: {
        enabled: true,
        year: Number(new URL(route.request().url()).searchParams.get('year')),
        allowances,
        holidays: [],
        engagements: [{ workerId: LEE, startsOn: '2020-01-01', endsOn: null }],
      },
    });
  });
  await page.route('**/api/v1/calendar?*', (route) => route.fulfill({ json: { entries: [] } }));
  await page.goto('/plan/leave-balances');
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Lee Example (demo)' });
  await page.getByLabel('Number of days in this year').fill('20.5');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('[data-left]')).toHaveText('Days left: 20.5');
  await expectFits(page);
});

test('a worker cannot open the lists', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  for (const path of ['sick-pay-list', 'leave-balances', 'trainings', 'apprentices']) {
    await page.goto(`/plan/${path}`);
    await expect(page).toHaveURL(/\/$/);
  }
});
