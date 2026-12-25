import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC33, ADR 0043 and 0187: an administrator compares a project's chain with invented Catena answers
// from the local mock, copies a reference and declares a subcontractor. Nothing is sent to RSZ.

/** A company number with valid check digits, another one each run: the mock remembers them. */
function freshCompanyNumber(): string {
  const eight = 10_000_000 + (Date.now() % 9_000_000);
  return `${String(eight)}${String(97 - (eight % 97)).padStart(2, '0')}`;
}

test('an administrator compares the chain with Catena, takes over the reference and declares', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const label = `Catena ${test.info().project.name} ${String(Date.now())} (demo)`;
  await page.evaluate(
    async ({ name, tiler }) => {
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
        (await post(`/projects/${project}/chain`, { id: crypto.randomUUID(), ...body })).party
          ?.id ?? '';
      const client = await add({ role: 'client', name: 'Owner (synthetic)' });
      const main = await add({
        role: 'main-contractor',
        parentId: client,
        name: 'Synthetic Builders',
        companyNumber: '0123456749',
        ownCompany: true,
      });
      await add({ role: 'subcontractor', parentId: main, name: 'Electrics (synthetic)' });
      await add({
        role: 'subcontractor',
        parentId: main,
        name: 'Tiler (synthetic)',
        companyNumber: tiler,
        startsOn: '2027-01-04',
      });
    },
    { name: label, tiler: freshCompanyNumber() },
  );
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

  // The missing subcontractor is declared by a person. The first answer is lost on purpose, so the
  // page does not call it declared and offers to look it up.
  await catena.getByRole('button', { name: 'Declare Tiler (synthetic) in Catena' }).click();
  await catena.getByLabel('Last day of its work').fill('2027-02-26');
  await catena.getByLabel('Test: the answer is lost').check();
  await expectNoAxeViolations(page);
  await catena.getByRole('button', { name: 'Check before sending' }).click();
  await expect(catena.locator('[data-catena="confirm"]')).toContainText('cannot take it back');
  await expectNoAxeViolations(page);
  await catena.getByRole('button', { name: 'Yes, declare it' }).click();
  const sent = catena.locator('[data-catena="submissions"]');
  await expect(sent).toContainText('may or may not be declared');
  await catena.getByRole('button', { name: 'Look up Tiler (synthetic) in Catena' }).click();
  await catena.getByRole('button', { name: 'That is this one' }).click();
  await expect(sent).toContainText('Tiler (synthetic): declared, contract 1Y1SYNTHCAT01/1.');
  await expect(row.locator('.parties')).toContainText(/Tiler[^]*Declared: reference 1Y1SYNTHCAT01/);
});
