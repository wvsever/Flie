import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC36 with BC4, ADR 0031 amendment of 23 December 2026: on a project with a site in Flanders, an
// administrator records the days a directly hired company's statement and documents were received,
// and prints a letter that asks for them. Days only; nothing is sent or blocked.
test('an administrator asks a direct subcontractor for its statement and records the days', async ({
  page,
}) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  await page.evaluate(async (tag) => {
    const send = async (method: string, url: string, body: unknown) => {
      const response = await fetch(`/api/v1${url}`, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${method} ${url}: ${String(response.status)}`);
      return (await response.json()) as { id: string; version: number; party: { id: string } };
    };
    const project = await send('POST', '/projects', { label: `Statement ${tag} (demo)` });
    const site = await send('POST', '/worksites', {
      label: `Statement site ${tag} (demo)`,
      address: 'Voorbeeldstraat 3, 3000 Leuven',
      projectId: project.id,
    });
    await send('PATCH', `/worksites/${site.id}`, { version: site.version, region: 'flanders' });
    const add = async (body: Record<string, unknown>) =>
      (await send('POST', `/projects/${project.id}/chain`, { id: crypto.randomUUID(), ...body }))
        .party.id;
    const client = await add({ role: 'client', name: `Owner ${tag} (synthetic)` });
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
  const row = page
    .locator('section[aria-labelledby="projects-heading"]')
    .getByRole('listitem')
    .filter({ hasText: `Statement ${tag} (demo)` })
    .first();
  await row.getByText(/Chain of companies \(\d+\)/).click();
  const roofer = row.getByRole('listitem').filter({ hasText: `Roofing ${tag} · Subcontractor` });
  await expect(roofer).toContainText('Statement and documents (Flanders): nothing recorded.');
  // Only the company hired directly, not its own subcontractor.
  await expect(row.locator('flie-chain-statement')).toHaveCount(1);

  await roofer
    .getByRole('button', { name: `Letter to ask Roofing ${tag} for the statement and documents` })
    .click();
  const letter = roofer.getByRole('article', { name: 'Request for a written statement' });
  await expect(letter).toContainText(`Sites in the Flemish Region: Statement site ${tag} (demo)`);
  await expectNoAxeViolations(page);
  await roofer.getByLabel('Language of the letter').selectOption('fr');
  await expect(roofer.getByRole('article')).toContainText('séjour illégal');
  // While printing, only the letter is visible.
  await page.evaluate(() => {
    window.print = () => undefined;
  });
  await roofer.getByRole('button', { name: 'Print or save as PDF' }).click();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.chain-request')).toBeVisible();
  await expect(page.locator('h1')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));

  await roofer
    .getByRole('button', { name: `Statement received: today, for Roofing ${tag}` })
    .click();
  await expect(roofer).toContainText('Statement and documents (Flanders): Statement received ');
  await roofer.getByRole('button', { name: `Change the days for Roofing ${tag}` }).click();
  await roofer.getByLabel('Documents asked for', { exact: true }).fill('2026-01-05');
  const reported = roofer.getByLabel('Missing documents reported', { exact: true });
  await reported.fill('2026-01-04');
  const save = roofer.getByRole('button', { name: 'Save', exact: true });
  await save.click();
  await expect(row.getByRole('alert')).toContainText('before the day they were asked for');
  // The form keeps what was typed; once the day is right it saves and closes.
  await reported.fill('2026-01-12');
  await save.click();
  await expect(save).toHaveCount(0);
  await expect(roofer).toContainText('Documents asked for 5 Jan 2026');
  await expect(row.getByRole('alert')).toHaveCount(0);
  expect(problems.filter((problem) => !problem.includes('422'))).toEqual([]);
});
