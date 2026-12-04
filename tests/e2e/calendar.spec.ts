import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC12, ADR 0033: the company's days off in planning. Invented names and dates.

/** Days well ahead that no other test plans on, different per browser project (one database). */
function days(project: string): { rest: string; closureStart: string; closureEnd: string } {
  const offset = project === 'mobile-chromium' ? 30 : 33;
  const day = (n: number): string =>
    new Date(Date.now() + (offset + n) * 86_400_000).toISOString().slice(0, 10);
  return { rest: day(0), closureStart: day(5), closureEnd: day(18) };
}

test('an administrator loads a calendar file, plans on a rest day with a reason, and the worker sees the days off', async ({
  browser,
}, testInfo) => {
  const project = testInfo.project.name;
  const { rest, closureStart, closureEnd } = days(project);
  const restName = `Rest day (${project})`;
  const closureName = `Closure (${project})`;

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/plan');
  await admin.getByRole('link', { name: /^Days off/ }).click();
  await expect(admin.getByRole('heading', { level: 1 })).toHaveText('Days off');

  // A synthetic year: one rest day and a two-week closure, from a file saved by a spreadsheet.
  const file = admin.getByRole('region', { name: 'Add from a file' });
  await file.getByLabel('Calendar file').setInputFiles({
    name: 'calendar.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(
      `start;end;kind;name\n${rest};;rest-day;${restName}\n${closureStart};${closureEnd};building-holiday;${closureName}\n`,
    ),
  });
  await expect(file).toContainText('Days or periods read from the file: 2.');
  await file.getByLabel('Where the dates come from').fill('Synthetic sector calendar (test)');
  await file.getByRole('button', { name: 'Add from the file (2)' }).click();
  await expect(admin.getByRole('status')).toContainText('Added from the file: 2.');
  await expect(admin.getByText(restName)).toBeVisible();
  await expect(admin.getByText('Source: Synthetic sector calendar (test)').first()).toBeVisible();
  await expectNoAxeViolations(admin);

  // Planning on the rest day warns; a reason is optional and kept when given.
  await admin.getByRole('link', { name: /Plan/ }).first().click();
  await expect(admin.getByRole('heading', { level: 1 })).toHaveText('Plan');
  const form = admin.getByRole('region', { name: 'Add to the plan' });
  await form.getByLabel('Worker').selectOption({ label: 'Robin Worker (demo)' });
  await form.getByLabel('Site').selectOption({ label: 'Harbour Lane 12 (demo)' });
  await form.getByLabel('Date').fill(rest);
  await form.getByLabel('From').fill('07:00');
  await form.getByLabel('Until', { exact: true }).fill('08:00');
  await expect(form).toContainText(`is a company day off (${restName})`);
  await expect(form.getByRole('button', { name: 'Add', exact: true })).toBeEnabled();
  await form
    .getByLabel('Reason for working on the day off (optional)')
    .fill('Urgent repair (test)');
  await form.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(admin.getByRole('status')).toContainText('Shift added.');
  await expectNoAxeViolations(admin);
  await admin.getByRole('button', { name: 'Publish' }).click();
  await expect(admin.getByRole('status')).toContainText('Plan published.');

  // The worker sees the days off and the shift on Today.
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const plan = worker.getByRole('region', { name: 'Your plan' });
  await expect(plan).toContainText('Company days off');
  await expect(plan).toContainText(restName);
  await expect(plan).toContainText(closureName);
  await expectNoAxeViolations(worker);

  // Removing the days off takes them off Today; the shift stays planned (see the API tests).
  await admin.goto('/plan/calendar');
  const year = rest.slice(0, 4);
  if (year !== String(new Date().getFullYear()))
    await admin.getByRole('button', { name: `${year} →` }).click();
  for (const name of [restName, closureName]) {
    await admin
      .getByRole('button', { name: new RegExp(`^Remove ${name.replace(/[()]/g, '\\$&')}`) })
      .click();
    await expect(admin.getByRole('status')).toContainText(`${name} removed.`);
  }
  await worker.reload();
  await expect(plan).not.toContainText('Company days off');
  await adminContext.close();
  await workerContext.close();
});
