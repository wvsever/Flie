import { expect, test } from './fixtures';
import { asAdmin, collectProblems, expectNoAxeViolations, signInAs } from './support';

// ADR 0190. The test server has no mail provider, so the letter's own requests are answered here;
// backend/test/worker/letter-mails-api.test.ts holds the server's side. Everything is invented.
test('an administrator e-mails the invitation to look at the street', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/choices');
  const cards = ['Street and neighbours before the work', 'Letters by e-mail'].map((name) =>
    page.getByRole('region', { name }),
  );
  for (const card of cards) await card.getByRole('radio', { name: /^Yes/ }).first().check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  for (const card of cards) await expect(card.locator('[data-changed]')).toContainText('Alex');

  const site = '/sites/8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01/condition';
  await page.goto(site);
  await page.getByRole('button', { name: 'Invitation for a visit' }).click();
  await expect(page.getByText('has no e-mail service')).toBeVisible();

  const mails: Record<string, unknown>[] = [];
  await page.route('**/api/v1/letter-mails**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON() as Record<string, unknown>;
      const mail = { ...body, state: 'sent', failure: null, createdAt: new Date().toISOString() };
      mails.push(mail);
      return route.fulfill({ status: 201, json: { mail, replayed: false } });
    }
    // Both letters stand on one page, and each lists its own.
    const kind = new URL(route.request().url()).searchParams.get('kind');
    return route.fulfill({
      json: {
        enabled: true,
        from: 'office@example.invalid',
        suggested: null,
        mails: mails.filter((mail) => mail['kind'] === kind),
      },
    });
  });
  await page.goto(site);
  await page.getByRole('button', { name: 'Invitation for a visit' }).click();
  await page.getByRole('button', { name: 'Send by e-mail' }).click();
  await page.getByLabel('E-mail address').fill('neighbour@example.invalid');
  await page.getByLabel('Copy to').fill('architect@example.invalid');
  await expect(page.getByRole('button', { name: 'Send…' })).toBeDisabled();
  await page.getByLabel('Text', { exact: true }).fill('We come by on Monday at 10:00.');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Send…' }).click();
  await expect(
    page.getByText(
      'Send this letter to neighbour@example.invalid, with a copy to architect@example.invalid?',
    ),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(page.locator('[data-letter]')).toContainText('neighbour@example.invalid');
  await expectNoAxeViolations(page);
  expect(mails).toMatchObject([{ kind: 'street-invitation', copyTo: 'architect@example.invalid' }]);

  // The notice of access goes to the client, whose right it is, and never to the neighbour.
  mails.length = 0;
  await page.getByRole('button', { name: 'New access notice' }).click();
  await page.getByLabel('Neighbour’s address (no name)').fill('Example Street 3');
  await page.getByLabel('What the access is needed for').fill('Scaffolding (demo)');
  await page.getByLabel('From', { exact: true }).fill('2027-02-01');
  await page.getByLabel('To', { exact: true }).fill('2027-02-05');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const notice = page.locator('[data-access]', { hasText: 'Example Street 3' });
  await notice.getByRole('button', { name: 'Letter' }).click();
  await page.getByRole('button', { name: 'E-mail it to your client' }).click();
  await expect(page.getByLabel('Text', { exact: true })).toHaveValue(
    /sign it and send it to your neighbour yourself[^]*Example Street 3[^]*Scaffolding \(demo\)/,
  );
  await page.getByLabel('E-mail address').fill('client@example.invalid');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Send…' }).click();
  await page.getByRole('button', { name: 'Yes, send it' }).click();
  // The invitation above still lists its own letter.
  await expect(page.locator('[data-letter]', { hasText: 'client@example.invalid' })).toHaveCount(1);
  expect(mails).toMatchObject([{ kind: 'access-notice' }]);
  expect(problems).toEqual([]);
});

