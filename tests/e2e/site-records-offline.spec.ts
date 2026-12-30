import type { APIRequestContext } from '@playwright/test';
import { expect, test, type Page } from './fixtures';
import {
  asAdmin,
  expectNoAxeViolations,
  setCompanyChoices,
  setWorkerScreens,
  signInAs,
} from './support';

// ADR 0175 and 0176: what a site can still record without a signal, with the app closed and
// opened again in between: the diary (BC7), a load of waste with its receipt (BC52), the safety
// sheets (BC49), and a technician's visit and repair (BC57, BC64).
test.use({ serviceWorkers: 'allow' });

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const PDF = Buffer.from('%PDF-1.4\n% synthetic safety data sheet\n%%EOF\n');
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Brussels' });

/** One change by the office, which must be accepted. */
async function office(
  api: APIRequestContext,
  headers: Record<string, string>,
  method: 'POST' | 'PUT',
  path: string,
  data: object = {},
): Promise<void> {
  const answer = await api.fetch(`/api/v1${path}`, { method, headers, data });
  expect(answer.ok(), `${path}: ${await answer.text()}`).toBe(true);
}

/** The app is kept by the service worker, so it opens without a signal from now on. */
async function kept(page: Page): Promise<void> {
  await page.evaluate(async () => navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
}
const signalBack = async (page: Page): Promise<void> => {
  await page.context().setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
};

test('a supervisor records a toolbox talk without a signal, with the app closed in between', async ({
  page,
  context,
}) => {
  const talk = `Trenches ${String(Date.now())} (demo)`;
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/sites');
  await expect(page.getByText('Harbour Lane 12 (demo)').first()).toBeVisible();
  await page.goto(`/sites/${HARBOUR}`);
  const card = page.getByRole('region', { name: 'Risk assessments and toolbox talks' });
  await expect(card).toBeVisible();
  await kept(page);
  await expect(card).toBeVisible();

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText('Below is what you can still record')).toBeVisible();
  await card.getByText('Record a toolbox talk').click();
  await card.getByLabel('Subject').fill(talk);
  await card.getByRole('button', { name: 'Record', exact: true }).click();
  await expect(card.getByRole('status')).toContainText('Kept on this phone.');
  const line = card.getByRole('listitem').filter({ hasText: talk });
  await expect(line).toContainText('waiting to be sent');
  await expectNoAxeViolations(page);
  await page.reload();
  await expect(line).toContainText('waiting to be sent');

  await signalBack(page);
  await expect(line).not.toContainText('waiting to be sent', { timeout: 30_000 });
  await page.reload();
  await expect(line).toHaveCount(1);
});

test('a driver enters a trip without a signal, with the app closed in between', async ({
  page,
  context,
  baseURL,
}) => {
  const label = `Van ${String(Date.now()).slice(-6)} (demo)`;
  await setWorkerScreens(baseURL, true);
  await asAdmin(baseURL, async (api, headers) => {
    const added = await api.post('/api/v1/vehicles', { headers, data: { label, unit: 'km' } });
    expect(added.ok(), await added.text()).toBe(true);
    const vehicle = (await added.json()) as { id: string };
    await office(api, headers, 'POST', `/vehicles/${vehicle.id}/assignments`, {
      workerId: ROBIN,
      startsOn: today,
    });
  });
  await signInAs(page, /Robin Worker/);
  const card = page.getByRole('region', { name: 'Mileage' });
  await expect(card).toBeVisible();
  await kept(page);
  await expect(card).toBeVisible();

  await context.setOffline(true);
  await page.reload();
  await card.getByRole('button', { name: 'Enter a trip' }).click();
  // Another test may have left Robin another van: choose this one.
  const choose = card.getByLabel('Vehicle');
  if ((await choose.count()) > 0) await choose.selectOption({ label });
  await card.getByLabel('Odometer at start (km)').fill('1000');
  await card.getByLabel('Odometer at end (km)').fill('1042');
  await card.getByRole('button', { name: 'Record trip' }).click();
  await expect(card.getByRole('status')).toContainText('Kept on this phone.');
  const waiting = card.locator('[data-waiting]').filter({ hasText: label });
  await expect(waiting).toContainText('42 km');
  await expectNoAxeViolations(page);
  await page.reload();
  await expect(waiting).toContainText('42 km');

  await signalBack(page);
  await expect(waiting).toHaveCount(0, { timeout: 30_000 });
  await card.getByRole('link', { name: 'My trips' }).click();
  await expect(page.getByRole('listitem').filter({ hasText: label })).toContainText('42 km');
});

