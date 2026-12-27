import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC4, ADR 0030 amendment of 24 December 2026, and BC10, ADR 0191. Everything here is invented.
test('an administrator records the clauses of a contract and opens the cost of the project', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  await page.evaluate(async (tag) => {
    const send = async (url: string, body: unknown) => {
      const response = await fetch(`/api/v1${url}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${url}: ${await response.text()}`);
      return (await response.json()) as { id: string; party: { id: string } };
    };
    const project = await send('/projects', { label: `Clauses ${tag} (demo)` });
    const add = async (body: Record<string, unknown>) =>
      (await send(`/projects/${project.id}/chain`, { id: crypto.randomUUID(), ...body })).party.id;
    const client = await add({ role: 'client', name: `Owner ${tag}` });
    const own = await add({
      role: 'main-contractor',
      parentId: client,
      name: `Flie Demo ${tag}`,
      ownCompany: true,
    });
    await add({ role: 'subcontractor', parentId: own, name: `Roofing ${tag}` });
  }, tag);

  await page.goto('/sites');
  const project = page.locator('li', { hasText: `Clauses ${tag} (demo)` });
  await project.locator('summary', { hasText: 'Chain of companies' }).click();
  await project.getByText('1 of 1 contracts with a clause not recorded').click();
  const block = project.locator('flie-chain-clauses');
  await expect(block).toContainText('no clause recorded');
  await block
    .getByRole('button', { name: `Record clauses of the contract with Roofing ${tag}` })
    .click();
  const boxes = block.getByRole('checkbox');
  // all() does not wait for the form to open.
  await expect(boxes).toHaveCount(4);
  for (const box of await boxes.all()) await box.check();
  await expectNoAxeViolations(page);
  await block.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(block).toContainText('all four clauses recorded');

  await project.getByRole('link', { name: 'Estimate and cost' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Estimate and cost');
  await expect(page.locator('[data-recorded]')).toContainText('0.00');
  await expectNoAxeViolations(page);

  // All projects beside each other (BC10), from the same page of sites.
  await page.getByRole('link', { name: 'Back to the sites' }).click();
  await page.getByRole('link', { name: 'Cost of all projects' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cost of all projects');
  await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible();
  await expectNoAxeViolations(page);
});
