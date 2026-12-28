import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

/** Harbour Lane 12 (demo), from database/seed/demo.sql: Sam supervises it. */
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
/** Harbour Lane yard (demo): nobody supervises it, so Sam may not read its diary. */
const YARD_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';

test.describe.configure({ mode: 'serial' });

test('a supervisor opens the site diary from the site page and writes the day’s weather and note', async ({
  browser,
}) => {
  const stamp = String(Date.now());
  const note = `Formwork on the east wall finished (${stamp}).`;

  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  const problems = collectProblems(sam);
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR_SITE}`);
  await sam.getByRole('link', { name: 'Site diary' }).click();
  await expect(sam.getByRole('heading', { name: 'Site diary', level: 1 })).toBeVisible();
  await expect(sam.getByText('Harbour Lane 12 (demo)').filter({ visible: true })).toBeVisible();

  // What Flie did not record is said, never left blank.
  const work = sam.getByRole('region', { name: 'Work' });
  await expect(work).toContainText('No deliveries recorded.');
  await expect(sam.getByRole('region', { name: 'Crew and hours' })).toBeVisible();
  await expectNoAxeViolations(sam);

  const entry = sam.getByRole('region', { name: 'Weather and note' });
  await entry.getByLabel('Weather', { exact: true }).selectOption('rain');
  await entry.getByLabel('Note for the day').fill(note);
  await entry.getByRole('button', { name: 'Save' }).click();
  await expect(entry.getByRole('status')).toContainText('Saved.');
  await expect(entry).toContainText('Last changed by Sam Supervisor (demo)');
  await expectNoAxeViolations(sam);

  // On paper: the saved note, people per company and no names.
  await expect(work).toContainText('No material booked on this day.');
  await sam.evaluate(() => {
    window.print = () => undefined;
  });
  await sam.getByRole('button', { name: 'Print this day' }).click();
  await expect(sam.locator('body.printing-area')).toHaveCount(1);
  await sam.emulateMedia({ media: 'print' });
  const paper = sam.locator('.print-area.printing');
  await expect(paper).toBeVisible();
  await expect(paper).toContainText(note);
  await expect(paper).not.toContainText('Sam Supervisor');
  await sam.screenshot({ path: 'test-results/site-diary-print.png' });
  await sam.emulateMedia({ media: 'screen' });
  await sam.evaluate(() => window.dispatchEvent(new Event('afterprint')));

  // The day before has no entry of its own.
  await sam.getByRole('button', { name: /Day before/ }).click();
  await expect(entry.getByLabel('Note for the day')).toHaveValue('');
  await sam.getByRole('button', { name: /Day after/ }).click();
  await expect(entry.getByLabel('Note for the day')).toHaveValue(note);

  // Another site's diary is not his to read.
  await sam.goto(`/sites/${YARD_SITE}/diary`);
  await expect(sam.getByRole('alert')).toBeVisible();
  await expect(sam.getByRole('region', { name: 'Weather and note' })).toHaveCount(0);

  // The office reads the same entry.
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR_SITE}/diary`);
  await expect(admin.getByLabel('Note for the day')).toHaveValue(note);
  await expect(admin.getByLabel('Weather', { exact: true })).toHaveValue('rain');

  expect(problems.filter((problem) => !problem.includes('404'))).toEqual([]);
  await samContext.close();
  await adminContext.close();
});

// BC37 (ADR 0051 amendment): off by default; a foreman's ticks land in the day's entry.
test('the office switches the cold and heat list on and a supervisor ticks a cold day', async ({
  browser,
}) => {
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/settings/choices');
  const choice = admin.getByLabel('A tick list of measures for a day marked as cold or hot');
  await choice.check();
  await admin.getByRole('button', { name: 'Save' }).click();
  await expect(admin.getByText('Choices saved.')).toBeVisible();

  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR_SITE}/diary`);
  await sam.getByLabel('Cold or hot day').selectOption('hot');
  await sam.getByLabel('Cold or hot day').selectOption('cold');
  const drinks = sam.getByLabel(/^Warm drinks/);
  await drinks.check();
  await expectNoAxeViolations(sam);
  await sam.getByRole('button', { name: 'Save' }).click();
  await expect(sam.getByText('Saved.')).toBeVisible();
  await sam.reload();
  await expect(drinks).toBeChecked();

  // Unmarked and off again, so the other browser project starts from the same place.
  await sam.getByLabel('Cold or hot day').selectOption('');
  await sam.getByRole('button', { name: 'Save' }).click();
  await expect(sam.getByText('Saved.')).toBeVisible();
  await choice.uncheck();
  await admin.getByRole('button', { name: 'Save' }).click();
  await expect(admin.getByText('Choices saved.')).toBeVisible();
  await sam.reload();
  await expect(sam.getByLabel('Note for the day')).toBeVisible();
  await expect(sam.getByLabel('Cold or hot day')).toHaveCount(0);
  await samContext.close();
  await adminContext.close();
});

test('a worker has no site diary', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  await page.goto(`/sites/${HARBOUR_SITE}/diary`);
  await expect(page.getByRole('heading', { name: 'Site diary' })).toHaveCount(0);
});

// BC7 (ADR 0051 amendment): a week of the diary on one paper, for a customer.
test('a supervisor reads and prints several days of the diary without names', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR_SITE}/diary`);
  const note = `Scaffold taken down (${String(Date.now())}).`;
  const entry = page.getByRole('region', { name: 'Weather and note' });
  await entry.getByLabel('Note for the day').fill(note);
  await entry.getByRole('button', { name: 'Save' }).click();
  await expect(entry.getByRole('status')).toContainText('Saved.');

  await page.getByRole('link', { name: 'Several days on one page' }).click();
  await expect(
    page.getByRole('heading', { name: 'Site diary of several days', level: 1 }),
  ).toBeVisible();
  const today = page.getByRole('region').filter({ hasText: note });
  await expect(today).toHaveCount(1);
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/site-diary-period.png', fullPage: true });

  await page.evaluate(() => {
    window.print = () => undefined;
  });
  await page.getByRole('button', { name: 'Print this period' }).click();
  await expect(page.locator('body.printing-area')).toHaveCount(1);
  await page.emulateMedia({ media: 'print' });
  const paper = page.locator('.print-area.printing');
  await expect(paper).toContainText(note);
  await expect(paper).not.toContainText('Sam Supervisor');
  await page.screenshot({ path: 'test-results/site-diary-period-print.png' });
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));

  // A longer period than allowed is refused in words.
  await page.getByLabel('First day').fill('2026-01-01');
  await page.getByRole('button', { name: 'Show', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('at most 31 days');

  await page.goto(`/sites/${YARD_SITE}/diary-period`);
  await expect(page.getByRole('alert')).toBeVisible();
  expect(problems.filter((problem) => !problem.includes('404'))).toEqual([]);
});
