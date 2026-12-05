import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

/** A day well ahead, different per browser project and from the time-off test's days. */
function holidayFor(project: string): string {
  const offset = project === 'mobile-chromium' ? 70 : 80;
  return new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
}

test('an administrator maps payroll codes, and approved leave exports as a reconciled file', async ({
  browser,
}, testInfo) => {
  const day = holidayFor(testInfo.project.name);

  // Robin asks for a day of holiday, and an administrator approves it.
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const timeOff = worker.getByRole('region', { name: 'Time off' });
  await timeOff.getByRole('button', { name: 'Ask for time off' }).click();
  await timeOff.getByLabel('Reason').selectOption({ label: 'Holiday' });
  await timeOff.getByLabel('First day').fill(day);
  await timeOff.getByLabel('Last day').fill(day);
  await timeOff.getByRole('button', { name: 'Send request' }).click();
  await expect(timeOff.getByRole('status')).toContainText('Request sent.');
  await workerContext.close();

  const adminContext = await browser.newContext({ acceptDownloads: true });
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  const review = admin.getByRole('region', { name: 'Time-off requests' });
  await review
    .getByRole('button', { name: 'Approve the request of Robin Worker (demo)' })
    .first()
    .click();
  await expect(review.getByRole('status')).toContainText('Approved. The days are now on the plan.');

  // The mapping: a new version from the Hours page's payroll link.
  await admin
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Hours' })
    .click();
  // The form starts after the latest saved version, but keeps what was typed once it was edited:
  // wait for the versions, or a slow answer would leave a date the other project already used.
  const versions = admin.waitForResponse(
    (response) => response.url().endsWith('/api/v1/payroll/mappings') && response.ok(),
  );
  await admin.getByRole('link', { name: 'Payroll export' }).click();
  await expect(admin.getByRole('heading', { level: 1, name: 'Payroll export' })).toBeVisible();
  await versions;
  const mapping = admin.getByRole('region', { name: 'Payroll mapping' });
  await mapping.getByLabel('Name of the payroll format').fill('Example payroll CSV');
  await mapping.getByLabel('Hours worked', { exact: true }).fill('EX-100');
  await mapping.getByLabel('Holiday', { exact: true }).fill('EX-200');
  await mapping.getByRole('button', { name: 'Save as new version' }).click();
  await expect(mapping.getByRole('status')).toContainText(/Version \d+ saved\./);
  await expect(mapping).toContainText('Holiday: EX-200');
  await expectNoAxeViolations(admin);

  // The week of the holiday: the file reconciles to the approved leave and can be downloaded.
  await admin.goto(`/payroll?week=${day}`);
  const exportCard = admin.getByRole('region', { name: 'Export this week' });
  await expect(exportCard).toContainText('Mapping version');
  await expect(exportCard.getByRole('status')).toContainText(
    'The file matches the approved hours and leave to the minute.',
  );
  const robin = exportCard.getByRole('row').filter({ hasText: 'Robin Worker (demo)' });
  await expect(robin.filter({ hasText: 'Holiday' })).toContainText('matches');
  await expectNoAxeViolations(admin);

  const [download] = await Promise.all([
    admin.waitForEvent('download'),
    exportCard.getByRole('button', { name: 'Download payroll file' }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^flie-payroll-\d{4}-\d{2}-\d{2}-v\d+\.csv$/);
  const csv = await readFile(await download.path(), 'utf8');
  expect(csv.split('\r\n')[0]).toBe(
    '"week_start","worker_id","worker_name","date","kind","code","minutes","hours","whole_day","mapping_version","format_name"',
  );
  expect(csv).toContain(`"Robin Worker (demo)","${day}","holiday","EX-200"`);

  // The pay period of the holiday: the half of the month it falls in, at most 16 days.
  const half = Number(day.slice(8, 10)) <= 15 ? 'first' : 'second';
  const period = exportCard.getByRole('form', { name: 'Pay period' });
  await period.getByLabel('Period', { exact: true }).selectOption(half);
  await period.getByLabel('Month of the period').fill(day.slice(0, 7));
  await expect(period).toContainText(/From .+ to .+\./);
  const [periodDownload] = await Promise.all([
    admin.waitForEvent('download'),
    period.getByRole('button', { name: 'Download the file for the pay period' }).click(),
  ]);
  const from = half === 'first' ? `${day.slice(0, 7)}-01` : `${day.slice(0, 7)}-16`;
  expect(periodDownload.suggestedFilename()).toMatch(
    new RegExp(`^flie-payroll-${from}-to-${day.slice(0, 7)}-\\d{2}\\.csv$`),
  );
  const periodCsv = await readFile(await periodDownload.path(), 'utf8');
  expect(periodCsv).toContain(`"Robin Worker (demo)","${day}","holiday","EX-200"`);
  await expect(period.getByRole('status')).toContainText('File built with');
  await expectNoAxeViolations(admin);
  await adminContext.close();
});