// BC13: the order goes to the supplier from the Purchases page, without its prices.
test('an administrator e-mails an order to the supplier', async ({ page }) => {
  const problems = collectProblems(page);
  const supplier = `Supplies ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  const mails: Record<string, unknown>[] = [];
  await page.route('**/api/v1/letter-mails**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON() as Record<string, unknown>;
      const mail = { ...body, state: 'sent', failure: null, createdAt: new Date().toISOString() };
      mails.push(mail);
      return route.fulfill({ status: 201, json: { mail, replayed: false } });
    }
    return route.fulfill({
      json: { enabled: true, from: 'office@example.invalid', suggested: null, mails },
    });
  });
  await page.goto('/purchases');
  await page.getByRole('button', { name: 'New order' }).click();
  const form = page.getByRole('region', { name: 'Order without a request' });
  await form.getByLabel('Site', { exact: true }).selectOption({ label: 'Harbour Lane 12 (demo)' });
  await form.getByLabel('Supplier', { exact: true }).fill(supplier);
  await form.getByLabel('Item').fill('Plasterboard (demo)');
  await form.getByLabel('Quantity').fill('10');
  await form.getByLabel(/Price per unit/).fill('12,50');
  await form.getByRole('button', { name: 'Save order' }).click();
  const order = page
    .getByRole('region', { name: 'Orders', exact: true })
    .getByRole('listitem')
    .filter({ hasText: supplier });
  await order.getByRole('button', { name: 'E-mail to the supplier' }).click();
  await order.getByRole('button', { name: 'Send by e-mail' }).click();
  const text = order.getByLabel('Text', { exact: true });
  await expect(text).toHaveValue(/Harbour Lane 12 \(demo\)[^]*10 pieces · Plasterboard \(demo\)/);
  await expect(text).not.toHaveValue(/12[.,]50/);
  await order.getByLabel('E-mail address').fill('orders@example.invalid');
  await expectNoAxeViolations(page);
  await order.getByRole('button', { name: 'Send…' }).click();
  await order.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(order.locator('[data-letter]')).toContainText('orders@example.invalid');
  expect(mails).toMatchObject([{ kind: 'purchase-order' }]);
  expect(problems).toEqual([]);
});

// BC19: a subcontractor gets its own open snags on one site, and no other company's.
test('an administrator e-mails a subcontractor its snags', async ({ page }) => {
  const problems = collectProblems(page);
  const stamp = String(Date.now());
  await signInAs(page, /Alex Admin/);
  const recorded = await page.evaluate(
    async ({ snags }) => {
      const answers: number[] = [];
      for (const [location, responsibleEmployerId] of snags) {
        const response = await fetch(
          '/api/v1/worksites/8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01/snags',
          {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              id: crypto.randomUUID(),
              location,
              description: 'To put right (demo)',
              responsibleEmployerId,
            }),
          },
        );
        answers.push(response.status);
      }
      return answers;
    },
    {
      snags: [
        [`Chimney ${stamp}`, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02'],
        [`Skirting ${stamp}`, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01'],
      ],
    },
  );
  expect(recorded).toEqual([201, 201]);
  const mails: Record<string, unknown>[] = [];
  await page.route('**/api/v1/letter-mails**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON() as Record<string, unknown>;
      const mail = { ...body, state: 'sent', failure: null, createdAt: new Date().toISOString() };
      mails.push(mail);
      return route.fulfill({ status: 201, json: { mail, replayed: false } });
    }
    return route.fulfill({
      json: { enabled: true, from: 'office@example.invalid', suggested: null, mails },
    });
  });
  await page.goto('/sites/8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01');
  const list = page.locator('flie-site-snags');
  await list
    .getByLabel('Print or e-mail for')
    .selectOption({ value: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02' });
  await list.getByRole('button', { name: /^E-mail to Example Roofing/ }).click();
  await list.getByRole('button', { name: 'Send by e-mail' }).click();
  const text = list.getByLabel('Text', { exact: true });
  await expect(text).toHaveValue(new RegExp(`Chimney ${stamp}: To put right`));
  await expect(text).not.toHaveValue(new RegExp(`Skirting ${stamp}`));
  await list.getByLabel('E-mail address').fill('roofer@example.invalid');
  await expectNoAxeViolations(page);
  await list.getByRole('button', { name: 'Send…' }).click();
  await list.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(list.locator('[data-letter]')).toContainText('roofer@example.invalid');
  expect(mails).toMatchObject([
    { kind: 'snag-list', companyId: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02' },
  ]);
  expect(problems).toEqual([]);
});

// BC69, ADR 0190: the quotation itself to the customer; the provider is mocked.
test('the office e-mails a quotation to the customer', async ({ page, baseURL }) => {
  const problems = collectProblems(page);
  const id = crypto.randomUUID();
  const revision = crypto.randomUUID();
  const title = `Terrace ${id.slice(0, 8)}`;
  await asAdmin(baseURL, async (api, headers) => {
    const taxCodeId = crypto.randomUUID();
    const send = async (method: 'POST' | 'PUT', path: string, data: unknown): Promise<void> => {
      const response = await api.fetch(`/api/v1${path}`, { method, headers, data });
      expect(response.ok(), `${path}: ${await response.text()}`).toBe(true);
    };
    await send('POST', '/tax-codes', {
      id: taxCodeId,
      label: `Mail ${id.slice(0, 8)}`,
      rateBasisPoints: 2100,
    });
    await send('POST', '/quotations', {
      id,
      revisionId: revision,
      projectId: '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01',
      title,
    });
    await send('PUT', `/quotation-revisions/${revision}`, {
      version: 1,
      title,
      lines: [
        {
          id: crypto.randomUUID(),
          kind: 'other',
          description: 'Paving (demo)',
          quantityThousandths: 4000,
          unit: 'square-metre',
          unitPriceCents: 5000,
          unitCostCents: 3000,
          taxCodeId,
        },
      ],
    });
    await send('PUT', `/quotation-revisions/${revision}/state`, { version: 2, state: 'in-review' });
  });
  const mails: Record<string, unknown>[] = [];
  await page.route('**/api/v1/letter-mails**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON() as Record<string, unknown>;
      const mail = { ...body, state: 'sent', failure: null, createdAt: new Date().toISOString() };
      mails.push(mail);
      return route.fulfill({ status: 201, json: { mail, replayed: false } });
    }
    return route.fulfill({
      json: { enabled: true, from: 'office@example.invalid', suggested: null, mails },
    });
  });
  await signInAs(page, /Alex Admin/);
  await page.goto(`/quotations/${id}`);
  await page.getByRole('button', { name: 'E-mail to the customer' }).click();
  await page.getByRole('button', { name: 'Send by e-mail' }).click();
  const text = page.getByLabel('Text', { exact: true });
  await expect(text).toHaveValue(/Paving \(demo\): 4 m²/);
  await page.getByLabel('E-mail address').fill('ann@example.invalid');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Send…' }).click();
  await page.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(page.locator('[data-letter]')).toContainText('ann@example.invalid');
  expect(mails).toMatchObject([{ kind: 'quotation', subjectId: revision }]);
  expect(problems).toEqual([]);
});

// BC19, ADR 0190: one e-mail with a subcontractor's open snags on every site; the provider is mocked.
test('the office e-mails a subcontractor its open snags on all sites at once', async ({
  page,
  baseURL,
}) => {
  const problems = collectProblems(page);
  const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
  const stamp = crypto.randomUUID().slice(0, 8);
  await asAdmin(baseURL, async (api, headers) => {
    for (const [site, place] of [
      ['8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', 'Chimney'],
      ['8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02', 'Gutter'],
    ] as const) {
      const response = await api.post(`/api/v1/worksites/${site}/snags`, {
        headers,
        data: {
          id: crypto.randomUUID(),
          location: `${place} ${stamp}`,
          description: 'To put right (demo)',
          responsibleEmployerId: ROOFING,
        },
      });
      expect(response.status()).toBe(201);
    }
  });
  const mails: Record<string, unknown>[] = [];
  await page.route('**/api/v1/letter-mails**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON() as Record<string, unknown>;
      const mail = { ...body, state: 'sent', failure: null, createdAt: new Date().toISOString() };
      mails.push(mail);
      return route.fulfill({ status: 201, json: { mail, replayed: false } });
    }
    return route.fulfill({
      json: { enabled: true, from: 'office@example.invalid', suggested: null, mails },
    });
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/open-snags');
  await page.getByLabel('To be fixed by').selectOption(ROOFING);
  await page.getByRole('button', { name: /^E-mail to Example Roofing/ }).click();
  await page.getByRole('button', { name: 'Send by e-mail' }).click();
  const text = page.getByLabel('Text', { exact: true });
  await expect(text).toHaveValue(new RegExp(`Chimney ${stamp}[^]*Gutter ${stamp}`));
  await page.getByLabel('E-mail address').fill('roofer@example.invalid');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Send…' }).click();
  await page.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(page.locator('[data-letter]')).toContainText('roofer@example.invalid');
  expect(mails).toMatchObject([{ kind: 'company-snags', subjectId: ROOFING }]);
  expect(mails[0]).not.toHaveProperty('companyId');
  expect(problems).toEqual([]);
});
