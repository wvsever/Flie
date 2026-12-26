import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// BC37 and BC73, ADR 0200: what a supervisor enters from the site. Every person and event is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

test.describe.configure({ mode: 'serial' });

test('a supervisor enters an accident and a theft from the site, and the office finds both', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, {
    accidentLog: true,
    siteAccidentEntry: true,
    siteDamageEntry: true,
  });
  const problems = collectProblems(page);
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  await page.getByRole('link', { name: 'Report an accident or damage' }).click();
  const accident = page.getByRole('region', { name: 'Accident', exact: true });
  await expect(accident.getByRole('note')).toContainText('phone the office at once');
  await accident.getByLabel('Time', { exact: true }).fill('00:01');
  await accident.getByLabel(/^Worker/).selectOption({ index: 1 });
  await accident.getByLabel(/^What the worker was doing/).fill('Climbing a ladder (demo)');
  await accident.getByLabel('What went wrong').fill('The ladder slid away (demo)');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/site-report.png', fullPage: true });
  await accident.getByRole('button', { name: 'Send to the office' }).click();
  await expect(page.getByRole('status')).toContainText('in its log');

  const damage = page.getByRole('region', { name: 'Damage or theft' });
  await damage.getByLabel('What happened').selectOption('theft');
  await damage.getByLabel('What was damaged or stolen, and how').fill('Two saws gone (demo)');
  await damage.getByRole('button', { name: 'Send to the office' }).click();
  await expect(page.getByRole('status')).toContainText('You can still add photos');
  await damage
    .getByLabel('Add a photo of the damage')
    .setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: PNG });
  await expect(page.getByRole('status')).toContainText('Photo sent.');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);

  await signInAs(page, /Alex Admin/);
  await page.goto('/accidents');
  await expect(
    page.getByRole('listitem').filter({ hasText: 'Entered from the site by Sam' }).first(),
  ).toBeVisible();
  await page.goto('/damage-files');
  await expect(
    page.getByRole('listitem').filter({ hasText: 'Entered from the site by Sam' }).first(),
  ).toContainText('Theft');
});
