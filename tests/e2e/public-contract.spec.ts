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
  await expect(row.getByLabel('Kind of buyer')).toHaveValue('unknown');
  await row.getByLabel('Kind of buyer').selectOption('undertaking');
  await row.getByLabel(/^Your share in a temporary partnership/).fill('60');
  await row.getByLabel('Contract concluded on (optional)').fill('2026-02-02');
  await row.getByRole('button', { name: 'Save' }).click();
  await expect(row).toContainText('Guarantee of 5%.');
  await expect(row).toContainText('your share is 60% of the recorded contract value');
  await expect(row).toContainText('on claims, payment and interest do not apply');
  await expect(row).toContainText('The thirty days to post the guarantee ended on 4 Mar 2026.');

  // The recognition section loads after the contract shows, above the button: a click while it pushes
  // the button down misses it.
  await expect(row.getByRole('link', { name: 'Your recognitions' })).toBeVisible();
  await row.getByRole('button', { name: 'Add a claim' }).click();
  // The form puts the focus on its first field; typing before that lands in the wrong one.
  await expect(row.getByLabel('Number or name of the claim')).toBeFocused();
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

  // BC25, ADR 0094: the statement behind the claim, with an item typed by hand.
  await claim.getByRole('link', { name: 'Detailed statement of Claim 1' }).click();
  await page.getByRole('button', { name: 'Add a line' }).click();
  await expect(page.getByLabel('Kind of line')).toBeFocused();
  await page.getByLabel('Description').fill('Zinc gutter (synthetic)');
  await page.getByLabel('Unit', { exact: true }).selectOption('metre');
  await page.getByLabel('Unit price without VAT (€)').fill('250');
  await page.getByLabel('Quantity in the priced list').fill('100');
  await page.getByLabel('Quantity in this claim').fill('120');
  await page.getByLabel('Revision coefficient').fill('1.0345');
  await expect(page.locator('[data-revision]')).toContainText('€1,035.00');
  await page.getByRole('button', { name: 'Save the statement' }).click();
  await expect(page.getByRole('status')).toContainText('the claim is now €31,035.00');
  await expect(page.locator('[data-item]')).toContainText('Above the listed quantity: 20 m');
  const paper = page.getByRole('article', { name: 'Claim with detailed statement' });
  await expect(paper).toContainText('To: Town (synthetic)');
  await expect(paper).toContainText('€31,035.00');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  // What the authority's record accepts for a line; the claim itself stays.
  const accepted = page.getByRole('region', { name: 'What the authority accepted' });
  await expect(accepted).toContainText('No correction noted.');
  await accepted.getByLabel(/^Zinc gutter/).fill('28500');
  await expect(accepted).toContainText('€29,535.00 is accepted: €1,500.00 less than claimed');
  await accepted.getByRole('button', { name: 'Save the corrections' }).click();
  await expect(page.getByRole('status')).toContainText('the claim itself stays €31,035.00');
  await expectNoAxeViolations(page);
  await page.reload();
  await expect(accepted.getByLabel(/^Zinc gutter/)).toHaveValue(/^28500/);

  await page.getByRole('link', { name: 'Projects & sites' }).first().click();
  await row.getByText('Public works contract', { exact: true }).click();
  await expect(claim).toContainText('€31,035.00');
  await claim.getByRole('button', { name: 'Remove Claim 1' }).click();
  await expect(row.getByRole('status')).toContainText('Claim 1 removed.');
});
