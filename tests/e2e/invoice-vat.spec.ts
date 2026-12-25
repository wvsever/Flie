import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC10 and BC17, ADRs 0165 and 0166: a synthetic renovation in Flanders, from a quotation line with
// product facts to an invoice with a confirmed VAT treatment and a premium sheet.

test('an administrator confirms a VAT treatment and takes premium facts from the quotation', async ({
  page,
}) => {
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
      label: `Old house ${tag} (demo)`,
    })) as { id: string };
    const site = (await send('POST', '/worksites', {
      label: `Old house ${tag} (demo)`,
      address: '3 Site Lane, 9999 Exampletown',
      projectId,
    })) as { id: string; version: number };
    await send('PATCH', `/worksites/${site.id}`, { version: site.version, region: 'flanders' });
    const normal = crypto.randomUUID();
    await send('POST', '/tax-codes', { id: normal, label: `N ${tag}`, rateBasisPoints: 2100 });
    await send('POST', '/tax-codes', {
      id: crypto.randomUUID(),
      label: `R ${tag}`,
      rateBasisPoints: 600,
    });
    const revisionId = crypto.randomUUID();
    await send('POST', '/quotations', {
      id: crypto.randomUUID(),
      revisionId,
      projectId,
      title: `Roof ${tag}`,
    });
    const quotationLineId = crypto.randomUUID();
    await send('PUT', `/quotation-revisions/${revisionId}`, {
      version: 1,
      title: `Roof ${tag}`,
      lines: [
        {
          id: quotationLineId,
          kind: 'material',
          description: 'Insulate the roof',
          quantityThousandths: 80_000,
          unit: 'square-metre',
          unitPriceCents: 6_000,
          unitCostCents: null,
          taxCodeId: normal,
          premium: { kind: 'roof-insulation', values: { brand: 'Example wool', rd: '4.5' } },
        },
      ],
    });
    await send('PUT', `/quotation-revisions/${revisionId}/state`, {
      version: 2,
      state: 'in-review',
    });
    await send('PUT', `/quotation-revisions/${revisionId}/state`, {
      version: 3,
      state: 'accepted',
    });
    const id = crypto.randomUUID();
    await send('POST', '/invoices', { id, projectId, billToName: 'Example Client (demo)' });
    await send('POST', `/invoices/${id}/lines`, {
      id: crypto.randomUUID(),
      version: 1,
      kind: 'fixed',
      quotationLineId,
      quotationRevision: 1,
      quantityThousandths: 60_000,
      taxCodeId: normal,
    });
    return id;
  }, tag);

  await page.goto(`/invoices/${invoice}`);
  const card = page.getByRole('region', { name: 'VAT treatment per line' });
  await expect(card.getByRole('button', { name: 'Confirm for all lines' })).toBeDisabled();
  await card.getByLabel('Who is the customer?').selectOption('end-user');
  await card.getByLabel('What is the work done on?').selectOption('existing-home');
  await card.getByLabel('Year in which the home was first occupied').fill('1974');
  await card.getByLabel('How is the home used after the work?').selectOption('private');
  await card.getByLabel('What work do the lines cover?').selectOption('works');
  await expect(card).toContainText('Suggested: 6%, home of at least ten years.');
  await expectNoAxeViolations(page);
  const line = card.getByRole('group', { name: /Insulate the roof/ });
  await line.getByLabel('Tax').selectOption({ label: `R ${tag}` });
  await card.getByRole('button', { name: 'Confirm for all lines' }).click();
  await expect(page.getByText('VAT treatment confirmed.')).toBeVisible();
  await expect(card).toContainText('6%, home of at least ten years, confirmed on');

  await page.getByRole('link', { name: 'Renovation premium sheet' }).click();
  await expect(page.getByText('The product facts come from the quotation.')).toBeVisible();
  const roof = page.getByRole('group', { name: /Insulate the roof/ });
  await expect(roof.getByLabel('Premium category')).toHaveValue('roof-insulation');
  await expect(roof.getByLabel('Brand')).toHaveValue('Example wool');
  // 60 of the 80 square metres are billed.
  await expect(roof.getByLabel('Area placed')).toHaveValue('60');
  await page.getByRole('button', { name: 'Save sheet' }).click();
  await expect(page.getByText('Sheet saved.')).toBeVisible();
});

test('an administrator takes the suggested tax code for a school on a quotation', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const quotation = await page.evaluate(async (tag) => {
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
      label: `School ${tag} (demo)`,
    })) as { id: string };
    const codes = [2100, 600].map((rateBasisPoints) => ({
      id: crypto.randomUUID(),
      label: `Q${String(rateBasisPoints)} ${tag}`,
      rateBasisPoints,
    }));
    for (const code of codes) await send('POST', '/tax-codes', code);
    const id = crypto.randomUUID();
    const revisionId = crypto.randomUUID();
    await send('POST', '/quotations', { id, revisionId, projectId, title: `School ${tag}` });
    await send('PUT', `/quotation-revisions/${revisionId}`, {
      version: 1,
      title: `School ${tag}`,
      lines: [
        {
          id: crypto.randomUUID(),
          kind: 'material',
          description: 'Classroom windows',
          quantityThousandths: 1_000,
          unit: 'lump-sum',
          unitPriceCents: 100_000,
          unitCostCents: null,
          taxCodeId: codes[0]?.id,
        },
      ],
    });
    return id;
  }, tag);

  await page.goto(`/quotations/${quotation}`);
  const totals = page.getByRole('region', { name: 'Totals' });
  await expect(totals).toContainText('€1,210.00');
  const card = page.locator('[data-quotation-vat]');
  await card.locator('summary').first().click();
  await card.getByLabel('Who is the customer?').selectOption('other');
  await card.getByLabel('What is the work done on?').selectOption('special');
  await card.getByLabel('Which building is it?').selectOption('school');
  await card.getByLabel('What work do the lines cover?').selectOption('works');
  await expect(card).toContainText('Suggested: 6%, building for education.');
  await expectNoAxeViolations(page);
  await card.getByLabel('Tax code').selectOption({ label: `Q600 ${tag}` });
  await card.getByRole('button', { name: 'Put these tax codes on the lines' }).click();
  await expect(totals).toContainText('€1,060.00');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.reload();
  await expect(totals).toContainText('€1,060.00');
});
