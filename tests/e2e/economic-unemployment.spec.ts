import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC42 Part A, ADR 0064 and its amendment of 16 December 2026: the notice days, the limits and the
// monthly message for economic unemployment in PC 124, worked out in the browser from the Plan
// page. Nothing typed is sent: the page only reads. Dates far ahead keep clear of the demo's
// calendar; synthetic names only.
test('an administrator works out the notice days and prints the notice without sending anything', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan');
  await page
    .getByRole('link', {
      name: 'Economic unemployment: notice days, limits and the notice to print',
    })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Economic unemployment (PC 124)',
  );

  // From here on, record every request the page makes.
  const sent: { method: string; url: string; body: string }[] = [];
  page.on('request', (request) => {
    sent.push({ method: request.method(), url: request.url(), body: request.postData() ?? '' });
  });

  // A full suspension of five weeks from Monday 13 October 2031.
  await page.getByLabel('First day without work').fill('2031-10-13');
  await page.getByLabel('Last day of the period').fill('2031-11-16');
  await page.getByLabel('Last day of the period').blur();

  const notice = page.getByRole('region', { name: 'Notice to the workers' });
  await expect(notice.locator('[data-count="rva-e21"]')).toContainText('8 October 2031');
  await expect(notice.locator('[data-count="weekdays"]')).toContainText('7 October 2031');
  await expect(notice).toContainText('leaflet E21, guidance, not law');
  await expect(notice.locator('[data-rva-prior]')).toContainText('on the day of the notice itself');

  const limits = page.getByRole('region', { name: 'Limits' });
  await expect(limits).toContainText('The period runs 35 calendar days.');
  await expect(limits.locator('[data-over]')).toContainText('10 November 2031 (the 29th day)');

  const monthly = page.getByRole('region', { name: 'The monthly message to the RVA' });
  await expect(monthly.locator('[data-month]')).toHaveCount(2);
  await expect(page.getByText('Checking in with Flie is not the control card.')).toBeVisible();

  const print = page.getByRole('region', { name: 'The notice to print' });
  await print.getByLabel('Or type a name and first name').fill('Pat Printed (demo)');
  await print.getByRole('button', { name: 'Add the name' }).click();
  await expect(print.getByText('Pat Printed (demo)', { exact: true })).toBeVisible();
  await expect(page.locator('.economic-print')).toContainText('Pat Printed (demo)');
  await expect(page.locator('.economic-print')).toContainText('24 days:');
  await expect(page.locator('.economic-print')).not.toContainText(/INSZ|national number/);

  await expectNoAxeViolations(page);
  // The results fit the phone's width too.
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);

  // Nothing typed left the browser: only reads, and no request carries the name.
  expect(sent.filter((request) => request.method !== 'GET')).toEqual([]);
  expect(
    sent.filter((request) => `${request.url} ${request.body}`.includes('Pat Printed')),
  ).toEqual([]);
});

test('partial work needs seven calendar days of notice', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan/economic-unemployment');
  await page.getByLabel('Partial work (some days without work)').check();
  await page.getByLabel('First day without work').fill('2031-10-13');
  await page.getByLabel('Last day of the period').fill('2031-12-14');
  await page.getByLabel('Last day of the period').blur();
  await page.getByLabel('Monday', { exact: true }).check();
  await page.getByLabel('Tuesday', { exact: true }).check();
  const notice = page.getByRole('region', { name: 'Notice to the workers' });
  await expect(notice.locator('[data-partial-notice]')).toContainText('5 October 2031');
  await expect(page.locator('[data-partial-class]')).toContainText(
    'At least three working days a week',
  );
});

test('a worker cannot open the economic-unemployment page', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  await page.goto('/plan/economic-unemployment');
  await expect(page.getByRole('heading', { name: 'Economic unemployment (PC 124)' })).toHaveCount(
    0,
  );
  await expect(page).toHaveURL(/\/$/);
});
