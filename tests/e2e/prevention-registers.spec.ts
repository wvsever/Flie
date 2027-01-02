import { expect, test, type Page } from './fixtures';
import {
  asAdmin,
  belgianDay,
  collectProblems,
  expectNoAxeViolations,
  setCompanyChoices,
  signInAs,
} from './support';

// BC94, BC102, BC107, BC108 and BC110 (ADRs 0234 to 0238). Every person, site and amount is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test.use({ freshDataPerTest: true });

/** Adds an order at Harbour Lane planned today, through the page's own session. */
async function addOrder(page: Page, title: string): Promise<string> {
  const id = crypto.randomUUID();
  const status = await page.evaluate(
    async ({ site, body }) =>
      (
        await fetch(`/api/v1/worksites/${site}/work-orders`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        })
      ).status,
    { site: HARBOUR, body: { id, title, plannedOn: belgianDay() } },
  );
  expect(status).toBe(201);
  return id;
}

test('the office checks the prevention service’s bill and prints its formal notice', async ({
  page,
  baseURL,
}) => {
  const problems = collectProblems(page);
  const number = `SYNTH-${crypto.randomUUID().slice(0, 8)}`;
  await asAdmin(baseURL, async (api, headers) => {
    const response = await api.post('/api/v1/supplier-invoices', {
      headers,
      data: {
        id: crypto.randomUUID(),
        kind: 'invoice',
        companyNumber: '0876543270',
        supplierName: 'Prevention Example (synthetic)',
        number,
        issuedOn: belgianDay(-20),
        dueOn: null,
        netCents: 999_900,
        vatCents: 0,
        projectId: null,
      },
    });
    expect(response.ok()).toBe(true);
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/prevention');
  await page.getByRole('link', { name: "The prevention service's bill" }).click();
  await page.getByLabel('Year', { exact: true }).fill(belgianDay().slice(0, 4));
  await page.getByLabel('Rate per worker for a full year (€)').fill('120,00');
  await page.getByRole('button', { name: 'Take the amount from supplier invoices' }).click();
  await page.getByLabel('Supplier', { exact: true }).selectOption('prevention example (synthetic)');
  await page.getByRole('checkbox', { name: number }).check();
  await page.getByRole('button', { name: 'Fill in €9,999.00' }).click();
  await expect(page.getByLabel('Fixed amount billed, without VAT (€)')).toHaveValue('9999.00');
  await expect(page.getByLabel('Invoice number')).toHaveValue(number);
  await expectNoAxeViolations(page);
  await page.getByLabel('Rate group (1 to 5)').fill('5');
  await page.getByLabel('Last visit of the service').fill(belgianDay(-760));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText(/more than expected/)).toBeVisible();
  await page.getByLabel('Help with the risk analysis').check();
  await expect(
    page.getByRole('article', { name: 'Formal notice to the prevention service' }),
  ).toContainText('Help with the risk analysis');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/prevention-service.png', fullPage: true });
  // More than 24 months ago, so the Overview names it.
  await page.goto('/');
  await page.getByRole('link', { name: /external prevention service has to visit/ }).click();
  await expect(page.getByText('By the Code a visit was due by')).toBeVisible();
  expect(problems).toEqual([]);
});

test('the office prints the yearly notice about the company doctor', async ({ page, baseURL }) => {
  await setCompanyChoices(baseURL, { preventionContacts: true });
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/prevention-notice');
  await page.getByLabel('Who is it').selectOption({ label: 'Occupational physician' });
  await page.getByLabel('Name', { exact: true }).fill('Dr Example (demo)');
  await page.getByLabel('Phone', { exact: true }).fill('0000 00 00 02');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('[data-contact]')).toContainText('Dr Example (demo)');
  await expect(page.locator('[data-state]')).toContainText('Not printed yet.');
  await expect(page.locator('[data-sheet]')).toContainText('Dr Example (demo)');
  await page.getByRole('button', { name: 'I printed it today' }).click();
  await expect(page.locator('[data-printed]')).toHaveCount(1);
  await expect(page.locator('[data-state]')).toContainText('Due again by');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/prevention-notice.png', fullPage: true });
  // The same text as a crew message, without the contacts.
  await page.getByRole('checkbox', { name: 'French' }).check();
  await page.getByLabel('Site', { exact: true }).selectOption('Harbour Lane 12 (demo)');
  await page.getByRole('link', { name: 'Start the yearly reminder' }).click();
  const message = page.getByRole('region', { name: 'Crew messages' });
  await expect(message.getByLabel('Message', { exact: true })).toHaveValue(
    /You can go to the company doctor yourself/,
  );
  await expect(message.getByLabel('Message in French')).toHaveValue(/médecin du travail/);
  await message.getByRole('button', { name: 'Send to the crew' }).click();
  await expect(message.getByRole('status')).toContainText('Sent to');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});

