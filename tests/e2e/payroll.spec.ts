import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, setWorkerScreens, signInAs } from './support';

/** A day well ahead, different per browser project and from the time-off test's days. */
function holidayFor(project: string): string {
  const offset = project === 'mobile-chromium' ? 70 : 80;
  return new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
}

// A worker's phone shows these only when the company switches them on (ADR 0045, 6 December
// 2026); a new installation has them off.
test.beforeEach(async ({ baseURL }) => {
  await setWorkerScreens(baseURL, true);
});

test('an administrator maps payroll codes, and approved leave exports as a reconciled file', async ({
  browser,
}, testInfo) => {
  const day = holidayFor(testInfo.project.name);

  // Robin asks for a day of holiday, and an administrator approves it.
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  // Today's cards still load after the greeting and push the button down, away from a click.
  await worker.waitForLoadState('networkidle');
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
  // What the file would hold with these codes, on a made-up week, before anything is saved.
  await mapping.getByText('Try the codes with an example').click();
  await mapping.locator('[data-code="EX-100"] input').fill('1:00');
  await expect(mapping.locator('[data-code="EX-100"] [data-state="different"]')).toBeVisible();
  await expectNoAxeViolations(admin);
  await mapping.getByRole('button', { name: 'Save as new version' }).click();
  await expect(
    mapping.getByRole('status').filter({ hasText: /Version \d+ saved\./ }),
  ).toBeVisible();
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
    '"week_start","worker_id","worker_name","date","kind","code","minutes","hours","whole_day","mapping_version","format_name","day_off","wage_category","crew_leader","minutes_over_8h_day","minutes_over_9h_day","minutes_over_40h_week","day_type","minutes_20h_22h","minutes_22h_06h","supplements","travel"',
  );
  expect(csv).toContain(`"Robin Worker (demo)","${day}","holiday","EX-200"`);

  // The pay period of the holiday: the half of the month it falls in, from a preset.
  const second = Number(day.slice(8, 10)) > 15;
  const period = exportCard.getByRole('form', { name: 'Pay period' });
  // The page never grows wider than the screen: the version select's longest option once widened
  // it on phones, and the preset buttons fell partly outside the screen.
  expect(
    await admin.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await period.getByLabel('First day of the period').fill(day);
  await period
    .getByRole('button', {
      name: second ? '16th to the end of the month' : '1st to 15th of the month',
    })
    .click();
  const from = `${day.slice(0, 7)}-${second ? '16' : '01'}`;
  await expect(period.getByLabel('First day of the period')).toHaveValue(from);
  await expect(period).toContainText(/From .+ to .+: \d+ days\./);
  await expect(period).toContainText('catch-up rest');
  const [periodDownload] = await Promise.all([
    admin.waitForEvent('download'),
    period.getByRole('button', { name: 'Download the file for the pay period' }).click(),
  ]);
  expect(periodDownload.suggestedFilename()).toMatch(
    new RegExp(`^flie-payroll-${from}-to-${day.slice(0, 7)}-\\d{2}\\.csv$`),
  );
  const periodCsv = await readFile(await periodDownload.path(), 'utf8');
  expect(periodCsv).toContain(`"Robin Worker (demo)","${day}","holiday","EX-200"`);
  await expect(period.getByRole('status')).toContainText('File built with');

  // A period longer than 16 days is not refused: it builds, with a note on the gap between payments.
  await period.getByLabel('First day of the period').fill(`${day.slice(0, 7)}-01`);
  await period.getByLabel('Last day of the period').fill(`${day.slice(0, 7)}-28`);
  await expect(period).toContainText('This period is longer than 16 days');
  await expect(
    period.getByRole('button', { name: 'Download the file for the pay period' }),
  ).toBeEnabled();
  await expectNoAxeViolations(admin);
  await adminContext.close();
});
