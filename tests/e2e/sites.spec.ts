import { expect, test } from './fixtures';
import { openFromMore, expectNoAxeViolations, signInAs } from './support';

const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';

test.describe.configure({ mode: 'serial' });

test('a worker sees their assigned site and address on Today, and no site administration', async ({
  page,
}) => {
  await signInAs(page, /Robin Worker/);
  // With one site it is named in the working-time card; with several, in a card of its own.
  const card = page.getByRole('main');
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
  const crew = page.getByRole('region', { name: 'Crew', exact: true });
  await expect(crew).toContainText('Kim Roofer (demo, no login)');
  await expect(crew).toContainText('Robin Worker (demo)');
  await expect(page.getByRole('button', { name: /End assignment/ })).toHaveCount(0);
  await expectNoAxeViolations(page);

  // A site outside their scope looks the same as one that does not exist.
  await page.goto(`/sites/${YARD}`);
  await expect(page.getByRole('alert')).toContainText('Page not found');
});

test('the site page has a button for each of its cards, which moves focus to that card', async ({
  page,
}) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Harbour Lane 12 (demo)' }).first().click();
  const jumps = page.getByRole('navigation', { name: 'On this page' });
  await jumps.getByRole('button', { name: 'Permits' }).click();
  await expect(page.getByRole('heading', { level: 2, name: 'Permits' })).toBeFocused();
  await expectNoAxeViolations(page);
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
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Crew', exact: true })).toContainText(
    'Robin Worker (demo)',
  );
  await expectNoAxeViolations(page);

  const worker = await browser.newPage();
  await signInAs(worker, /Robin Worker/);
  await expect(worker.getByRole('region', { name: /Your sites today/ })).toContainText(label);

  // Ending the assignment today keeps it visible today; it is not deleted.
  await page.getByRole('button', { name: 'End assignment for Robin Worker (demo)' }).click();
  await page.locator('.end-date').getByRole('button', { name: 'End', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Crew', exact: true })).toContainText(
    'Robin Worker (demo)',
  );
  await worker.close();
});

