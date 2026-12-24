import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC49, ADR 0114: the office lists a product with its safety data sheet, says on which site it is
// used, and the site's supervisor opens the sheet.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PDF = Buffer.from('%PDF-1.4\n% synthetic safety data sheet\n%%EOF\n');

test('the office adds a product with its sheet, and the supervisor opens it on the site', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/hazardous-products');
  await page.getByLabel('Product name').fill('Example PU foam');
  await page.getByLabel('Contains diisocyanates').selectOption('yes');
  await page.getByRole('button', { name: 'Add product' }).click();
  await expect(page.getByRole('status')).toContainText('Product saved.');
  const list = page.getByRole('region', { name: 'Your products' });
  await expect(list).toContainText('No safety data sheet recorded.');
  await page
    .getByLabel('PDF of the safety data sheet of Example PU foam')
    .setInputFiles({ name: 'sheet.pdf', mimeType: 'application/pdf', buffer: PDF });
  await expect(page.getByRole('status')).toContainText('Safety data sheet stored.');
  await expect(list).not.toContainText('No safety data sheet recorded.');
  await expectNoAxeViolations(page);

  await page.goto(`/sites/${HARBOUR}`);
  const card = page.getByRole('region', { name: 'Hazardous products here' });
  await card.getByText('Add a product to this site').click();
  await card.getByLabel('Product', { exact: true }).selectOption({ label: 'Example PU foam' });
  await card.getByRole('button', { name: 'Add to this site' }).click();
  await expect(card.getByRole('listitem')).toContainText('needs a diisocyanate training');

  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  const link = card.getByRole('link', {
    name: /Download the safety data sheet of Example PU foam/,
  });
  const download = page.waitForEvent('download');
  await link.click();
  expect((await download).suggestedFilename()).toMatch(/\.pdf$/);
  await expect(card.getByRole('button')).toHaveCount(0);
  await expectNoAxeViolations(page);
});
