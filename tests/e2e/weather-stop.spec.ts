import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC6, ADR 0091: a weather stop recorded on site, also without a signal, and read by the office.

/** Harbour Lane 12 (demo), from database/seed/demo.sql: Sam supervises it. */
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test.describe.configure({ mode: 'serial' });

test('a supervisor records a weather stop without a signal, and the office reads it once', async ({
  browser,
}) => {
  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  const problems = collectProblems(sam);
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR_SITE}`);
  await sam.getByRole('link', { name: 'Weather stop' }).click();
  await expect(sam.getByRole('heading', { name: 'Weather stop', level: 1 })).toBeVisible();
  const form = sam.getByRole('region', { name: 'Record a weather stop' });
  const robin = form.getByRole('checkbox', { name: /Robin Worker/ });
  await expect(robin).toBeVisible();
  await expectNoAxeViolations(sam);
  const cards = sam.getByRole('region', { name: /stopped (since|from)/ });
  const before = await cards.count();

  // No signal: the stop waits on the phone.
  await samContext.setOffline(true);
  await form.getByLabel('Weather').selectOption('frost');
  // A minute after midnight has always passed, whatever the hour the test runs.
  await form.getByLabel('Work stopped at').fill('00:01');
  await robin.check();
  await form.getByRole('button', { name: 'Record weather stop' }).click();
  await expect(cards).toHaveCount(before + 1);
  await expect(sam.getByText('waiting to be sent')).toBeVisible();

  // The signal is back, but the network does not answer the first request yet, as on a real phone.
  await sam.route('**/api/v1/worksites/*/weather-stops', (route) => route.abort('failed'), {
    times: 1,
  });
  // It is sent once, and shown as recorded.
  await samContext.setOffline(false);
  await expect(sam.getByText('waiting to be sent')).toHaveCount(0);
  await expect(cards).toHaveCount(before + 1);
  await expect(cards.first()).toContainText('Recorded by Sam Supervisor (demo)');
  await expect(cards.first()).toContainText('Robin Worker (demo)');
  await expectNoAxeViolations(sam);

  // The office sees the month per worker, linked from the payroll page.
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/payroll');
  await admin.getByRole('link', { name: 'Hours lost to weather stops, per month' }).click();
  await expect(admin.getByRole('region', { name: 'Robin Worker (demo)' })).toContainText('Frost');
  await expectNoAxeViolations(admin);

  // Recorded by mistake: it stays readable on the site's day and leaves the month.
  await cards.first().getByRole('button', { name: 'Recorded by mistake' }).click();
  await expect(cards.first()).toContainText('It counts nowhere.');

  expect(
    problems.filter((problem) => !/ERR_INTERNET_DISCONNECTED|ERR_FAILED|404/.test(problem)),
  ).toEqual([]);
  await samContext.close();
  await adminContext.close();
});

test('the office switches on whole days not worked, and the site records one', async ({
  browser,
}) => {
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const problems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/settings/choices');
  const card = admin.getByRole('region', {
    name: 'Weather: told not to come or could not start',
  });
  const save = admin.getByRole('button', { name: 'Save the choices' });
  await card.getByRole('radio', { name: /^Yes: record it/ }).check();
  await expectNoAxeViolations(admin);
  await save.click();
  await expect(card.getByText('Alex Admin')).toBeVisible();

  await admin.goto(`/sites/${HARBOUR_SITE}/weather-stop`);
  const form = admin.getByRole('region', { name: 'Record a weather stop' });
  await form.getByLabel('What happened').selectOption('told-not-to-come');
  await expect(form.getByLabel('Work stopped at')).toHaveCount(0);
  await form.getByRole('checkbox', { name: /Robin Worker/ }).check();
  await form.getByRole('button', { name: 'Record the day' }).click();
  const day = admin.getByRole('region', { name: /told not to come/ });
  await expect(day).toContainText('Robin Worker (demo)');
  await expectNoAxeViolations(admin);

  await admin.goto('/payroll/weather-stops');
  await expect(admin.getByRole('region', { name: 'Robin Worker (demo)' })).toContainText(
    'told not to come',
  );
  const facts = admin.getByRole('region', { name: 'For the monthly notice to the RVA' });
  await expect(facts).toContainText('Royal decree of 14 November 2011, art. 1bis');
  // The number on the RVA's receipt is typed, stored encrypted, and removed again.
  const number = facts.getByLabel('RVA receipt number, Robin Worker (demo)');
  const keep = facts.getByRole('button', {
    name: 'Save the RVA receipt number of Robin Worker (demo)',
  });
  await expect(facts).toContainText('RVA receipt number: none typed');
  await number.fill('DEMO-0001');
  await keep.click();
  await expect(facts).toContainText('RVA receipt number typed by the office: DEMO-0001');
  await expectNoAxeViolations(admin);
  await number.fill('');
  await keep.click();
  await expect(facts).toContainText('RVA receipt number: none typed');
  const year = admin.getByRole('region', { name: 'Bad-weather days this service year' });
  await year.getByRole('button', { name: 'Count the days per worker' }).click();
  await expect(year).toContainText(/Days recorded: \d+/);
  await expectNoAxeViolations(admin);

  // The supervisor reads that day beside the week to approve. The time itself is added to the
  // server's answer here, so that no other test finds a changed week.
  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  await sam.route('**/api/v1/weather-stops?*', async (route) => {
    const response = await route.fetch();
    const body = (await response.json()) as {
      stops: { kind: string; workers: { recorded: unknown[] }[] }[];
    };
    const time = { startedAt: new Date().toISOString(), endedAt: null, here: true };
    for (const stop of body.stops) for (const worker of stop.workers) worker.recorded = [time];
    await route.fulfill({ response, json: body });
  });
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto('/timesheets');
  const week = sam.getByRole('listitem').filter({
    has: sam.getByRole('heading', { name: 'Robin Worker (demo)' }),
  });
  await expect(week).toContainText('Recorded as not worked because of the weather');
  await expectNoAxeViolations(sam);
  await samContext.close();

  // Leave the demo as it was: withdrawn, and the choice off again, which hides the day.
  await admin.goto(`/sites/${HARBOUR_SITE}/weather-stop`);
  await day.getByRole('button', { name: 'Recorded by mistake' }).click();
  await expect(day).toContainText('It counts nowhere.');
  await admin.goto('/settings/choices');
  await card.getByRole('radio', { name: /^No: record only/ }).check();
  await save.click();
  await admin.goto(`/sites/${HARBOUR_SITE}/weather-stop`);
  await expect(form).toBeVisible();
  await expect(day).toHaveCount(0);
  await expect(form.getByLabel('What happened')).toHaveCount(0);
  expect(problems).toEqual([]);
  await adminContext.close();
});

test('a worker has no weather-stop page', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  await page.goto(`/sites/${HARBOUR_SITE}/weather-stop`);
  await expect(page.getByRole('heading', { name: 'Weather stop' })).toHaveCount(0);
});
