import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC22, ADR 0044 amendment of 6 December 2026: the company's working-time arrangements change the
// wording of the working-time notes, never the hours. The projects share one database, so each
// records its own agreement, told apart by where the document is kept.
test('an administrator records a worker’s Saturday agreement under Settings', async ({
  page,
}, testInfo) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Working-time arrangements' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Working-time arrangements');

  const kept = `Signed copy in the site cabin (${testInfo.project.name})`;
  const form = page.getByRole('region', { name: 'Add an arrangement' });
  await form.getByLabel('Arrangement').selectOption('saturday-agreement');
  await expect(form.getByText('royal decree no. 213, art. 7 § 2')).toBeVisible();
  await form.getByLabel('Worker').selectOption({ label: 'Kim Roofer (demo, no login)' });
  await form.getByLabel('From').fill('2027-01-04');
  await form.getByLabel('Where the document is kept (optional)').fill(kept);
  await form.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('status')).toContainText('Saturday agreement added.');

  const list = page.getByRole('region', { name: 'Recorded arrangements' });
  const row = list.getByRole('listitem').filter({ hasText: kept });
  await expect(row).toContainText('Saturday agreement · Kim Roofer (demo, no login)');
  await expectNoAxeViolations(page);
});

// BC22, ADR 0044: the yearly counts of royal decree no. 213, art. 7, worked out in the browser.
test('an administrator reads the yearly hours of royal decree no. 213 from Hours', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/timesheets');
  await page.getByRole('link', { name: /^Yearly hours \(construction\)/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Yearly hours (construction)');
  await expect(
    page.getByText('Royal decree no. 213 of 26 September 1983, art. 7, as read by the project'),
  ).toBeVisible();
  await expect(page.getByLabel('Year', { exact: true })).toBeVisible();
  // ADR 0168: the two counters below it, side by side and never subtracted.
  await expect(page.getByRole('heading', { name: /^Voluntary overtime in \d{4}$/ })).toBeVisible();
  await expect(page.getByRole('region', { name: /^Recovery year / })).toContainText(
    'Flie does not subtract the two.',
  );
  await expectNoAxeViolations(page);
});

// BC22, ADR 0182: what the office types stays in the browser; the weeks are stubs.
test('the office works out catch-up rest on a worksheet that keeps nothing', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.route('**/api/v1/timesheets?*', (route) =>
    route.fulfill({
      json: {
        timesheets: [
          {
            workerId: '11111111-1111-4111-8111-111111111111',
            workerName: 'An Example (demo)',
            dailyMs: [9, 9, 9, 9, 9, 0, 0].map((hours) => hours * 3_600_000),
          },
        ],
      },
    }),
  );
  const saved: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') saved.push(request.url());
  });
  await page.goto('/yearly-hours');
  const sheet = page.getByRole('region', { name: 'Worksheet for catch-up rest' });
  await sheet.getByLabel('Worker').selectOption({ label: 'An Example (demo)' });
  await sheet.getByLabel('Hours above the limits').fill('30');
  await sheet.getByLabel('Full rest days already given for these hours').fill('1');
  await expect(sheet.locator('[data-rest-left]')).toContainText(
    '22:00. That is 2 full days of 8 hours and 6:00 left over',
  );
  await expect(sheet.locator('[data-limit]')).toContainText('above the average');
  await expectNoAxeViolations(page);
  expect(saved).toEqual([]);
});
