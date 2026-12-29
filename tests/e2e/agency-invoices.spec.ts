import { expect, test } from './fixtures';
import { asAdmin, belgianDay, expectNoAxeViolations, signInAs } from './support';

// BC15, ADR 0038: hours typed from a temporary work agency's invoice, compared with the approved
// hours, and a difference disputed with a note.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('an administrator compares an agency invoice with approved hours and disputes the difference', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  // An agency and a worker of its own, so the browser projects do not meet.
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const agencyName = `Example Temp ${tag} (demo)`;
  const workerName = `Pat ${tag} (demo)`;
  const monday = await page.evaluate(
    async ([agency, worker, site]) => {
      const send = async (method: string, path: string, body: unknown): Promise<unknown> => {
        const response = await fetch(`/api/v1${path}`, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
        return response.json();
      };
      const { id: employerId } = (await send('POST', '/employers', {
        displayName: agency,
        temporaryAgency: true,
      })) as { id: string };
      const { id: workerId } = (await send('POST', '/workers', {
        displayName: worker,
        employerId,
        startsOn: '2026-01-05',
      })) as { id: string };
      // Last week's Monday, and eight hours on its Tuesday from a paper sheet.
      const now = new Date();
      now.setUTCDate(now.getUTCDate() - 7 - ((now.getUTCDay() + 6) % 7));
      const week = now.toISOString().slice(0, 10);
      const tuesday = new Date(Date.parse(week) + 86_400_000).toISOString().slice(0, 10);
      for (const [type, time] of [
        ['start', '07:00'],
        ['stop', '15:00'],
      ] as const)
        await send('POST', '/timesheets/corrections', {
          id: crypto.randomUUID(),
          workerId,
          kind: 'add',
          type,
          occurredAt: `${tuesday}T${time}:00.000Z`,
          worksiteId: type === 'start' ? site : null,
          reason: 'Paper week sheet (demo)',
        });
      const { timesheets } = (await (await fetch(`/api/v1/timesheets?week=${week}`)).json()) as {
        timesheets: { workerId: string; revision: string }[];
      };
      const revision = timesheets.find((row) => row.workerId === workerId)?.revision;
      await send('POST', '/timesheets/approve', { workerId, week, revision });
      return week;
    },
    [agencyName, workerName, HARBOUR] as const,
  );

  // The payroll export leaves the agency's worker out and lists them as paid by the agency
  // (ADR 0038, amendment of 3 December 2026), and the agency invoices are reached from it.
  await page.goto(`/payroll?week=${monday}`);
  await expect(
    page.getByText(/^Agency workers: days paid by a temporary work agency are left out/),
  ).toBeVisible();
  const paid = page.getByRole('region', { name: 'Paid by a temporary work agency' });
  await expect(paid.getByRole('row', { name: workerName })).toContainText('8:00');
  await page.getByRole('link', { name: /^Agency invoices/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Agency invoices' })).toBeVisible();
  const section = page.getByRole('region', { name: agencyName, exact: true });
  await section.getByLabel('Invoice number or reference').fill('SYNTH-INV-E2E');
  await section.getByLabel(`Hours on the invoice for ${workerName}`).fill('10');
  await section.getByRole('button', { name: 'Save the invoice’s hours' }).click();
  const row = section.getByRole('row', { name: workerName });
  await expect(row).toContainText('8:00');
  await expect(row).toContainText('10:00');
  await expect(row).toContainText('+2:00');
  // Engaged since January without a break: the six months are over.
  await expect(section.locator('[data-agency-notes]')).toContainText(`${workerName} has been here`);
  await expect(
    page.getByText(/a construction temporary work agency is, for art\. 30bis/),
  ).toBeVisible();
  await expectNoAxeViolations(page);

  const decision = section.getByRole('form', { name: `Decision on the hours of ${workerName}` });
  await decision.getByLabel('Note (needed to dispute)').fill('Two hours more than approved');
  await decision.getByRole('button', { name: 'Dispute' }).click();
  await expect(row).toContainText('Disputed');
  await expect(section).toContainText('Two hours more than approved');
});

test('a mixed week is compared with the agency’s own days only', async ({ page, baseURL }) => {
  // Last week's Monday; the agency's engagement ends on that week's Tuesday.
  const weekday = (new Date(`${belgianDay()}T12:00:00Z`).getUTCDay() + 6) % 7;
  const day = (offset: number): string => belgianDay(offset - 7 - weekday);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const agencyName = `Mixed Temp ${tag} (demo)`;
  const workerName = `Mika ${tag} (demo)`;
  await asAdmin(baseURL, async (api, headers) => {
    const send = async <T>(path: string, data: object): Promise<T> => {
      const response = await api.post(`/api/v1${path}`, { headers, data });
      expect(response.ok(), `${path}: ${await response.text()}`).toBe(true);
      return (await response.json()) as T;
    };
    const read = async <T>(path: string): Promise<T> =>
      (await (await api.get(`/api/v1${path}`, { headers })).json()) as T;
    const { id: employerId } = await send<{ id: string }>('/employers', {
      displayName: agencyName,
      temporaryAgency: true,
    });
    const { id: workerId } = await send<{ id: string }>('/workers', {
      displayName: workerName,
      employerId,
      startsOn: '2026-01-05',
    });
    // Eight hours on Tuesday and on Thursday, from a paper sheet.
    for (const date of [day(1), day(3)])
      for (const [type, time] of [
        ['start', '07:00'],
        ['stop', '15:00'],
      ] as const)
        await send('/timesheets/corrections', {
          id: crypto.randomUUID(),
          workerId,
          kind: 'add',
          type,
          occurredAt: `${date}T${time}:00.000Z`,
          worksiteId: type === 'start' ? HARBOUR : null,
          reason: 'Paper week sheet (demo)',
        });
    const { timesheets } = await read<{ timesheets: { workerId: string; revision: string }[] }>(
      `/timesheets?week=${day(0)}`,
    );
    const revision = timesheets.find((row) => row.workerId === workerId)?.revision;
    await send('/timesheets/approve', { workerId, week: day(0), revision });
    const { workers } = await read<{
      workers: { id: string; engagements: { id: string; version: number }[] }[];
    }>('/workers');
    const engagement = workers.find((worker) => worker.id === workerId)?.engagements[0];
    await send(`/engagements/${engagement?.id ?? ''}/end`, {
      endsOn: day(1),
      version: engagement?.version ?? 0,
    });
  });

  await signInAs(page, /Alex Admin/);
  await page.goto(`/payroll/agency-invoices?week=${day(0)}`);
  const section = page.getByRole('region', { name: agencyName, exact: true });
  const row = section.getByRole('row', { name: workerName });
  await expect(row).toContainText('8:00 of 16:00 in the week');
  await section.getByLabel('Invoice number or reference').fill('SYNTH-INV-MIXED');
  await section.getByLabel(`Hours on the invoice for ${workerName}`).fill('8');
  await section.getByRole('button', { name: 'Save the invoice’s hours' }).click();
  await expect(row).toContainText('Matches');
  // The server compares with the same eight hours.
  const decision = section.getByRole('form', { name: `Decision on the hours of ${workerName}` });
  await decision.getByRole('button', { name: 'Accept' }).click();
  await expect(row).toContainText('Accepted');
  await expectNoAxeViolations(page);
});
