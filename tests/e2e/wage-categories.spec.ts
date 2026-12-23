import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC35, ADR 0077: the office records a worker's wage category from the payroll export; supervisors
// and workers cannot. The projects share one database, so each records its own date.
test('the office records a wage category and corrects it', async ({ page }, info) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll');
  await page.getByRole('link', { name: 'Wage categories per worker' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Wage categories' })).toBeVisible();
  const date = info.project.name.includes('mobile') ? '2025-02-03' : '2025-03-03';
  const form = page.getByRole('region', { name: 'Record a category' });
  await form.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await form.getByLabel('Category', { exact: true }).selectOption({ label: 'Category III' });
  await form.getByLabel(/Leads a crew/).check();
  await form.getByLabel('From').fill(date);
  await form.getByRole('button', { name: 'Record' }).click();
  await expect(page.getByRole('status')).toContainText('Category III, leads a crew');

  await form.getByRole('button', { name: 'Record' }).click();
  await expect(page.getByRole('alert')).toContainText('already has a category from that date');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);

  await expectNoAxeViolations(page);

  const day = date === '2025-02-03' ? '3 Feb 2025' : '3 Mar 2025';
  await page
    .getByRole('button', {
      name: `Remove for Robin Worker (demo): Category III, leads a crew, from ${day}`,
    })
    .click();
  await expect(page.getByRole('status')).toContainText('Removed for Robin Worker (demo)');
});

test('supervisors and workers are refused', async ({ browser }) => {
  for (const who of [/Sam Supervisor/, /Robin Worker/]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signInAs(page, who);
    expect(
      await page.evaluate(async () => (await fetch('/api/v1/payroll/wage-categories')).status),
    ).toBe(403);
    await page.goto('/payroll/wage-categories');
    await expect(page).not.toHaveURL(/wage-categories/);
    await context.close();
  }
});
