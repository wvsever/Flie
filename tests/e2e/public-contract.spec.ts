import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC25, ADR 0082: the office marks a project as a public works contract and follows a claim.
test('the office marks a public contract, records a claim and sees its periods', async ({
  page,
}, info) => {
  // Each browser project makes its own project, since they share one database.
  const label = `Public ${info.project.name} ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  const projects = page.locator('section[aria-labelledby="projects-heading"]');
  await projects.locator('#project-label').fill(label);
  await projects.locator('form.form-row button[type=submit]').click();
  const row = projects.getByRole('listitem').filter({ hasText: label });
  await row.getByText('Public works contract', { exact: true }).click();
  await row.getByRole('button', { name: 'This is a public works contract' }).click();
  await expect(row.getByLabel('Contracting authority')).toBeFocused();
  await row.getByLabel('Contracting authority').fill('Town (synthetic)');
  await row.getByRole('button', { name: 'Save' }).click();
  await expect(row).toContainText('Guarantee of 5%.');

  await row.getByRole('button', { name: 'Add a claim' }).click();
  await row.getByLabel('Amount without VAT (€)').fill('50000');
  await row.getByLabel(/^Received by the authority/).fill('2026-03-02');
  await row.getByLabel(/^Authority’s record received/).fill('2026-03-20');
  await row.getByLabel(/^Invoice sent/).fill('2026-03-27');
  await row.getByLabel(/^Paid/).fill('2026-04-04');
  await row.getByRole('button', { name: 'Save' }).click();
  const claim = row.getByRole('article', { name: 'Claim 1' });
  await expect(claim).toContainText('Invoice late by (days): 2.');
  await expect(claim).toContainText('Payment due by 3 Apr 2026.');
  await expect(claim).toContainText('Late by (days): 1.');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  await claim.getByRole('button', { name: 'Remove Claim 1' }).click();
  await expect(row.getByRole('status')).toContainText('Claim 1 removed.');
});
