import { expect, test } from './fixtures';
import { expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// BC17, ADR 0088: a synthetic renovation in Flanders. The premium sheet of the invoice names what
// is missing; typing it clears the warning, and the sheet kept as issued never changes.

test.use({ freshDataPerTest: true });

test('an administrator makes a premium sheet for an invoice', async ({ page, baseURL }) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const invoice = await page.evaluate(async (tag) => {
    const send = async (method: string, path: string, body: unknown): Promise<unknown> => {
      const response = await fetch(`/api/v1${path}`, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok)
        throw new Error(`${method} ${path}: ${String(response.status)} ${await response.text()}`);
      return response.json();
    };
    const { id: projectId } = (await send('POST', '/projects', {
      label: `Renovation ${tag} (demo)`,
    })) as { id: string };
    const site = (await send('POST', '/worksites', {
      label: `Renovated house ${tag} (demo)`,
      address: '3 Site Lane, 9999 Exampletown',
      projectId,
    })) as { id: string; version: number };
    await send('PATCH', `/worksites/${site.id}`, { version: site.version, region: 'flanders' });
    const settings = (await (await fetch('/api/v1/invoices')).json()) as {
      settings: { version: number } | null;
    };
    await send('PUT', '/invoice-settings', {
      version: settings.settings?.version ?? null,
      sellerName: 'Flie Demo Builders',
      sellerAddress: '1 Example Street',
    });
    const taxCodeId = crypto.randomUUID();
    await send('POST', '/tax-codes', { id: taxCodeId, label: `R ${tag}`, rateBasisPoints: 600 });
    const id = crypto.randomUUID();
    await send('POST', '/invoices', { id, projectId, billToName: 'Example Client (demo)' });
    const line = (version: number, description: string, unitPriceCents: number) =>
      send('POST', `/invoices/${id}/lines`, {
        id: crypto.randomUUID(),
        version,
        kind: 'other',
        description,
        quantityThousandths: 1000,
        unit: 'lump-sum',
        unitPriceCents,
        taxCodeId,
      }) as Promise<{ invoice: { version: number } }>;
    const first = await line(1, 'Insulate the outer wall', 600_000);
    const second = await line(first.invoice.version, 'New fuse box', 45_000);
    await send('POST', `/invoices/${id}/issue`, { version: second.invoice.version });
    return id;
  }, tag);

  await page.goto(`/invoices/${invoice}`);
  await page.getByRole('link', { name: 'Renovation premium sheet' }).click();
  await expect(page.getByRole('heading', { name: 'Renovation premium sheet' })).toBeVisible();
  const advice = page.getByRole('region', { name: 'What to look at' });
  const wall = page.getByRole('group', { name: /Insulate the outer wall/ });
  await page.getByLabel('When does the customer apply?').selectOption('from-march-2026');
  await page.getByLabel('Is the invoice in the name of the person').selectOption('yes');
  await page.getByLabel('Works done on').fill('2026-11-20');
  await wall.getByLabel('Premium category').selectOption('wall-outside');
  await wall.getByLabel('Kind of insulation').selectOption('mineral');
  await wall.getByLabel('Brand').fill('Example wool');
  await wall.getByLabel('Type', { exact: true }).fill('W14');
  await wall.getByLabel('Area placed').fill('60');
  await wall.getByLabel('Total thickness').fill('14');
  await wall.getByLabel('Cost of the material').fill('2500');
  await wall.getByLabel('Cost of placing it').fill('3500');
  await expect(advice).toContainText(
    'Insulate the outer wall: still missing for the premium sheet: Rd or R value (m²K/W).',
  );
  await wall.getByLabel('Rd or R value').fill('3.9');
  await expect(advice).not.toContainText('Rd or R value');

  const fuses = page.getByRole('group', { name: /New fuse box/ });
  await fuses.getByLabel('Premium category').selectOption('electrical');
  await expect(advice).toContainText('Date of the electrical inspection attestation');
  await expect(advice).toContainText('add up to €450.00 excluding VAT');
  await page.getByRole('button', { name: 'Save sheet' }).click();
  await expect(page.getByText('Sheet saved.')).toBeVisible();
  await expectNoAxeViolations(page);

  await page.getByRole('button', { name: 'Keep as issued' }).click();
  await expect(page.getByText('Kept as issued.', { exact: true })).toBeVisible();
  const kept = page.locator('[data-statement]');
  await kept.locator('summary').click();
  await expect(kept).toContainText('MVP-03-010326');

  // A later fact changes the sheet being filled in, never the one kept.
  await wall.getByLabel('Rd or R value').fill('2.5');
  await expect(advice).toContainText('is below 3');
  await page.getByRole('button', { name: 'Save sheet' }).click();
  await page.reload();
  await kept.locator('summary').click();
  await expect(kept).toContainText('3.9');
  await expect(kept).not.toContainText('is below 3');
  await expect(page.locator('[data-premium-draft]')).toContainText('is below 3');
  await expectNoAxeViolations(page);

  // ADR 0211: a recorded certificate number is offered once the company chose it, without the name
  // on the sheet.
  const certificate = `CERT ${String(Date.now())}`;
  await page.evaluate(async (reference) => {
    const { workers } = (await (await fetch('/api/v1/workers')).json()) as {
      workers: { id: string; displayName: string }[];
    };
    const saved = await fetch('/api/v1/safety-qualifications', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        workerId: workers.find(({ displayName }) => displayName.startsWith('Robin'))?.id,
        kind: 'other',
        label: 'Inner walls (demo)',
        reference,
        obtainedOn: '2025-01-06',
      }),
    });
    if (!saved.ok) throw new Error(await saved.text());
  }, certificate);
  await setCompanyChoices(baseURL, { premiumCertificates: true });
  await page.reload();
  await wall.getByLabel('Premium category').selectOption('wall-inside');
  await expect(wall.getByText('Pick a recorded certificate or type a number.')).toBeVisible();
  await expect(
    page.locator('#premium-certificates option').filter({ hasText: 'Inner walls (demo)' }).first(),
  ).toBeAttached();
  await wall.getByLabel('Certificate of competence number').fill(certificate);
  await expect(page.locator('[data-premium-draft]')).toContainText(certificate);
  await expect(page.locator('[data-premium-draft]')).not.toContainText('Robin');
  await expectNoAxeViolations(page);
  await setCompanyChoices(baseURL, { premiumCertificates: false });

  await signInAs(page, /Robin Worker/);
  const status = await page.evaluate(
    async (id) => (await fetch(`/api/v1/invoices/${id}/premium-sheet`)).status,
    invoice,
  );
  expect(status).toBe(404);
});