test('a supervisor writes the diary and records waste with its receipt without a signal', async ({
  page,
  context,
  baseURL,
}) => {
  const note = `Roof closed (${String(Date.now())})`;
  await setCompanyChoices(baseURL, { wasteRegister: true });
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/sites');
  await expect(page.getByText('Harbour Lane 12 (demo)').first()).toBeVisible();
  await page.goto(`/sites/${HARBOUR}`);
  const waste = page.getByRole('region', { name: 'Waste removals' });
  await expect(waste).toBeVisible();
  await kept(page);
  await expect(waste).toBeVisible();

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText('Below is what you can still record')).toBeVisible();
  await waste.getByText('Record a removal').click();
  await waste.getByLabel('Kind of waste').selectOption({ label: 'Rubble' });
  await waste.getByLabel('Weight in kilograms').fill('1250');
  await waste.getByRole('button', { name: 'Record removal' }).click();
  const line = waste.locator('[data-removal]');
  await expect(line).toHaveCount(1);
  await expect(line).toContainText('waiting to be sent');
  await line
    .locator('input[type=file]')
    .setInputFiles({ name: 'receipt.png', mimeType: 'image/png', buffer: PNG });
  await expect(line.locator('[data-waiting-photo]')).toHaveCount(1);
  await expectNoAxeViolations(page);

  await page.getByRole('link', { name: 'Site diary' }).click();
  await expect(page.getByText('You can write the weather')).toBeVisible();
  await page.getByLabel('Weather', { exact: true }).selectOption('rain');
  await page.getByLabel('Note for the day').fill(note);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Kept on this phone.')).toBeVisible();
  await expectNoAxeViolations(page);

  // The app is closed and opened again, still without a signal.
  await page.reload();
  await expect(page.getByLabel('Note for the day')).toHaveValue(note);
  await signalBack(page);
  await expect(page.getByText('Kept on this phone.')).toHaveCount(0, { timeout: 30_000 });
  await page.reload();
  await expect(page.getByLabel('Note for the day')).toHaveValue(note);
  await expect(page.getByText('Last changed by Sam Supervisor (demo)')).toBeVisible();

  await page.goto(`/sites/${HARBOUR}`);
  await expect(line).toHaveCount(1);
  await expect(line).not.toContainText('waiting to be sent', { timeout: 30_000 });
  await expect(line.getByRole('link', { name: /photo/i })).toHaveCount(1, { timeout: 30_000 });
});

