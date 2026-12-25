import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC10, ADR 0068 amendment of 24 December 2026: worked out in the browser, nothing sent or saved.
test('an administrator works out a price revision from the Invoices page', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/invoices');
  await page.getByRole('link', { name: 'Price revision calculator' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Price revision calculator');
  const writes: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') writes.push(request.url());
  });
  for (const [label, value] of [
    ['Price to revise', '10000'],
    ['Wage weight', '0.4'],
    ['Wage index S at signing', '31'],
    ['Wage index S at the revision', '33'],
    ['Material weight', '0.4'],
    ['Material index I at signing', '100'],
    ['Material index I at the revision', '110'],
  ] as const)
    await page.getByLabel(label).fill(value);
  await expect(page.locator('[data-price-revision]')).toContainText('10,658.06');
  await expectNoAxeViolations(page);
  expect(writes).toEqual([]);
});

test('a supervisor does not reach the calculator', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/invoices/price-revision');
  await expect(page).not.toHaveURL(/price-revision/);
});
