import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// ADR 0045: company choices, a settings sub-page for administrators. Synthetic data only.

test('an administrator answers a company choice with the keyboard, and the page fits a phone', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Company choices' }).click();
  await expect(page).toHaveURL(/\/settings\/choices$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Company choices' })).toBeVisible();
  const counting = page.getByRole('region', { name: /one single subcontractor/ });
  await expect(counting).toContainText('Who can answer this for your company');
  await expect(counting).toContainText(/Not changed yet|Last changed/);
  // How long withholding checks are kept, and what the next nightly cleanup would delete.
  const withholding = page.getByRole('region', { name: /Withholding checks/ });
  await expect(withholding).toContainText('kept until 31 December');
  await expect(withholding.getByLabel('Keep each check (years)')).toHaveAccessibleDescription(
    /next nightly cleanup/,
  );
  await page.waitForLoadState('networkidle');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await expectNoAxeViolations(page);

  // Keyboard only: focus the default, move to the other option with an arrow key, then save.
  const everyLevel = counting.getByRole('radio', { name: /every level/ });
  await everyLevel.focus();
  await expect(everyLevel).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await expect(counting.getByRole('radio', { name: /direct subcontractors only/ })).toBeChecked();
  const save = page.getByRole('button', { name: 'Save the choices' });
  await save.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toContainText('Choices saved.');
  await expect(counting).toContainText(/Last changed .* by Alex Admin/);

  // Back to the careful reading, so the other browser project starts from the default.
  await counting.getByRole('radio', { name: /every level/ }).check();
  await save.click();
  await expect(page.getByRole('status')).toContainText('Choices saved.');
  await expectNoAxeViolations(page);
});

test('a supervisor cannot open the company choices', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/settings/choices');
  await expect(page.getByRole('heading', { level: 1, name: 'Company choices' })).toHaveCount(0);
});
