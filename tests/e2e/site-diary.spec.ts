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
  await expect(sam.getByText('Harbour Lane 12 (demo)')).toBeVisible();

  // What Flie did not record is said, never left blank.
  const work = sam.getByRole('region', { name: 'Work' });
  await expect(work).toContainText('Quantities and deliveries: not recorded in Flie.');
  await expect(sam.getByRole('region', { name: 'Crew and hours' })).toBeVisible();
  await expectNoAxeViolations(sam);

  const entry = sam.getByRole('region', { name: 'Weather and note' });
  await entry.getByLabel('Weather', { exact: true }).selectOption('rain');
  await entry.getByLabel('Note for the day').fill(note);
  await entry.getByRole('button', { name: 'Save' }).click();
  await expect(entry.getByRole('status')).toContainText('Saved.');
  await expect(entry).toContainText('Last changed by Sam Supervisor (demo)');
  await expectNoAxeViolations(sam);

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

test('a worker has no site diary', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  await page.goto(`/sites/${HARBOUR_SITE}/diary`);
  await expect(page.getByRole('heading', { name: 'Site diary' })).toHaveCount(0);
});