test('the office keeps the work rules up to date', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/work-rules');
  await page.getByRole('link', { name: 'Keep the work rules up to date' }).click();
  await page.getByRole('button', { name: 'I looked at the whole text today' }).click();
  await expect(page.locator('[data-review]')).toContainText('was last looked at on');
  await page.getByLabel('What changes').fill('Working hours (demo)');
  await page.getByLabel('Posted on').fill(belgianDay(-1));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('[data-change]')).toContainText('Working hours (demo)');
  await expect(page.locator('[data-remarks-days]')).toContainText('Working hours (demo)');
  await page
    .locator('[data-site]')
    .first()
    .getByRole('button', { name: /^A copy lies on/ })
    .click();
  await expect(page.locator('[data-site]').first()).toContainText('Copy placed on');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/work-rules-text.png', fullPage: true });
  expect(problems).toEqual([]);
});

test('the check asks who supervises until somebody from the list is named', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { competentPersons: true });
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  const id = await addOrder(page, 'Take down a wall (demo)');
  await page.goto(`/sites/${HARBOUR}`);
  await page.goto(`/work-orders/${id}/risks`);
  const demolition = page.locator('[data-risk="demolition"]');
  await demolition.getByLabel('This order contains this work').check();
  await demolition.getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/work-order-risks.png', fullPage: true });
  await page.goto('/plan#ready-today');
  const question = page.locator('#ready li').filter({ hasText: 'Who supervises?' });
  await expect(question).toContainText('Dangerous demolition');
  await question.getByRole('link', { name: 'Open risky work' }).click();
  await demolition.getByLabel('A subcontractor does it and their own person sees to it').check();
  await demolition.getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await page.goto('/plan#ready-today');
  await expect(page.locator('#ready [role="status"]')).toBeVisible();
  await expect(question).toHaveCount(0);

  await page.goto('/settings/competent-persons');
  await page.getByLabel('Worker', { exact: true }).selectOption({ index: 1 });
  await page.getByLabel('Dangerous demolition').check();
  await page.getByLabel('Why (optional)').fill('Ten years of demolition (demo)');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('[data-competent]')).toContainText('Ten years of demolition (demo)');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/competent-persons.png', fullPage: true });
  expect(problems).toEqual([]);
});

test('a supervisor records a scaffold inspection without a signal, and it arrives once', async ({
  browser,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { competentPersons: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  const problems = collectProblems(page);
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  await page.getByRole('link', { name: 'Scaffold inspections' }).click();
  await expect(page.locator('[data-state="never"]')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Do not use' })).toBeDisabled();
  await context.setOffline(true);
  await page.getByLabel('What you saw').fill('Toe board loose (demo)');
  await page.getByRole('button', { name: 'Do not use' }).click();
  const line = page.locator('[data-inspection]').filter({ hasText: 'Toe board loose (demo)' });
  await expect(line).toContainText('waiting to be sent');
  await context.setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(line).not.toContainText('waiting to be sent', { timeout: 30_000 });
  await page.reload();
  await expect(line).toHaveCount(1);
  await expect(page.locator('[data-state="do-not-use"]')).toBeVisible();
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/scaffold-inspections.png', fullPage: true });
  expect(problems.filter((one) => !one.includes('ERR_INTERNET_DISCONNECTED'))).toEqual([]);
  await context.close();
});

test('the office prints the dust note and records who had the instruction', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/prevention');
  await page.getByRole('link', { name: 'Dust from stone, wood and diesel' }).click();
  await expect(page.getByText('Nothing chosen yet.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'The note for each worker' })).toHaveCount(0);
  await page.getByLabel('Working wet').selectOption({ label: 'Yes' });
  await page.getByLabel('Mask', { exact: true }).selectOption({ label: 'FFP3' });
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('[data-dust="quartz"]')).toContainText(
    'No date recorded for the risk analysis.',
  );
  const note = page.getByRole('article', { name: 'The note for each worker' });
  await expect(note).toContainText('Wear this mask: FFP3');
  await page.getByRole('radio', { name: 'French' }).check();
  await expect(note).toContainText('Portez ce masque : FFP3');
  const person = page.locator('[data-person]').first();
  await expect(person).toContainText('no dust instruction recorded');
  await person.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Record the instruction' }).click();
  await expect(person).toContainText('last dust instruction recorded on');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/dust-work.png', fullPage: true });

  const id = await addOrder(page, 'Saw a concrete floor (demo)');
  await page.goto(`/work-orders/${id}/risks`);
  const dust = page.locator('[data-risk="dust"]');
  await dust.getByLabel('This order contains this work').check();
  await dust.getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await expect(page.locator('[data-risk="demolition"]')).toHaveCount(0);
  expect(problems).toEqual([]);
});
