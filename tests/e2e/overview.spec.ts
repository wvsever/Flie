import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('a supervisor sees what needs attention at their site and opens it from the overview', async ({
  browser,
}) => {
  const title = `Overview check ${String(Date.now())} (demo)`;
  // An administrator plans the order; Robin completes it.
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  const orders = admin.getByRole('region', { name: 'Work orders' });
  await orders.getByLabel('Title').fill(title);
  await orders.getByRole('button', { name: 'Create' }).click();
  const row = orders.getByRole('listitem').filter({ hasText: title });
  await row.getByLabel('Assign to').selectOption({ label: 'Robin Worker (demo)' });
  await row.getByRole('button', { name: 'Assign' }).click();
  await expect(row).toContainText('For Robin Worker (demo)');
  await adminContext.close();

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await expect(worker.getByRole('region', { name: 'Overview' })).toHaveCount(0);
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await mine.getByRole('button', { name: 'Start' }).click();
  await mine.getByRole('button', { name: 'Mark complete' }).click();
  await mine.getByRole('button', { name: 'Send' }).click();
  await expect(mine).toContainText('Completed');
  // Shown at once, before the server has it: closing the page now could lose it.
  await expect(mine).not.toContainText('Waiting to be sent');
  await workerContext.close();

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  const overview = supervisor.getByRole('region', { name: 'Overview' });
  await expect(overview).toContainText(/As of \d{2}:\d{2}/);
  await expect(overview).toContainText('Working now');
  await expectNoAxeViolations(supervisor);
  await overview.getByRole('link', { name: title }).click();
  await expect(supervisor).toHaveURL(new RegExp(`/sites/${HARBOUR}$`));
  await expect(
    supervisor
      .getByRole('region', { name: 'Work orders' })
      .getByRole('listitem')
      .filter({ hasText: title }),
  ).toContainText('Completed');
  await supervisorContext.close();
});

test('the overview lists obligations per site, keeps a missing declaration unknown and names its sources', async ({
  browser,
}) => {
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  // Today counts them per site inside the overview; the whole card has its own page.
  const today = admin
    .getByRole('region', { name: 'Overview' })
    .getByRole('region', { name: 'Obligations today' });
  await expect(today).toContainText('Harbour Lane yard (demo) ·');
  await expect(today).toContainText('not decided yet');
  await admin.getByRole('link', { name: 'Reasons, next steps and evidence' }).click();
  await expect(admin).toHaveURL(/\/obligations$/);
  const obligations = admin.getByRole('region', { name: 'Obligations', exact: true });
  await expect(obligations).toContainText('Harbour Lane renovation (demo)');
  // The yard has no declaration of works: every attendance rule stays not decided, under one reason.
  const yard = obligations.locator('.site').filter({ hasText: 'Harbour Lane yard (demo)' });
  const missing = yard.getByRole('listitem').filter({
    hasText: 'This site has no declaration of works for this day',
  });
  await expect(missing).toContainText('Daily presence in Checkinatwork (CIAW)');
  await expect(missing).toContainText('Not decided yet');
  await missing
    .getByRole('link', { name: 'record the declaration of works for this site' })
    .click();
  await expect(admin).toHaveURL(/\/sites\/8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02$/);
  await admin.goBack();
  // Keep the yard's result as evidence: it is listed with who kept it and takes no status.
  await yard.getByRole('button', { name: 'Keep as evidence' }).click();
  await expect(yard).toContainText('Kept. It will not change');
  await expect(yard.getByText(/Kept as evidence \(\d+\)/)).toBeVisible();
  await expect(yard).toContainText('Kept ');
  await expect(yard).toContainText('by Alex Admin (demo)');
  await expect(yard).toContainText('Not required when kept, so it takes no status.');
  await obligations.getByText('Rules and sources').click();
  await expect(
    obligations.getByRole('link', { name: /Welfare Act of 4 August 1996/ }).first(),
  ).toBeVisible();
  // The declaration of works cites its law since ADR 0042.
  await expect(
    obligations.getByRole('link', { name: /Act of 27 June 1969, art\. 30bis/ }),
  ).toBeVisible();
  await expect(obligations).not.toContainText(/compliant/i);
  await expectNoAxeViolations(admin);
  await adminContext.close();

  // A supervisor sees only the site they supervise, without the administrator's links.
  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto('/obligations');
  const theirs = supervisor.getByRole('region', { name: 'Obligations', exact: true });
  await expect(theirs).toContainText('Harbour Lane 12 (demo)');
  await expect(theirs).not.toContainText('Harbour Lane yard (demo)');
  await supervisorContext.close();
});

test('each person on site sees only their own duties; the office sees everyone on each site', async ({
  browser,
}) => {
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  // Read a fresh answer in Robin's signed-in browser, after sign-in has finished navigating.
  // A response captured during navigation can lose its body in Chromium before it is read.
  const { status, body } = await worker.evaluate(async () => {
    const response = await fetch('/api/v1/me/compliance', { cache: 'no-store' });
    return { status: response.status, body: await response.text() };
  });
  // Robin's own answer holds only his sites and his own duties, never anyone else's.
  expect(status, body).toBe(200);
  const text = JSON.stringify(JSON.parse(body) as unknown);
  for (const other of ['Kim Roofer', 'Sam Supervisor', 'contractValue'])
    expect(text).not.toContain(other);
  // Harbour Lane has no declaration recorded, so his duty there is not known yet: that is the
  // office's to settle, once, on Obligations, so Today shows him no card and no question (ADR 0025
  // amendment of 4 December 2026).
  expect(text).toContain('"state":"unknown"');
  await expect(worker.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(worker.getByRole('region', { name: 'My duties today' })).toHaveCount(0);
  await expect(worker.getByText('Not known yet')).toHaveCount(0);
  await expectNoAxeViolations(worker);
  await workerContext.close();

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/obligations');
  const harbour = admin
    .getByRole('region', { name: 'Obligations', exact: true })
    .locator('.site')
    .filter({ hasText: 'Harbour Lane 12 (demo)' });
  await harbour.getByText(/People on site \(\d+\)/).click();
  const people = harbour.locator('flie-compliance-people');
  await expect(people).toContainText('Robin Worker (demo)');
  await expect(people).toContainText('Kim Roofer (demo, no login)');
  await expect(people).toContainText('Sam Supervisor (demo)');
  await expect(people).toContainText('Listed from assignments');
  await expectNoAxeViolations(admin);
  await adminContext.close();
});

test('previous day, today and next day share one row on a narrow phone, in French', async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await signInAs(page, /Sam Supervisor/);
  await page.evaluate(() => {
    localStorage.setItem('flie.language', 'fr');
  });
  await page.goto('/obligations');
  const days = page.getByRole('group', { name: /jour|day/i });
  await days.getByRole('button', { name: 'Jour précédent' }).click();
  // Away from today, all three buttons show.
  const buttons = days.getByRole('button');
  await expect(buttons).toHaveCount(3);
  const tops = await buttons.evaluateAll((all) =>
    all.map((button) => Math.round(button.getBoundingClientRect().top)),
  );
  expect(new Set(tops).size, `buttons at ${tops.join(', ')}`).toBe(1);
  await expect(buttons.nth(1)).toHaveText('Aujourd’hui');
  // The arrows keep their words as names.
  await expect(days.getByRole('button', { name: 'Jour suivant' })).toBeVisible();
  const widths = await buttons.evaluateAll((all) =>
    all.map((button) => button.scrollWidth - button.clientWidth),
  );
  expect(widths, 'a label is wider than its button').toEqual([0, 0, 0]);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await context.close();
});
