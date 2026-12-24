import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC34, ADR 0081: an administrator asks the local mock of RSZ's service from the check form and
// records its invented answer. Nothing is sent to RSZ.

/** A valid synthetic company number of its own whose last digit gives an obligation in the mock. */
function companyNumber(): string {
  for (let seed = Date.now() % 10_000_000; ; seed += 1) {
    const body = `0${String(seed).padStart(7, '0')}`;
    const check = 97 - (Number(body) % 97);
    if (check % 10 >= 7) return `${body}${String(check).padStart(2, '0')}`;
  }
}

test('an administrator asks the service and records the answer', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/withholding-checks');
  const form = page.getByRole('form', { name: 'Record a check' });
  const ask = form.getByRole('button', { name: 'Ask the service' });
  await expect(ask).toBeDisabled();
  await expect(form).toContainText('Test data: nothing comes from RSZ');
  const number = companyNumber();
  const name = `Consulted ${test.info().project.name} ${String(Date.now())} (demo)`;
  await form.getByLabel('Company number').fill(number);
  await form.getByLabel('Company name (optional)').fill(name);
  await ask.click();
  await expect(form.locator('[data-part="social"]')).toContainText('obligation to withhold, 35%');
  await expectNoAxeViolations(page);
  await form.getByRole('button', { name: 'Fill in this answer' }).click();
  await expect(form.getByLabel('What the service reported')).toHaveValue('obligation');
  await expect(form.getByLabel('Official evidence')).toHaveValue(/^TEST; BillRetainment /);
  await form.getByRole('button', { name: 'Save the check' }).click();
  const row = page.getByRole('listitem').filter({ hasText: name });
  await expect(row).toContainText('Reported: obligation to withhold');
  await expect(row).toContainText('FOD/SPF: obligation 15%');

  // Before a payment, the same service ticks the debts to withhold for.
  await page.goto(`/withholding-checks/before-payment?number=${number}`);
  const proposal = page.getByRole('form', { name: 'Proposed withholding' });
  await proposal.getByLabel('Whole invoice, without VAT').fill('1000');
  await proposal.getByLabel('This payment, without VAT').fill('1000');
  await proposal.getByRole('button', { name: 'Ask the service' }).click();
  await proposal.getByRole('button', { name: 'Tick these debts' }).click();
  await expect(proposal.locator('[data-rest]')).toContainText('500.00');
  await expectNoAxeViolations(page);
});
