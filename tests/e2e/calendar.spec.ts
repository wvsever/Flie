import { expect, test } from './fixtures';
import { asAdmin, belgianDay, collectProblems, expectNoAxeViolations, signInAs } from './support';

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
  await file
    .getByLabel('Where the dates come from (optional)')
    .fill('Synthetic sector calendar (test)');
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
  if (year !== belgianDay().slice(0, 4))
    await admin.getByRole('button', { name: `${year} →` }).click();
  for (const name of [restName, closureName]) {
    await admin
      .getByRole('button', {
        name: new RegExp(`^Remove ${name.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')}`),
      })
      .click();
    await expect(admin.getByRole('status')).toContainText(`${name} removed.`);
  }
  await worker.reload();
  await expect(plan).not.toContainText('Company days off');
  await adminContext.close();
  await workerContext.close();
});

test("an administrator adds Belgium's public holidays of a year in one tap, with their legal source", async ({
  page,
}, testInfo) => {
  // A year far ahead that no other test plans in, one per browser project (one database).
  const ahead = testInfo.project.name === 'mobile-chromium' ? 20 : 21;
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan');
  await page.getByRole('link', { name: /^Days off/ }).click();
  const heading = page.getByRole('heading', { level: 2, name: /^Days off in \d{4}$/ });
  const first = Number(((await heading.textContent()) ?? '').replace(/\D/g, ''));
  const year = first + ahead;
  for (let shown = first; shown < year; shown++)
    await page.getByRole('button', { name: `${String(shown + 1)} →` }).click();
  await expect(heading).toHaveText(`Days off in ${String(year)}`);
  await page.getByRole('button', { name: `Add the 10 public holidays of ${String(year)}` }).click();
  await expect(page.getByRole('status')).toContainText('Public holidays added: 10.');
  await expect(
    page.getByRole('region', { name: `Days off in ${String(year)}` }).getByText('National Day'),
  ).toBeVisible();
  await expect(
    page.getByText('Source: Royal decree of 18 April 1974, art. 1').first(),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: /public holidays of/ })).toHaveCount(0);
  await expectNoAxeViolations(page);
});

