import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC26, ADR 0047: an own employee planned on a site whose project has a chain recorded without
// the own company raises the lending question on the Plan page; adding the company to the chain
// answers it. Advice only: the plan stays as it is and can be published.

const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';

test('the plan asks whether an own worker is lent until the company is in the chain', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  // A project, site and worker of their own, so the browser projects do not meet.
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const today = new Date().toISOString().slice(0, 10);
  const made = await page.evaluate(
    async ([tag, employerId, day]) => {
      const post = async (url: string, body: unknown) => {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        return {
          status: response.status,
          body: (await response.json()) as { id?: string; party?: { id: string } },
        };
      };
      const project = await post('/api/v1/projects', { label: `Lending ${tag} (demo)` });
      const projectId = String(project.body.id);
      const site = await post('/api/v1/worksites', {
        label: `Lending site ${tag} (demo)`,
        address: 'Voorbeeldstraat 1, 3000 Leuven',
        latitude: 50.88,
        longitude: 4.7,
        projectId,
      });
      const worker = await post('/api/v1/workers', {
        displayName: `Lent ${tag} (demo)`,
        employerId,
        startsOn: '2026-01-05',
      });
      await post(`/api/v1/worksites/${String(site.body.id)}/assignments`, {
        workerId: worker.body.id,
        siteRole: 'crew',
        startsOn: '2026-01-05',
      });
      const shift = await post('/api/v1/plan/shifts', {
        id: crypto.randomUUID(),
        workerId: worker.body.id,
        worksiteId: site.body.id,
        date: day,
        startsAt: '05:00',
        endsAt: '05:30',
      });
      const client = await post(`/api/v1/projects/${projectId}/chain`, {
        id: crypto.randomUUID(),
        role: 'client',
        name: `Client ${tag} (synthetic)`,
      });
      return {
        projectId,
        clientId: String(client.body.party?.id),
        statuses: [project.status, site.status, worker.status, shift.status, client.status],
      };
    },
    [tag, OWN, today] as const,
  );
  expect(made.statuses).toEqual([201, 201, 201, 201, 201]);

  await page.goto('/plan');
  const section = page.getByRole('region', { name: "Own workers on another company's project" });
  await expect(section).toContainText(`Is Lent ${tag} (demo) lent to another company?`);
  await expect(section).toContainText('Act of 24 July 1987, art. 32');
  await expect(section.getByRole('button')).toHaveCount(0);
  await expectNoAxeViolations(page);

  // The company works on this project: it is added to the chain and the question goes.
  const added = await page.evaluate(
    async ([projectId, parentId]) =>
      (
        await fetch(`/api/v1/projects/${projectId}/chain`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            id: crypto.randomUUID(),
            role: 'main-contractor',
            parentId,
            name: 'Our company (synthetic)',
            ownCompany: true,
          }),
        })
      ).status,
    [made.projectId, made.clientId] as const,
  );
  expect(added).toBe(201);
  // Wait for the page to read this project's chain again, so the absence below means something.
  const chainRead = page.waitForResponse((response) =>
    response.url().endsWith(`/api/v1/projects/${made.projectId}/chain`),
  );
  await page.reload();
  await chainRead;
  await expect(page.getByText(`Is Lent ${tag} (demo) lent to another company?`)).toHaveCount(0);
});
