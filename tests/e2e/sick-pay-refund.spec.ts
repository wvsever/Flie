import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC50, ADR 0123: the last day to send a sick worker's certificate for PC 124's refund, worked out
// in the browser. The page keeps nothing and sends nothing typed; synthetic names only.
test('an administrator finds the last day to send a certificate without sending anything', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan');
  await page
    .getByRole('link', { name: 'Sick-pay refund: last day to send the certificate' })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Sick-pay refund: last day to send the certificate',
  );
  await expect(page.locator('[data-office]')).toBeVisible();

  const sent: { method: string; url: string; body: string }[] = [];
  page.on('request', (request) => {
    sent.push({ method: request.method(), url: request.url(), body: request.postData() ?? '' });
  });

  await page.getByLabel('First day of the illness').fill('2031-03-03');
  await expect(page.locator('[data-safe]')).toContainText('7 March 2031');
  await expect(page.locator('[data-latest]')).toContainText('10 March 2031');

  await page.getByLabel('One day, without a certificate').check();
  await expect(page.locator('[data-safe]')).toContainText('4 March 2031');
  await page.getByLabel('Worker’s name').fill('Pat Printed (demo)');
  await expect(page.getByLabel('Text to copy')).toHaveValue(/Pat Printed \(demo\)/);

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Put the safe day in my calendar (.ics)' }).click();
  expect((await download).suggestedFilename()).toBe('flie-reminder.ics');

  await expectNoAxeViolations(page);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);
  expect(sent.filter((request) => request.method !== 'GET')).toEqual([]);
  expect(
    sent.filter((request) => `${request.url} ${request.body}`.includes('Pat Printed')),
  ).toEqual([]);

  // Gone when the page is left.
  await page.goto('/plan');
  await page.goBack();
  await expect(page.getByLabel('First day of the illness')).toHaveValue('');
});

test('a worker cannot open the sick-pay refund page', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  await page.goto('/plan/sick-pay-refund');
  await expect(page).toHaveURL(/\/$/);
});