test('an administrator adds the suggested replacement day for a holiday on a weekend and prints the notice', async ({
  page,
}, testInfo) => {
  // BC12 extension, ADR 0033 update of 5 December 2026. A year far ahead, one per browser project.
  const ahead = testInfo.project.name === 'mobile-chromium' ? 22 : 23;
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan/calendar');
  const heading = page.getByRole('heading', { level: 2, name: /^Days off in \d{4}$/ });
  const first = Number(((await heading.textContent()) ?? '').replace(/\D/g, ''));
  const year = first + ahead;
  for (let shown = first; shown < year; shown++)
    await page.getByRole('button', { name: `${String(shown + 1)} →` }).click();
  await expect(heading).toHaveText(`Days off in ${String(year)}`);

  // Every year has a public holiday on a Saturday or a Sunday; the first one is suggested.
  const section = page.getByRole('region', { name: /replacement day in/ });
  await expect(section).toContainText(`Holidays that need a replacement day in ${String(year)}`);
  const days = section.getByLabel(/^Replacement day for /);
  expect(await days.first().inputValue()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  const before = await days.count();
  await section.getByRole('button', { name: 'Add replacement day' }).first().click();
  await expect(page.getByRole('status')).toContainText(/Replacement day for .+ added on/);
  await expect(days).toHaveCount(before - 1);
  await expect(section).toContainText('Replaced by');
  // It is a public-holiday entry of the calendar, so the plan treats it as any other day off.
  await expect(
    page
      .getByRole('region', { name: `Days off in ${String(year)}` })
      .getByRole('listitem')
      .filter({ hasText: /^\s*Replacement day for .+Public holiday/ }),
  ).toBeVisible();
  await expectNoAxeViolations(page);

  // The notice shows the deadline and prints alone.
  await expect(section).toContainText(`14 December ${String(year - 1)}`);
  await page.evaluate(() => {
    window.print = () => undefined;
  });
  await section.getByRole('button', { name: 'Print the notice' }).click();
  await expect(page.locator('body')).toHaveClass(/printing-notice/);
});

test('the page offers the binding PC 124 replacement days and the 2028 rest days by source', async ({
  page,
}) => {
  // Read only: nothing is added, so no other test sees these days.
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan/calendar');
  const heading = page.getByRole('heading', { level: 2, name: /^Days off in \d{4}$/ });
  const first = Number(((await heading.textContent()) ?? '').replace(/\D/g, ''));
  test.skip(first > 2027, 'The 2027 and 2028 texts are in the past');
  for (let shown = first; shown < 2027; shown++)
    await page.getByRole('button', { name: `${String(shown + 1)} →` }).click();
  await expect(heading).toHaveText('Days off in 2027');
  const section = page.getByRole('region', { name: /replacement day in 2027/ });
  await expect(section).toContainText('the royal decree of 7 September 2026 sets the days');
  await expect(section).toContainText('Construction (PC 124): Friday, 7 May 2027');
  await expect(
    page.getByRole('button', { name: /rest days of 2027 \(royal decree\)/ }),
  ).toBeVisible();

  await page.getByRole('button', { name: '2028 →' }).click();
  await expect(heading).toHaveText('Days off in 2028');
  await expect(
    page.getByRole('button', { name: /rest days of 2028 \(royal decree\)/ }),
  ).toBeVisible();
  await expect(page.getByText(/^An agreement made in joint committee 124 binds/)).toBeVisible();
  await expect(page.getByRole('button', { name: /agreement rest days of 2028/ })).toBeVisible();
  await expect(page.getByText(/Construction \(PC 124\): Tuesday, 26 December 2028/)).toBeVisible();
  await expectNoAxeViolations(page);
});

test('an administrator adds an event of an iCalendar file for one site, and only that site shows it', async ({
  page,
}, testInfo) => {
  // ADR 0033 amendment of 23 December 2026. A year far ahead, one per browser project.
  const ahead = testInfo.project.name === 'mobile-chromium' ? 24 : 25;
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan/calendar');
  const heading = page.getByRole('heading', { level: 2, name: /^Days off in \d{4}$/ });
  const first = Number(((await heading.textContent()) ?? '').replace(/\D/g, ''));
  const year = String(first + ahead);
  for (let shown = first; shown < first + ahead; shown++)
    await page.getByRole('button', { name: `${String(shown + 1)} →` }).click();
  await expect(heading).toHaveText(`Days off in ${year}`);

  const section = page.getByRole('region', { name: 'Add from a calendar file (.ics)' });
  await section.getByLabel('iCalendar file').setInputFiles({
    name: 'days.ics',
    mimeType: 'text/calendar',
    buffer: Buffer.from(
      [
        'BEGIN:VCALENDAR',
        'X-WR-CALNAME:Synthetic site calendar (test)',
        'BEGIN:VEVENT',
        `DTSTART;VALUE=DATE:${year}0502`,
        `DTEND;VALUE=DATE:${year}0504`,
        'SUMMARY:Site closed (test)',
        'END:VEVENT',
        'BEGIN:VEVENT',
        `DTSTART;VALUE=DATE:${year}0610`,
        'SUMMARY:Not a day off (test)',
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n'),
    ),
  });
  await expect(section).toContainText(`Events in ${year}: 2.`);
  await section.getByRole('checkbox', { name: /^Not a day off/ }).uncheck();
  await section.getByLabel('Add them as').selectOption({ label: 'Collective rest day' });
  await section.getByLabel('Applies to').selectOption({ label: 'Harbour Lane 12 (demo)' });
  await expect(section.getByLabel(/Where the dates come from/)).toHaveValue(
    'Synthetic site calendar (test)',
  );
  await section.getByRole('button', { name: 'Add the chosen events (1)' }).click();
  await expect(page.getByRole('status').first()).toContainText('Added from the file: 1.');
  const list = page.getByRole('region', { name: `Days off in ${year}` });
  await expect(list.getByRole('heading', { name: 'Only for one site or region' })).toBeVisible();
  await expect(list).toContainText('Harbour Lane 12 (demo) · ');
  await expect(section).toContainText('already in the calendar');
  await expectNoAxeViolations(page);
  await list.getByRole('button', { name: /^Remove Site closed \(test\)/ }).click();
  await expect(page.getByRole('status').first()).toContainText('Site closed (test) removed.');
});

// ADR 0033 amendment of 2 January 2027.
test.describe('a day off of one site', () => {
  test.use({ freshDataPerTest: true });

  test('shows on Today for a worker of that site, as no day off for the worker', async ({
    page,
    baseURL,
  }) => {
    await asAdmin(baseURL, async (api, headers) => {
      const added = await api.post('/api/v1/calendar/entries', {
        headers,
        data: {
          entries: [
            {
              id: crypto.randomUUID(),
              kind: 'rest-day',
              name: 'Harbour closed (demo)',
              startsOn: belgianDay(2),
              endsOn: belgianDay(2),
              origin: null,
              worksiteId: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
            },
          ],
        },
      });
      expect(added.status()).toBe(201);
    });
    const problems = collectProblems(page);
    await signInAs(page, /Robin Worker/);
    const plan = page.getByRole('region', { name: 'Your plan' });
    await expect(plan.locator('[data-site-days-off]')).toContainText('Harbour closed (demo)');
    await expect(plan).toContainText('Only that site is closed.');
    await expectNoAxeViolations(page);
    expect(problems).toEqual([]);
  });
});
