import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC33, ADR 0043, first step: an administrator compares a project's chain with invented Catena
// answers from the local mock, and copies a reference. Nothing is sent to RSZ.

test('an administrator compares the chain with Catena and takes over the reference', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const label = `Catena ${test.info().project.name} ${String(Date.now())} (demo)`;
  await page.evaluate(async (name) => {
    const post = async (url: string, body: unknown): Promise<{ party?: { id: string } }> => {
      const response = await fetch(`/api/v1${url}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(await response.text());
      return (await response.json()) as { party?: { id: string } };
    };
    await post('/projects', { label: name });
    const { projects } = (await (await fetch('/api/v1/projects')).json()) as {
      projects: { id: string; label: string }[];
    };
    const project = projects.find((item) => item.label === name)?.id ?? '';
    const add = async (body: object): Promise<string> =>
      (await post(`/projects/${project}/chain`, { id: crypto.randomUUID(), ...body })).party?.id ??
      '';
    const client = await add({ role: 'client', name: 'Owner (synthetic)' });
    const main = await add({
      role: 'main-contractor',
      parentId: client,
      name: 'Synthetic Builders',
      companyNumber: '0123456749',
      ownCompany: true,
    });
    await add({ role: 'subcontractor', parentId: main, name: 'Electrics (synthetic)' });
  }, label);
  await page.goto('/sites');
  const row = page.getByRole('listitem').filter({ hasText: label }).last();
  await row.getByText(/Chain of companies/).click();
  const catena = row.getByRole('region', { name: 'Compare with Catena (RSZ)' });
  await expect(catena).toContainText('Test data: nothing comes from RSZ');
  await catena.getByRole('button', { name: 'Fetch from Catena' }).click();
  await catena.getByRole('button', { name: 'Compare with 1Y1SYNTHCAT01' }).click();
  await expect(catena.locator('[data-catena="only-catena"]')).toContainText('Synthetic Roofing');
  await expect(catena.locator('[data-catena="without-number"]')).toContainText('Electrics');
  await expectNoAxeViolations(page);
  await catena.getByRole('button', { name: 'Use this reference for Synthetic Builders' }).click();
  await expect(row.getByLabel('Declaration reference')).toHaveValue('1Y1SYNTHCAT01');
  // Catena gives no declaration day, so Flie asks for it.
  await expect(row.getByLabel('Declared on')).toHaveValue('');
  await row.getByLabel('Declared on').fill('2026-10-20');
  await row.getByRole('button', { name: 'Save' }).click();
  await expect(row).toContainText('Declared: reference 1Y1SYNTHCAT01');
});
