import type { Page, TestInfo } from '@playwright/test';
import { expect, test } from './fixtures';
import { asAdmin, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// Flexi-jobs, student contracts and written requests (BC89 to BC91; ADRs 0153 to 0156) against the
// real server, which has a test key. Each test removes what it saved. Synthetic data only.
const day = (offset: number): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    Date.now() + offset * 86_400_000,
  );
const save = (page: Page) => page.getByRole('button', { name: 'Save', exact: true });

async function expectFits(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
  if (process.env['E2E_SCREENS'] === '1')
    await page.screenshot({ path: testInfo.outputPath(`${name}.png`), fullPage: true });
}
async function remove(page: Page): Promise<void> {
  await page.getByRole('button', { name: /^Remove Robin Worker/ }).click();
  await page.getByRole('button', { name: /^Yes, remove Robin Worker/ }).click();
  await expect(page.locator('#register-notice')).toHaveText('Removed.');
}

test('a flexi-job: the papers, the ready-to-start check and removing it', async ({
  page,
  baseURL,
}, testInfo) => {
  await setCompanyChoices(baseURL, { flexiJobs: true });
  await asAdmin(baseURL, async (api, headers) => {
    const { workers } = (await (await api.get('/api/v1/workers', { headers })).json()) as {
      workers: { id: string; displayName: string }[];
    };
    const { worksites } = (await (await api.get('/api/v1/worksites', { headers })).json()) as {
      worksites: { id: string; label: string }[];
    };
    const workerId = workers.find(({ displayName }) => displayName.startsWith('Robin'))?.id;
    // Tomorrow, early, so it overlaps nothing; the other browser may have planned it already.
    const shift = await api.post('/api/v1/plan/shifts', {
      headers,
      data: {
        id: crypto.randomUUID(),
        workerId,
        worksiteId: worksites.find(({ label }) => label.startsWith('Harbour'))?.id,
        date: day(1),
        startsAt: '04:00',
        endsAt: '04:30',
      },
    });
    expect([201, 409], await shift.text()).toContain(shift.status());
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan');
  await page.getByRole('link', { name: 'Flexi-job workers' }).click();
  await page.getByLabel('Worker and period').first().selectOption({ index: 1 });
  await page.getByLabel('Is this person a pensioner?').selectOption('no');
  await save(page).click();
  await expect(page.locator('#register-notice')).toHaveText('Saved.');
  await expect(page.getByText('No framework agreement recorded. It has to exist')).toBeVisible();
  await page.locator('#flexi-times-job').selectOption({ index: 1 });
  await page.getByRole('button', { name: 'Show the times' }).click();
  await expect(page.getByRole('article')).toContainText('Start and stop times, flexi-job');
  await expectFits(page, testInfo, 'flexi-jobs');

  await page.goto('/plan');
  const check = page.getByRole('region', { name: 'Ready to start' });
  await check.getByText('Ready to start').click();
  await expect(check.locator('[data-flexi-day]')).toContainText('No framework agreement recorded');
  await expect(check.locator('[data-note="sector-site"]')).toBeVisible();
  await expect(check.locator('[data-note="no-start"]')).toHaveCount(0);
  await expectFits(page, testInfo, 'ready-check');

  await page.goto('/plan/flexi-jobs');
  await remove(page);
});

test('a student: declared hours and a contract', async ({ page, baseURL }, testInfo) => {
  await setCompanyChoices(baseURL, { studentContracts: true });
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan/student-contracts');
  await page.getByLabel('Worker and period').selectOption({ index: 1 });
  await page.getByLabel('Contract signed on').fill(day(0));
  const quarter = Math.ceil(Number(day(0).slice(5, 7)) / 3);
  await page.getByLabel(`Quarter ${quarter}`).fill('1');
  await save(page).click();
  await expect(page.locator('#register-notice')).toHaveText('Saved.');
  await expect(page.locator(`[data-quarter$="-Q${quarter}"]`)).toContainText(
    /declared 1, approved [\d.]+, planned [\d.]+/,
  );
  await expectFits(page, testInfo, 'student-contracts');
  await remove(page);
  await expect(page.getByText('There are no students on the list yet.')).toBeVisible();
});

test('a written request: both days, and a reminder without a name', async ({
  page,
  baseURL,
}, testInfo) => {
  await setCompanyChoices(baseURL, { workerRequests: true });
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan/worker-requests');
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await page.getByLabel('Received on').fill(day(0));
  await save(page).click();
  await expect(page.locator('[data-rule]')).toHaveCount(2);
  await expectFits(page, testInfo, 'worker-requests');
  await page.goto('/');
  const reminder = page.locator('[data-reminder="/plan/worker-requests"]');
  await expect(reminder).toContainText('Written requests of workers still to answer: 1.');
  await expect(reminder).not.toContainText('Robin');
  await reminder.getByRole('link').click();
  await remove(page);
});
