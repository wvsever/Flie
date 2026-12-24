import { expect, test } from './fixtures';
import { expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// BC36 with BC4, ADR 0031 amendment of 23 December 2026: the ready-to-start check names a direct
// subcontractor in Flanders with no day recorded, once an administrator switched the choice on.
test('once switched on, the check asks for a direct subcontractor’s statement', async ({
  page,
  baseURL,
}) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  await page.evaluate(async (tag) => {
    const send = async (method: string, url: string, body?: unknown) => {
      const response = await fetch(`/api/v1${url}`, {
        method,
        headers: { 'content-type': 'application/json' },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
      if (!response.ok) throw new Error(`${method} ${url}: ${await response.text()}`);
      return (await response.json()) as {
        id: string;
        version: number;
        party: { id: string };
        workers: { id: string; displayName: string }[];
      };
    };
    const project = await send('POST', '/projects', { label: `Chain check ${tag} (demo)` });
    const site = await send('POST', '/worksites', {
      label: `Chain check site ${tag} (demo)`,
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
    await add({ role: 'subcontractor', parentId: own, name: `Roofing ${tag}` });
    const { workers } = await send('GET', '/workers');
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
      new Date(Date.now() + 86_400_000),
    );
    const workerId = workers.find((worker) => worker.displayName.startsWith('Robin'))?.id;
    await send('POST', `/worksites/${site.id}/assignments`, {
      workerId,
      siteRole: 'crew',
      startsOn: day,
      endsOn: day,
    });
    await send('POST', '/plan/shifts', {
      id: crypto.randomUUID(),
      workerId,
      worksiteId: site.id,
      date: day,
      startsAt: '05:00',
      endsAt: '05:30',
    });
  }, tag);

  const section = page.getByRole('region', { name: 'Ready to start' });
  const openCheck = async () => {
    await page.goto('/plan');
    await section.getByText('Ready to start').click();
    await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
  };
  await setCompanyChoices(baseURL, { chainCheck: false });
  await openCheck();
  await expect(section).toContainText(`Chain check site ${tag} (demo)`);
  await expect(section).not.toContainText(`Roofing ${tag}`);

  await setCompanyChoices(baseURL, { chainCheck: true });
  await openCheck();
  const item = section.getByRole('listitem').filter({ hasText: `Roofing ${tag}` });
  await expect(item).toHaveCount(1);
  await expect(item).toContainText('has no day recorded for its written statement.');
  await expect(item).toContainText('not validated by a specialist');
  await expectNoAxeViolations(page);
  await item.getByRole('link', { name: 'Open the chain on Sites' }).click();
  await expect(page).toHaveURL(/\/sites$/);
  await setCompanyChoices(baseURL, { chainCheck: false });
});
