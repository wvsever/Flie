import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC2, ADR 0030 amendment of 24 December 2026: information only, read from the recorded chain.
test('a project’s chain names who is called on before the company', async ({ page }) => {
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
    const project = await send('/projects', { label: `Liability ${tag} (demo)` });
    const add = async (body: Record<string, unknown>) =>
      (await send(`/projects/${project.id}/chain`, { id: crypto.randomUUID(), ...body })).party.id;
    const client = await add({ role: 'client', name: `Owner ${tag}` });
    const own = await add({
      role: 'main-contractor',
      parentId: client,
      name: `Flie Demo ${tag}`,
      ownCompany: true,
    });
    const roofer = await add({ role: 'subcontractor', parentId: own, name: `Roofing ${tag}` });
    await add({ role: 'subcontractor', parentId: roofer, name: `Gutters ${tag}` });
  }, tag);

  await page.goto('/sites');
  const project = page.locator('li', { hasText: `Liability ${tag} (demo)` });
  await project.locator('summary', { hasText: 'Chain of companies' }).click();
  await project.getByText('Whose social debts your company could have to pay').click();
  await expect(project.locator('flie-chain-liability')).toContainText(
    `Gutters ${tag}: first Roofing ${tag}, in that order; then your company`,
  );
  await expectNoAxeViolations(page);
});