test('somebody else wrote the day meanwhile: the supervisor chooses which text stays', async ({
  page,
  context,
  baseURL,
}) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}/diary`);
  const day = page.getByLabel('Note for the day');
  await expect(day).toBeVisible();
  const shown = page.getByLabel('Day', { exact: true });
  const latest = await shown.inputValue();
  await page.getByRole('button', { name: /Day before/ }).click();
  // Today's note is empty too, so only the date tells that the page moved on. Read too early, it
  // would make the office write another day than the supervisor.
  await expect(shown).not.toHaveValue(latest);
  await expect(day).toHaveValue('');
  await expect(page.getByRole('region', { name: 'Work', exact: true })).toBeVisible();
  const date = await shown.inputValue();
  await context.setOffline(true);
  await day.fill('Written on site (synthetic)');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Kept on this phone.')).toBeVisible();
  await asAdmin(baseURL, (api, headers) =>
    office(api, headers, 'PUT', `/worksites/${HARBOUR}/diary`, {
      date,
      version: 0,
      weather: 'dry',
      note: 'Written by the office (synthetic)',
    }),
  );
  await signalBack(page);
  const refused = page.locator('[data-refused]');
  await expect(refused).toContainText('Written on site (synthetic)', { timeout: 30_000 });
  await expect(day).toHaveValue('Written by the office (synthetic)');
  await expectNoAxeViolations(page);
  await refused.getByRole('button', { name: 'Put my text in the form' }).click();
  await expect(day).toHaveValue('Written on site (synthetic)');
  await page.getByRole('button', { name: 'Save' }).click();
  // Exact: the refusal still on the page says "Your note was not saved."
  await expect(page.getByText('Saved.', { exact: true })).toBeVisible();
  await page.reload();
  await expect(day).toHaveValue('Written on site (synthetic)');
});

test('a worker opens a safety sheet, and a technician records a visit and a repair, without a signal', async ({
  page,
  context,
  baseURL,
}) => {
  const title = `Look at the boiler ${String(Date.now())} (demo)`;
  const [order, product, appliance, complaint] = Array.from({ length: 4 }, () =>
    crypto.randomUUID(),
  );
  await setCompanyChoices(baseURL, {
    maintenanceRegister: true,
    afterSales: true,
    workerServiceJobs: true,
    workerProductSheets: true,
  });
  await asAdmin(baseURL, async (api, headers) => {
    await office(api, headers, 'POST', '/hazardous-products', {
      id: product,
      name: 'Example glue (demo)',
      diisocyanates: 'no',
    });
    const sheet = await api.put(`/api/v1/hazardous-products/${String(product)}/sheet`, {
      headers: { ...headers, 'content-type': 'application/pdf' },
      data: PDF,
    });
    expect(sheet.ok(), await sheet.text()).toBe(true);
    await office(api, headers, 'PUT', `/worksites/${HARBOUR}/products/${String(product)}`);
    await office(api, headers, 'POST', `/worksites/${HARBOUR}/work-orders`, {
      id: order,
      title,
      plannedOn: today,
    });
    await office(api, headers, 'POST', `/work-orders/${String(order)}/actions`, {
      mutationId: crypto.randomUUID(),
      action: 'assign',
      version: 1,
      workerId: ROBIN,
    });
    await office(api, headers, 'POST', '/maintained-appliances', {
      id: appliance,
      worksiteId: HARBOUR,
      kind: 'boiler',
      label: 'Gas boiler (demo)',
      fuel: 'gas',
      powerWatts: 24_000,
    });
    await office(
      api,
      headers,
      'PUT',
      `/maintained-appliances/${String(appliance)}/work-orders/${String(order)}`,
    );
    await office(api, headers, 'POST', '/after-sales', {
      id: complaint,
      worksiteId: HARBOUR,
      reportedOn: today,
      reportedBy: 'Example Customer (synthetic)',
      description: 'The boiler loses water (synthetic)',
      basis: 'undecided',
      state: 'new',
      workOrderId: order,
    });
  });

  await signInAs(page, /Robin Worker/);
  await kept(page);
  const sheets = page.getByRole('region', { name: 'Safety data sheets for today' });
  await expect(sheets.locator('[data-kept]')).toHaveCount(1, { timeout: 15_000 });
  const mine = page.getByRole('listitem').filter({ hasText: title });
  await expect(mine.getByRole('link', { name: /Open the appliance or complaint/ })).toBeVisible();
  // The job is read ahead for a site without a signal.
  await page.waitForLoadState('networkidle');

  await context.setOffline(true);
  await page.reload();
  await expect(sheets).toContainText('No signal.');
  const download = page.waitForEvent('download');
  await sheets.getByRole('link', { name: /Example glue/ }).click();
  expect((await download).suggestedFilename()).toBe('Example glue (demo).pdf');
  await expectNoAxeViolations(page);

  await mine.getByRole('link', { name: /Open the appliance or complaint/ }).click();
  await expect(page.getByRole('heading', { name: 'Gas boiler (demo)' })).toBeVisible();
  await expect(page.getByText('The boiler loses water (synthetic)')).toBeVisible();
  await expect(page.getByText('Example Customer')).toHaveCount(0);
  const visit = page.getByRole('region', { name: 'Record this visit' });
  await visit.getByRole('button', { name: 'Record visit' }).click();
  await expect(page.locator('[data-visit]')).toContainText('waiting to be sent');
  const repair = page.getByRole('region', { name: 'What did you do?' });
  await repair
    .getByLabel('How did you leave it?')
    .selectOption({ label: 'Somebody must come back' });
  await repair.getByLabel('What you found and did').fill('Seal replaced (synthetic)');
  await repair.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('[data-repair]')).toContainText('waiting to be sent');
  await page
    .getByRole('region', { name: 'What is wrong' })
    .locator('input[type=file]')
    .first()
    .setInputFiles({ name: 'leak.png', mimeType: 'image/png', buffer: PNG });
  await expectNoAxeViolations(page);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);

  await page.reload();
  await expect(page.locator('[data-repair]')).toContainText('waiting to be sent');
  await signalBack(page);
  await expect(page.locator('[data-visit]')).not.toContainText('waiting', { timeout: 30_000 });
  await expect(page.locator('[data-repair]')).not.toContainText('waiting', { timeout: 30_000 });

  await expect
    .poll(
      () =>
        page.evaluate(async (id) => {
          const job = (await (await fetch(`/api/v1/work-orders/${id}/job`)).json()) as {
            appliance: { visits: unknown[] };
            complaint: { photos: unknown[]; repairs: unknown[] };
          };
          const { photos, repairs } = job.complaint;
          return [job.appliance.visits.length, repairs.length, photos.length];
        }, String(order)),
      { timeout: 30_000 },
    )
    .toEqual([1, 1, 1]);
});