test('an administrator adds a subcontractor worker without a login', async ({ page }) => {
  const name = `Lee Scaffolder ${test.info().project.name} (demo)`;
  await signInAs(page, /Alex Admin/);
  await openFromMore(page, 'Workers');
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
  await expect(page.getByRole('region', { name: 'Crew', exact: true })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Site code' })).toHaveCount(0);
});

test('an administrator stores the official attendance link, and the worker opens the government service from Today', async ({
  browser,
}) => {
  const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
  const link = 'https://checkinout.socialsecurity.be/?example=synthetic-declaration';
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  const card = admin.getByRole('region', { name: /Official attendance/ });
  await card.getByLabel('Official link').fill('https://example.invalid/checkin');
  await card.getByRole('button', { name: 'Save link' }).click();
  await expect(card).toContainText('The link must point to checkinout.socialsecurity.be');
  await card.getByLabel('Official link').fill(link);
  await card.getByRole('button', { name: 'Save link' }).click();
  await expect(card).toContainText('Official link saved.');
  await expectNoAxeViolations(admin);

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  // Earlier tests plan Robin at a second site, so the worker chooses Harbour Lane first.
  const timeCard = worker.getByRole('region', { name: 'Working time' });
  await timeCard.getByRole('button', { name: 'Change site' }).click();
  await timeCard.getByLabel('Harbour Lane 12 (demo)').check();
  await timeCard.getByRole('button', { name: 'Use this site' }).click();
  const official = worker.getByRole('link', { name: 'Register official attendance' });
  await expect(official).toHaveAttribute('href', link);
  await expect(official).toHaveAttribute('target', '_blank');
  await expect(worker.getByRole('button', { name: 'Start work' })).toBeVisible();
  await expect(
    worker.getByText('Flie sends nothing there and does not register you.'),
  ).toBeVisible();
  await expectNoAxeViolations(worker);
  await workerContext.close();

  // Leave the demo data as the other tests expect it.
  await card.getByRole('button', { name: 'Remove link' }).click();
  await expect(card).toContainText('Official link removed.');
  await adminContext.close();
});

test('an administrator records the chain of companies on a project and a declaration', async ({
  page,
}, testInfo) => {
  // Each browser project makes its own project, since they share one database.
  const label = `Chain check ${testInfo.project.name} ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  const projects = page.locator('section[aria-labelledby="projects-heading"]');
  await projects.locator('#project-label').fill(label);
  await projects.locator('form.form-row button[type=submit]').click();
  const row = projects.getByRole('listitem').filter({ hasText: label });
  await row.getByText(/Chain of companies \(\d+\)/).click();
  await expect(row).toContainText('No companies recorded yet');

  const add = row.getByRole('form', { name: 'Add a company' });
  await add.getByLabel('Name').fill('Owner (synthetic)');
  await add.getByRole('button', { name: 'Add a company' }).click();
  await expect(row).toContainText('Owner (synthetic) · Client');

  await add.getByLabel('Role').selectOption('main-contractor');
  await add.getByLabel('Hired by').selectOption({ label: 'Owner (synthetic)' });
  await add.getByLabel('Name').fill('Synthetic Builders');
  await add.getByLabel('Company number (optional)').fill('0123.456.748');
  await add.getByLabel('This is our company').check();
  await add.getByRole('button', { name: 'Add a company' }).click();
  await expect(row).toContainText('This is not a valid Belgian company number.');
  await add.getByLabel('Company number (optional)').fill('0123.456.749');
  await add.getByRole('button', { name: 'Add a company' }).click();
  await expect(row).toContainText(
    'Synthetic Builders · Main contractor · our company · 0123.456.749',
  );

  await add.getByLabel('Role').selectOption('subcontractor');
  await add.getByLabel('Hired by').selectOption({ label: 'Synthetic Builders' });
  await add.getByLabel('Name').fill('Roofing (synthetic)');
  await add.getByRole('button', { name: 'Add a company' }).click();
  const roofer = row.getByRole('listitem').filter({ hasText: 'Roofing (synthetic)' });
  await roofer.getByRole('button', { name: 'Record the declaration' }).click();
  await roofer.getByLabel('Declaration of works').selectOption('declared');
  // One rule for every declaration reference: RSZ's 13 characters (ADR 0030 amendment).
  await roofer.getByLabel('Declaration reference').fill('SYNTH-30BIS-1');
  await roofer.getByLabel('Declared on').fill('2026-11-02');
  await roofer.getByRole('button', { name: 'Save' }).click();
  await expect(row).toContainText('13 digits or letters, without I or O');
  await roofer.getByLabel('Declaration reference').fill('SYNTH30B0000A');
  await roofer.getByRole('button', { name: 'Save' }).click();
  await expect(roofer).toContainText('Declared: reference SYNTH30B0000A');
  await expect(
    row.getByRole('link', { name: 'Open the official declaration service' }),
  ).toBeVisible();

  // The company's own contract, declared: what a site's declaration will start from.
  const own = row.getByRole('listitem').filter({ hasText: 'Synthetic Builders · Main contractor' });
  await own.getByRole('button', { name: 'Record the declaration' }).click();
  await own.getByLabel('Declaration of works').selectOption('declared');
  await own.getByLabel('Declaration reference').fill('SYNTH30B0000B');
  await own.getByLabel('Declared on').fill('2026-11-02');
  await own.getByRole('button', { name: 'Save' }).click();
  await expect(own).toContainText('Declared: reference SYNTH30B0000B');

  // The project's scope shows what the chain says instead of asking it again (ADR 0042).
  await row.getByText('Contract and chain').click();
  await expect(row.locator('[data-scope="from-chain"]')).toContainText(
    'your company is main contractor, with one level of subcontractors',
  );
  await expect(row.locator('[data-scope="role"]')).toHaveCount(0);
  await expect(row.locator('[data-scope="levels"]')).toHaveCount(0);
  await expectNoAxeViolations(page);

  // A site of this project starts its declaration and its official place from what Flie holds.
  const siteId = await page.evaluate(async (projectLabel) => {
    const { projects } = (await (await fetch('/api/v1/projects')).json()) as {
      projects: { id: string; label: string }[];
    };
    const project = projects.find((candidate) => candidate.label === projectLabel);
    const response = await fetch('/api/v1/worksites', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        label: `${projectLabel} site`,
        address: 'Voorbeeldstraat 12 bus 3, 9000 Gent',
        latitude: 51.05,
        longitude: 3.72,
        projectId: project?.id,
      }),
    });
    return ((await response.json()) as { id: string }).id;
  }, label);
  await page.goto(`/sites/${siteId}`);
  const card = page.getByRole('region', { name: 'Declaration of works', exact: true });
  await expect(card.getByLabel('Declaration reference')).toHaveValue('SYNTH30B0000B');
  await expect(card).toContainText('Filled in from the project’s contract and its chain');

  await page.goto('/official-identifiers');
  const places = page.getByRole('region', { name: 'Places of work' });
  await places.getByLabel('Site').selectOption({ label: `${label} site` });
  await expect(places.getByLabel('Post code')).toHaveValue('9000');
  await expect(places.getByLabel('Street')).toHaveValue('Voorbeeldstraat');
  await expectNoAxeViolations(page);

  // Leave the shared demo data as the other tests expect it.
  const archived = await page.evaluate(async (id) => {
    const site = (await (await fetch(`/api/v1/worksites/${id}`)).json()) as { version: number };
    return (
      await fetch(`/api/v1/worksites/${id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ state: 'archived', version: site.version }),
      })
    ).status;
  }, siteId);
  expect(archived).toBe(200);

  // A hired company with a number links to a withholding check for this project, which the
  // check names as its purpose (ADR 0041 update of 5 December 2026).
  await page.goto('/sites');
  await row.getByText(/Chain of companies \(\d+\)/).click();
  // The chain is read on opening; choose the role once it is there.
  await expect(row).toContainText('Roofing (synthetic)');
  await add.getByLabel('Role').selectOption('subcontractor');
  await add.getByLabel('Hired by').selectOption({ label: 'Synthetic Builders' });
  await add.getByLabel('Name').fill('Electrics (synthetic)');
  await add.getByLabel('Company number (optional)').fill('0102.030.439');
  await add.getByRole('button', { name: 'Add a company' }).click();
  await row.getByRole('link', { name: 'Record a check for Electrics (synthetic)' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Withholding checks');
  await expect(page.getByLabel('Company number')).toHaveValue('0102.030.439');
  await expect(page.getByLabel('Project (optional)').locator('option:checked')).toHaveText(label);
  const electrics = page.getByRole('listitem').filter({ hasText: 'Electrics (synthetic)' });
  await expect(electrics).toContainText(`Project: ${label}`);
});
