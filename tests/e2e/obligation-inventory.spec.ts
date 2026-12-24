import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC32, ADR 0072: the obligation inventory and coverage matrix. It ships with the release, asks
// the server nothing and never says that the company complies.

test('an administrator finds an obligation and sees what Flie covers and what is unknown', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/obligations');
  await page.getByRole('link', { name: 'All obligations and what Flie covers' }).click();
  await expect(page).toHaveURL(/\/obligations\/inventory$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Obligations and what Flie covers' }),
  ).toBeVisible();
  await expect(page.getByText('This is not a statement of compliance')).toBeVisible();

  await page.getByLabel('Search').fill('machinery with a declaration');
  await expect(page.getByRole('status')).toContainText('1 of ');
  const machinery = page.locator('[data-obligation]');
  await expect(machinery).toHaveCount(1);
  await expect(machinery).toContainText('Not covered');
  await machinery.locator('summary').click();
  await expect(machinery.locator('[data-fact="instrument"]')).toHaveText('Unknown');

  await page.getByLabel('Search').fill('');
  await page.getByLabel('What Flie does').selectOption('advice');
  await page.getByLabel('Where it applies').selectOption('flanders');
  const plans = page
    .locator('[data-obligation]')
    .filter({ hasText: 'Request utility plans before mechanical ground works' });
  await plans.locator('summary').click();
  await expect(plans.locator('[data-fact="owner"]')).toHaveText('BC27, ADR 0066, ADR 0069');
  await expectNoAxeViolations(page);
});

test('the list fits a narrow phone in French', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await signInAs(page, /Alex Admin/);
  await page.evaluate(() => {
    localStorage.setItem('flie.language', 'fr');
  });
  await page.goto('/obligations/inventory');
  const first = page.locator('[data-obligation]').first();
  await first.locator('summary').click();
  await expect(first).toContainText('Loi et article');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await context.close();
});

test('supervisors and workers are refused', async ({ browser }) => {
  for (const person of [/Sam Supervisor/, /Robin Worker/]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signInAs(page, person);
    await page.goto('/obligations/inventory');
    await expect(page).not.toHaveURL(/inventory/);
    await expect(
      page.getByRole('heading', { name: 'Obligations and what Flie covers' }),
    ).toHaveCount(0);
    await context.close();
  }
});
