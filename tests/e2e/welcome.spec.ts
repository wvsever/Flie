import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC44, ADR 0065: a newcomer planned today shows "welcome not recorded" on the ready-to-start
// check; the administrator picks the accompanying colleague and ticks the statement, and the
// line clears with a printable dated statement. Advice only: the plan is unchanged.

const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';

test('an administrator records a newcomer’s welcome on the ready-to-start check', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  // A site and two workers of their own, so the browser projects do not meet.
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const made = await page.evaluate(
    async ([tag, employerId]) => {
      const zone = 'Europe/Brussels';
      const day = new Intl.DateTimeFormat('en-CA', { timeZone: zone }).format(new Date());
      const post = async (url: string, body: unknown) => {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        return { status: response.status, body: (await response.json()) as { id?: string } };
      };
      const site = await post('/api/v1/worksites', {
        label: `Welcome site ${tag} (demo)`,
        address: 'Voorbeeldstraat 2, 3000 Leuven',
        latitude: 50.88,
        longitude: 4.7,
      });
      const newcomer = await post('/api/v1/workers', {
        displayName: `New ${tag} (synthetic)`,
        employerId,
        startsOn: day,
      });
      const colleague = await post('/api/v1/workers', {
        displayName: `Senior ${tag} (synthetic)`,
        employerId,
        startsOn: '2026-01-05',
      });
      const statuses = [site.status, newcomer.status, colleague.status];
      for (const [worker, startsOn] of [
        [newcomer, day],
        [colleague, '2026-01-05'],
      ] as const) {
        const assigned = await post(`/api/v1/worksites/${String(site.body.id)}/assignments`, {
          workerId: worker.body.id,
          siteRole: 'crew',
          startsOn,
        });
        const shift = await post('/api/v1/plan/shifts', {
          id: crypto.randomUUID(),
          workerId: worker.body.id,
          worksiteId: site.body.id,
          date: day,
          startsAt: '04:00',
          endsAt: '04:30',
        });
        statuses.push(assigned.status, shift.status);
      }
      return statuses;
    },
    [tag, OWN] as const,
  );
  expect(made).toEqual([201, 201, 201, 201, 201, 201, 201]);

  await page.goto('/plan');
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  await section.getByRole('button', { name: 'Today' }).click();
  await expect(section).toContainText(`New ${tag} (synthetic): new worker: welcome not recorded.`);
  const welcome = section.getByRole('region', { name: 'Welcome of new workers' });
  await expect(welcome).toContainText(`Welcome of New ${tag} (synthetic)`);
  await expectNoAxeViolations(page);

  await welcome
    .getByLabel('Experienced colleague who accompanies them')
    .first()
    .selectOption({ label: `Senior ${tag} (synthetic)` });
  await welcome.getByLabel('The information and instructions were given').first().check();
  await welcome.getByRole('button', { name: 'Record the welcome' }).first().click();

  await expect(section).not.toContainText(`New ${tag} (synthetic): new worker`);
  await expect(welcome).toContainText(
    `organised by Alex Admin (demo), accompanied by Senior ${tag} (synthetic)`,
  );
  await expect(welcome.getByRole('button', { name: 'Print the statement' }).first()).toBeVisible();
});

test('an administrator records a welcome on Workers for a newcomer who is not planned', async ({
  page,
}) => {
  const name = `Unplanned ${test.info().project.name} ${String(Date.now())} (synthetic)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/workers');
  await page.getByLabel('Name', { exact: true }).fill(name);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  const row = page.getByRole('listitem').filter({ hasText: name });
  await row.getByRole('button', { name: `Welcome of ${name}` }).click();
  await expect(row).toContainText('Welcome not recorded.');
  await row
    .getByLabel('Experienced colleague who accompanies them')
    .selectOption({ label: 'Robin Worker (demo)' });
  await row.getByLabel('The information and instructions were given').check();
  await expectNoAxeViolations(page);
  await row.getByRole('button', { name: 'Record the welcome' }).click();
  await expect(row.getByRole('status')).toHaveText('Saved.');
  await expect(row).toContainText('organised by Alex Admin (demo), accompanied by Robin Worker');
  await expect(row.getByRole('button', { name: 'Print the statement' })).toBeVisible();
  await expectNoAxeViolations(page);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);

  // A last day that is recorded but still ahead does not take the button away.
  const lastDay = new Date(Date.now() + 30 * 86_400_000).toISOString().slice(0, 10);
  await row.getByRole('button', { name: `End engagement: ${name}` }).click();
  await row.locator('flie-end-date input[type="date"]').fill(lastDay);
  await row.getByRole('button', { name: 'End', exact: true }).click();
  await expect(row.getByRole('button', { name: `End engagement: ${name}` })).toHaveCount(0);
  await expect(row.getByRole('button', { name: `Welcome of ${name}` })).toBeVisible();
});

test('a worker cannot record a welcome or a workstation sheet', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  const statuses = await page.evaluate(async () => {
    const send = async (method: string, url: string, body: unknown) =>
      (
        await fetch(url, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        })
      ).status;
    return Promise.all([
      send('POST', '/api/v1/welcome-records', {
        id: crypto.randomUUID(),
        engagementId: crypto.randomUUID(),
        accompaniedByWorkerId: crypto.randomUUID(),
        welcomedOn: new Date().toISOString().slice(0, 10),
        informationGiven: true,
      }),
      send('PUT', `/api/v1/workstation-sheets/${crypto.randomUUID()}`, {
        version: 0,
        sheetNumber: 'SYNTH-WS-1',
      }),
    ]);
  });
  expect(statuses).toEqual([403, 403]);
});
