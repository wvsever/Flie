import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC35, BC53, ADR 0199: what changed after a week was given to payroll; synthetic data only.
test.use({ freshDataPerTest: true });

const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('the office sees what changed after a week was given, and notes that payroll knows', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  // Eight approved hours last week, marked as given; then a day of travel is added.
  await page.evaluate(async (site) => {
    const send = async (path: string, body?: object): Promise<unknown> => {
      const response = await fetch(`/api/v1${path}`, {
        method: body === undefined ? 'GET' : 'POST',
        headers: { 'content-type': 'application/json' },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
      if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
      return response.json();
    };
    const employer = (await send('/employers', { displayName: 'Own crew (demo)' })) as {
      id: string;
    };
    const { id: workerId } = (await send('/workers', {
      displayName: 'Jo Payroll (demo)',
      employerId: employer.id,
      startsOn: '2026-01-05',
    })) as { id: string };
    const now = new Date();
    now.setUTCDate(now.getUTCDate() - 7 - ((now.getUTCDay() + 6) % 7));
    const week = now.toISOString().slice(0, 10);
    const tuesday = new Date(Date.parse(week) + 86_400_000).toISOString().slice(0, 10);
    for (const [type, time] of [
      ['start', '07:00'],
      ['stop', '15:00'],
    ] as const)
      await send('/timesheets/corrections', {
        id: crypto.randomUUID(),
        workerId,
        kind: 'add',
        type,
        occurredAt: `${tuesday}T${time}:00.000Z`,
        worksiteId: type === 'start' ? site : null,
        reason: 'Paper week sheet (demo)',
      });
    const { timesheets } = (await send(`/timesheets?week=${week}`)) as {
      timesheets: { workerId: string; revision: string }[];
    };
    const revision = timesheets.find((row) => row.workerId === workerId)?.revision;
    await send('/timesheets/approve', { workerId, week, revision });
    const { weeks } = (await send(`/payroll/given?week=${week}`)) as {
      weeks: { workerId: string; weekStart: string; approvedAt: string }[];
    };
    await send('/payroll/given', {
      given: true,
      approvals: weeks
        .filter((one) => one.workerId === workerId)
        .map(({ weekStart, approvedAt }) => ({ workerId, weekStart, approvedAt })),
    });
    await send('/payroll/travel-days', {
      id: crypto.randomUUID(),
      workerId,
      date: tuesday,
      role: 'own',
      kilometres: 24,
    });
  }, SITE);

  await page.goto('/payroll');
  const changes = page.getByRole('region', { name: 'Changed after payroll got it' });
  await expect(changes.getByRole('listitem')).toHaveCount(1);
  await expect(changes).toContainText('Jo Payroll (demo)');
  await expect(changes).toContainText('daily travel');
  await expect(page.getByRole('button', { name: 'Remove the mark' })).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/payroll-changes.png', fullPage: true });

  await changes.getByRole('button', { name: /^Open the first changed week/ }).click();
  await expect(page.locator('#payroll-week')).toBeFocused();
  await expect(page.locator('[data-given]')).toBeVisible();

  await changes.getByRole('button', { name: /^Payroll knows the changes of Jo/ }).click();
  await expect(changes.getByRole('status')).toContainText('Noted: payroll knows');
  await expect(changes.getByRole('listitem')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Payroll mapping' })).toBeVisible();
  await expect(changes).toHaveCount(0);
});
