import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC36, ADR 0031 amendment of 24 December 2026: administrators print and record a statement; no rule.
test('an administrator prints the statement on wages due and records that both signed it', async ({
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
    const project = await send('/projects', { label: `Wages ${tag} (demo)` });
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
  const project = page.locator('li', { hasText: `Wages ${tag} (demo)` });
  await project.locator('summary', { hasText: 'Chain of companies' }).click();
  await project.getByText('Statement on wages due: 1 of 1 not recorded').click();
  const block = project.locator('flie-chain-wages');
  await expect(block).not.toContainText(`Gutters ${tag}`);

  await block.getByRole('button', { name: `Statement to sign with Roofing ${tag}` }).click();
  await block.getByLabel('Language of the letter').selectOption('fr');
  await expect(block.getByRole('article')).toContainText('https://www.minimumlonen.be');
  await expect(block.getByRole('article')).toContainText('paie et paiera');
  await expectNoAxeViolations(page);
  // While printing, only the statement is visible.
  await page.evaluate(() => {
    window.print = () => undefined;
  });
  await block.getByRole('button', { name: 'Print or save as PDF' }).click();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.wage-statement')).toBeVisible();
  await expect(page.locator('h1')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));

  await block.getByRole('button', { name: `Record the signature of Roofing ${tag}` }).click();
  await block.getByLabel('Signed by both on').fill('2026-01-05');
  await block.getByLabel('Where it is kept (optional)').fill('SYN-RO-1');
  await block.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(block).toContainText('signed on 5 Jan 2026, kept as SYN-RO-1.');
  await expect(block).toContainText('0 of 1 not recorded');
});
