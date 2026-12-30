import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC53, ADR 0095: the dates and loose ends of a worker who leaves, from what Flie holds.
test('an administrator sees what is open for a worker who leaves', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const name = `Leaver ${test.info().project.name} ${String(Date.now())}`;
  await page.evaluate(
    async ({ name, site }) => {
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
          employers: { id: string; ownCompany: boolean }[];
          workers: { id: string; engagements: { id: string; version: number }[] }[];
        };
      };
      const { employers } = await send('GET', '/employers');
      const own = employers.find((employer) => employer.ownCompany)?.id;
      const worker = await send('POST', '/workers', {
        displayName: name,
        employerId: own,
        startsOn: '2026-01-05',
        userId: null,
      });
      const vehicle = await send('POST', '/vehicles', { label: `Van of ${name}`, unit: 'km' });
      await send('POST', `/vehicles/${vehicle.id}/assignments`, {
        workerId: worker.id,
        startsOn: '2026-01-05',
      });
      await send('POST', `/worksites/${site}/assignments`, {
        workerId: worker.id,
        siteRole: 'supervisor',
        startsOn: '2026-01-05',
        endsOn: null,
      });
      const { workers } = await send('GET', '/workers');
      const engagement = workers.find((one) => one.id === worker.id)?.engagements[0];
      await send('POST', `/engagements/${engagement?.id ?? ''}/end`, {
        endsOn: '2026-11-27',
        version: engagement?.version,
      });
    },
    { name, site: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01' },
  );

  await page.goto('/workers');
  await page.getByRole('link', { name: `Leaving: dates and loose ends for ${name}` }).click();
  await expect(page.getByRole('heading', { name: 'When a worker leaves' })).toBeVisible();
  await expect(page.getByText('Dimona exit: on 30 Nov 2026 at the latest')).toBeVisible();
  const leads = page.getByRole('listitem').filter({ hasText: 'Still supervisor of' });
  await expect(leads.getByRole('link', { name: 'Sites' })).toHaveAttribute(
    'href',
    /^\/sites\/8c5f/,
  );
  await expect(page.getByText(`Vehicle still assigned: Van of ${name}.`)).toBeVisible();
  await expectNoAxeViolations(page);
  // The certificate is drawn only on paper, and only with its own button.
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.leaving-certificate')).toBeHidden();
  await expect(page.getByText('Dimona exit: on 30 Nov 2026 at the latest')).toBeVisible();
});
