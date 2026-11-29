import { expect, test } from '@playwright/test';
import { expectNoAxeViolations, signInAs } from './support';

const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';

test.describe.configure({ mode: 'serial' });

test('a worker sees their assigned site and address on Today, and no site administration', async ({
  page,
}) => {
  await signInAs(page, /Robin Worker/);
  const card = page.getByRole('region', { name: /Your site/ });
  await expect(card).toContainText('Harbour Lane 12 (demo)');
  await expect(card).toContainText('12 Harbour Lane, 9999 Exampletown');
  await expectNoAxeViolations(page);
  await page.goto('/sites');
  await expect(page).toHaveURL(/\/$/);
});

test('a supervisor sees only the site they supervise, with its crew from two employers', async ({
  page,
}) => {
  await signInAs(page, /Sam Supervisor/);
  await expect(page.getByRole('region', { name: /Your site/ })).toContainText(
    'You supervise this site',
  );
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Sites' }).click();
  const sites = page.getByRole('region', { name: 'Sites', exact: true });
  await expect(sites.getByRole('link')).toHaveText(['Harbour Lane 12 (demo)']);
  await expectNoAxeViolations(page);

  await sites.getByRole('link', { name: 'Harbour Lane 12 (demo)' }).click();
  const crew = page.getByRole('region', { name: 'Crew' });
  await expect(crew).toContainText('Kim Roofer (demo, no login)');
  await expect(crew).toContainText('Robin Worker (demo)');
  await expect(page.getByRole('button', { name: /End assignment/ })).toHaveCount(0);
  await expectNoAxeViolations(page);

  // A site outside their scope looks the same as one that does not exist.
  await page.goto(`/sites/${YARD}`);
  await expect(page.getByRole('alert')).toContainText('Page not found');
});

test('an administrator creates a site, assigns a worker and the worker sees it today', async ({
  page,
  browser,
}) => {
  const label = `Canal Street ${test.info().project.name} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Sites' }).click();
  await page.getByLabel('Site name').fill(label);
  await page.getByLabel('Address').fill('7 Canal Street, 9999 Exampletown');
  await page
    .getByLabel('Project', { exact: true })
    .selectOption({ label: 'Harbour Lane renovation (demo)' });
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('link', { name: label }).click();

  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('region', { name: 'Crew' })).toContainText('Robin Worker (demo)');
  await expectNoAxeViolations(page);

  const worker = await browser.newPage();
  await signInAs(worker, /Robin Worker/);
  await expect(worker.getByRole('region', { name: /Your sites today/ })).toContainText(label);

  // Ending the assignment today keeps it visible today; it is not deleted.
  await page.getByRole('button', { name: 'End assignment for Robin Worker (demo)' }).click();
  await page.locator('.end-date').getByRole('button', { name: 'End', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Crew' })).toContainText('Robin Worker (demo)');
  await worker.close();
});

test('an administrator adds a subcontractor worker without a login', async ({ page }) => {
  const name = `Lee Scaffolder ${test.info().project.name} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Workers' })
    .click();
  await page.getByLabel('Name', { exact: true }).fill(name);
  await page
    .getByLabel('Employer', { exact: true })
    .selectOption({ label: 'Example Roofing Subcontractor (demo)' });
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  const row = page.getByRole('listitem').filter({ hasText: name });
  await expect(row).toContainText('Example Roofing Subcontractor (demo) from');
  await expect(row).toContainText('No login');
  await expectNoAxeViolations(page);
});

test('an administrator gets a printable site code that opens Today with the site preselected', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${YARD}`);
  const code = page.getByRole('region', { name: 'Site code' });
  await expect(
    code.getByRole('img', { name: /Harbour Lane yard \(demo\) selected/ }),
  ).toBeVisible();
  await expect(code).toContainText(`/?site=${YARD}`);
  await expect(code.getByRole('button', { name: 'Print code' })).toBeVisible();
  await expectNoAxeViolations(page);
});

test('a supervisor does not see site codes', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/sites/8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01');
  await expect(page.getByRole('region', { name: 'Crew' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Site code' })).toHaveCount(0);
});
