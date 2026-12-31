import { expect, test } from './fixtures';
import { belgianDay, expectNoAxeViolations, setWorkerScreens, signInAs } from './support';

/** Days well ahead, different per browser project, since the projects share one database. */
function requestedDays(project: string): { first: string; last: string } {
  const offset = project === 'mobile-chromium' ? 40 : 50;
  const day = (n: number): string =>
    new Date(Date.now() + (offset + n) * 86_400_000).toISOString().slice(0, 10);
  return { first: day(0), last: day(2) };
}

// A worker's phone shows these only when the company switches them on (ADR 0045, 6 December
// 2026); a new installation has them off.
test.beforeEach(async ({ baseURL }) => {
  await setWorkerScreens(baseURL, true);
});

test('a worker asks for time off, an administrator approves it, and the worker sees the answer', async ({
  browser,
}, testInfo) => {
  const { first, last } = requestedDays(testInfo.project.name);
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await worker.waitForLoadState('networkidle');
  const timeOff = worker.getByRole('region', { name: 'Time off' });
  await timeOff.getByRole('button', { name: 'Ask for time off' }).click();
  await timeOff.getByLabel('Reason').selectOption({ label: 'Compensatory rest day' });
  await timeOff.getByLabel('First day').fill(first);
  await timeOff.getByLabel('Last day').fill(last);
  await timeOff.getByRole('button', { name: 'Send request' }).click();
  await expect(timeOff.getByRole('status')).toContainText('Request sent.');
  await expect(timeOff).toContainText('Compensatory rest day');
  await expect(timeOff).toContainText('3 whole day(s)');
  await expect(timeOff).toContainText('Waiting');
  await expectNoAxeViolations(worker);

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  // A shift already planned on the first requested day: approving removes it in the same step
  // (ADR 0024 amendment). Each browser project plans its own hour, as they share one database.
  const hour = testInfo.project.name === 'mobile-chromium' ? '09' : '07';
  const form = admin.getByRole('region', { name: 'Add to the plan' });
  await form.getByLabel('Worker').selectOption({ label: 'Robin Worker (demo)' });
  await form.getByLabel('Site').selectOption({ label: 'Harbour Lane 12 (demo)' });
  await form.getByLabel('Date').fill(first);
  await form.getByLabel('From').fill(`${hour}:00`);
  await form.getByLabel('Until', { exact: true }).fill(`${hour}:30`);
  await form.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(admin.getByRole('status').filter({ hasText: 'Shift added.' })).toBeVisible();
  // The requests are read when the page opens.
  await admin.reload();
  const review = admin.getByRole('region', { name: 'Time-off requests' });
  await expect(review).toContainText('Robin Worker (demo)');
  await expect(review).toContainText('Compensatory rest day');
  const mine = review.locator('li.request').filter({ hasText: `${hour}:00–${hour}:30` });
  await expect(mine).toContainText('Overlaps planned shifts');
  await expectNoAxeViolations(admin);
  await mine
    .getByRole('button', {
      name: 'Approve the request of Robin Worker (demo) and remove the overlapping shifts',
    })
    .click();
  await expect(review.getByRole('status')).toContainText('the overlapping shifts are removed');
  await expect(review).toContainText('Approved and not yet over');

  await worker.reload();
  await expect(timeOff).toContainText('Approved');
  // Approved and not yet started: the worker can still withdraw it.
  await expect(
    timeOff.getByRole('button', { name: /Cancel the request for/ }).first(),
  ).toBeEnabled();
  await adminContext.close();
  await workerContext.close();
});

test('the time-off form fits a narrow phone: date and time boxes stay inside the card and radios keep their size', async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  const timeOff = page.getByRole('region', { name: 'Time off' });
  await timeOff.getByRole('button', { name: 'Ask for time off' }).click();
  await timeOff.getByRole('radio', { name: 'Part of each day' }).check();
  const card = await timeOff.boundingBox();
  if (card === null) throw new Error('The time-off card is not visible.');
  for (const label of ['First day', 'Last day', 'From', 'Until']) {
    const box = await timeOff.getByLabel(label, { exact: true }).boundingBox();
    if (box === null) throw new Error(`${label} is not visible.`);
    expect(box.x + box.width, `${label} sticks out of the card`).toBeLessThanOrEqual(
      card.x + card.width,
    );
  }
  for (const name of ['Whole days', 'Part of each day']) {
    const radio = await timeOff.getByRole('radio', { name }).boundingBox();
    expect(radio?.width ?? Infinity, `${name} radio is stretched`).toBeLessThan(40);
  }
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await context.close();
});

test('a holiday over a company day off names the day for the worker and the administrator, as advice only', async ({
  browser,
}, testInfo) => {
  // ADR 0024, amendment "days that are not holiday days". Invented names; dates per project.
  const project = testInfo.project.name;
  const offset = project === 'mobile-chromium' ? 80 : 90;
  const day = (n: number): string =>
    new Date(Date.now() + (offset + n) * 86_400_000).toISOString().slice(0, 10);
  const [first, off, last] = [day(0), day(1), day(2)];
  const name = `Example holiday (${project})`;

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/plan/calendar');
  const file = admin.getByRole('region', { name: 'Add from a file' });
  await file.getByLabel('Calendar file').setInputFiles({
    name: 'calendar.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(`start;end;kind;name\n${off};;public-holiday;${name}\n`),
  });
  await file.getByRole('button', { name: 'Add from the file (1)' }).click();
  await expect(admin.getByRole('status')).toContainText('Added from the file: 1.');

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await worker.waitForLoadState('networkidle');
  const timeOff = worker.getByRole('region', { name: 'Time off' });
  await timeOff.getByRole('button', { name: 'Ask for time off' }).click();
  await timeOff.getByLabel('Reason').selectOption({ label: 'Holiday' });
  await timeOff.getByLabel('First day').fill(first);
  await timeOff.getByLabel('Last day').fill(last);
  await expect(timeOff).toContainText(`${name} (public holiday)`);
  await expect(timeOff).toContainText('Flie does not count holiday days');
  await expect(timeOff).toContainText('A day of illness during a holiday is not a holiday day');
  await expectNoAxeViolations(worker);
  // Nothing holds the request back.
  await timeOff.getByRole('button', { name: 'Send request' }).click();
  await expect(timeOff.getByRole('status')).toContainText('Request sent.');

  await admin.goto('/plan');
  const review = admin.getByRole('region', { name: 'Time-off requests' });
  const mine = review.locator('li.request').filter({ hasText: name });
  await expect(mine).toContainText('not counted as holiday days');
  await expect(review.getByRole('heading', { name: /^Holiday in a row, \d{4}$/ })).toBeVisible();
  await expect(review).toContainText('or three for a worker under 18');
  await expectNoAxeViolations(admin);

  // Clean up: the request is refused and the day off removed, for the other tests.
  await mine.getByRole('button', { name: 'Refuse the request of Robin Worker (demo)' }).click();
  await expect(review.getByRole('status')).toContainText('Refused.');
  await admin.goto('/plan/calendar');
  const year = off.slice(0, 4);
  if (year !== belgianDay().slice(0, 4))
    await admin.getByRole('button', { name: `${year} →` }).click();
  await admin
    .getByRole('button', {
      name: new RegExp(`^Remove ${name.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')}`),
    })
    .click();
  await expect(admin.getByRole('status')).toContainText(`${name} removed.`);
  await adminContext.close();
  await workerContext.close();
});
