import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC31, ADR 0083: the company's recognition is compared with the class a public contract needs.
test('a public contract shows the class it needs and clears when it is recorded', async ({
  page,
}, info) => {
  // The browser projects share one database, so each uses its own category.
  const category = info.project.name.includes('mobile') ? 'D' : 'C';
  const label = `Recognition ${info.project.name} ${String(Date.now())} (demo)`;
  const record = async (klass: string): Promise<void> => {
    await page.goto('/settings/recognitions');
    const remove = page.getByRole('button', { name: new RegExp(`^Remove ${category}, class`) });
    await expect(page.getByRole('list').filter({ hasText: /class|No recognition/ })).toBeVisible();
    if ((await remove.count()) > 0) {
      await remove.click();
      await expect(page.getByRole('status')).toContainText('removed');
    }
    await page.getByLabel('Category or subcategory').selectOption(category);
    await page.getByLabel('Class', { exact: true }).selectOption(klass);
    await page.getByRole('button', { name: 'Record', exact: true }).click();
    await expect(page.getByRole('status')).toContainText(`${category}, class ${klass} recorded.`);
  };
  const row = page
    .locator('section[aria-labelledby="projects-heading"]')
    .getByRole('listitem')
    .filter({ hasText: label });

  await signInAs(page, /Alex Admin/);
  await record('2');
  await expectNoAxeViolations(page);

  await page.goto('/sites');
  const projects = page.locator('section[aria-labelledby="projects-heading"]');
  await projects.locator('#project-label').fill(label);
  await projects.locator('form.form-row button[type=submit]').click();
  await row.getByText('Contract and chain', { exact: true }).click();
  await row.getByLabel(/^Contract value/).fill('400000');
  await row.getByRole('button', { name: 'Save' }).click();
  await row.getByText('Public works contract', { exact: true }).click();
  await row.getByRole('button', { name: 'This is a public works contract' }).click();
  await row.getByLabel('Contracting authority').fill('Town (synthetic)');
  await row.getByLabel(/^Recognition category/).selectOption(category);
  await row.getByRole('button', { name: 'Save' }).last().click();
  const recognition = row.getByRole('region', { name: 'Recognition and subcontractors' });
  await expect(recognition).toContainText('Class 3 or higher needed');
  await expect(recognition).toContainText('recorded: class 2. That is not enough.');
  await recognition.getByText(`What class 3 asks in ${category}`).click();
  await expect(recognition.getByText('Own equity of at least €85,000.00')).toBeVisible();
  await recognition.getByText('Working together with another contractor').click();
  await expect(recognition.getByText(/temporary partnership counts as class 3/)).toBeVisible();
  await recognition.getByText('Asking for an exemption').click();
  await expect(recognition.getByText('Add the request to your tender')).toBeVisible();
  await expectNoAxeViolations(page);

  await record('3');
  await page.goto('/sites');
  await row.getByText('Public works contract', { exact: true }).click();
  await expect(recognition).toContainText('recorded: class 3.');
  await expect(recognition).not.toContainText('not enough');
  // This database fills up with test projects, so the limit for works may still show an exemption.
  await expect(recognition).not.toContainText('fewer than six companies');
});

test('the Overview names a recognition that ended', async ({ page }) => {
  await page.route('**/api/v1/company-recognitions', (route) =>
    route.fulfill({
      json: {
        recognitions: [
          {
            id: 'r1',
            category: 'D',
            recognitionClass: 2,
            registerNumber: null,
            provisional: false,
            validUntil: '2026-01-31',
          },
        ],
      },
    }),
  );
  await signInAs(page, /Alex Admin/);
  const reminder = page.locator('[data-recognition-reminder]');
  await expect(reminder).toContainText('D, class 2: Ended on 31 Jan 2026');
  await expectNoAxeViolations(page);
  await reminder.getByRole('link', { name: 'Open contractor recognitions' }).click();
  await expect(page).toHaveURL(/\/settings\/recognitions$/);
});
