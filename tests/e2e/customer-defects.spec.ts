import { expect, test } from './fixtures';
import {
  FIRST_SCREEN_TIMEOUT_MS,
  collectProblems,
  expectNoAxeViolations,
  setCompanyChoices,
  signInAs,
} from './support';

// BC64, ADR 0193: a customer reports a defect, the office handles it, and the customer sees how far
// it is without the office's notes. Synthetic data only; nothing is sent.
test('a customer reports a defect and follows it', async ({ browser, baseURL }, info) => {
  const tag = `${info.project.name} ${String(Date.now())} (demo)`;
  await setCompanyChoices(baseURL, {
    afterSales: true,
    customerDefects: true,
    customerDefectPhotos: true,
  });
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  const customerId = await admin.evaluate(async (name) => {
    const send = async (path: string, body: unknown): Promise<unknown> => {
      const response = await fetch(`/api/v1${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${path}: ${await response.text()}`);
      return response.json();
    };
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format();
    const project = (await send('/projects', { label: `House ${name}` })) as { id: string };
    await send('/worksites', {
      label: `Site ${name}`,
      address: '1 Example Street',
      timezone: 'Europe/Brussels',
      projectId: project.id,
    });
    const id = crypto.randomUUID();
    await send('/customers', { id, displayName: `Dana ${name}`, email: 'home@example.invalid' });
    await send(`/customers/${id}/projects`, {
      id: crypto.randomUUID(),
      projectId: project.id,
      startsOn: today,
      endsOn: null,
    });
    return id;
  }, tag);

  const customerContext = await browser.newContext();
  const customer = await customerContext.newPage();
  const customerProblems = collectProblems(customer);
  await customer.goto('/sign-in');
  await customer.evaluate(
    (id) =>
      fetch('/api/v1/dev/customer-sign-in', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ customerId: id }),
      }),
    customerId,
  );
  await customer.goto('/customer');
  const card = customer.getByRole('region', { name: 'Report a defect' });
  await expect(card).toBeVisible({ timeout: FIRST_SCREEN_TIMEOUT_MS });
  await card.getByLabel(/^What is wrong\?/).fill(`Water under the sink ${tag}`);
  await expectNoAxeViolations(customer);
  await card.getByRole('button', { name: 'Send to the office' }).click();
  await expect(customer.getByText('The office has your report.')).toBeVisible();
  await expect(card.getByRole('listitem')).toContainText('received');
  await expect(card.getByLabel(/^What is wrong\?/)).toHaveValue('');
  // A picture made in the page, so nothing real is uploaded.
  const png = await customer.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 8;
    canvas.getContext('2d')?.fillRect(0, 0, 8, 8);
    return canvas.toDataURL('image/png').split(',')[1] ?? '';
  });
  await card.getByLabel('Add photo').setInputFiles({
    name: 'demo.png',
    mimeType: 'image/png',
    buffer: Buffer.from(png, 'base64'),
  });
  await expect(card.getByRole('listitem')).toContainText('photos sent: 1');
  await expect(customer.getByText('The office has your photo.')).toBeVisible();
  await expectNoAxeViolations(customer);

  await admin.goto('/after-sales');
  const row = admin.getByRole('listitem').filter({ hasText: `Water under the sink ${tag}` });
  await expect(row).toContainText(`reported by customer Dana ${tag}`);
  await row.getByRole('link').click();
  const photo = admin.getByRole('img', { name: 'Photo 1' });
  await expect(photo).toBeVisible();
  await expect
    .poll(() => photo.evaluate((image) => (image as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await expect(admin.getByText('from the customer')).toBeVisible();
  await expectNoAxeViolations(admin);
  await admin.getByLabel('State', { exact: true }).selectOption('planned');
  await admin.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(admin.getByRole('status')).toBeVisible();

  await customer.reload();
  await expect(card.getByRole('listitem')).toContainText('is working on it');
  expect(
    await customer.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  expect(adminProblems).toEqual([]);
  expect(customerProblems).toEqual([]);
  await customerContext.close();
  await adminContext.close();
});
