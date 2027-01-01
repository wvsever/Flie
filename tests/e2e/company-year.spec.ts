import { expect, test } from './fixtures';
import {
  belgianDay,
  collectProblems,
  expectNoAxeViolations,
  setCompanyChoices,
  signInAs,
} from './support';

test.use({ freshDataPerTest: true });

const shift = (days: number): string =>
  new Date(Date.parse(belgianDay()) + days * 86_400_000).toISOString().slice(0, 10);
const YARD = 'Yard in Aalst (demo)';

// BC100 and BC120, ADRs 0230 and 0233: an own yard at the Flemish limits and its fire file.
test('an own yard: counts beside the limits, a day that comes back, the fire file', async ({
  page,
}) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/company-papers');
  await page.getByRole('link', { name: 'Our own yards and buildings' }).click();
  await expect(page.getByText('No place recorded yet.')).toBeVisible();
  await page.getByLabel('Name of the place').fill(YARD);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const yard = page.getByRole('region', { name: YARD });
  await expect(yard.locator('[data-count="vehicleCount"]')).toContainText('not known');

  await yard.getByRole('button', { name: `Fill in the counts of ${YARD}` }).click();
  await yard.getByLabel('Vans, lorries and trailers').fill('2');
  await yard.getByLabel('Diesel, gas oil and heating oil (kg)').fill('100');
  await yard.getByLabel('Gas bottles (litres of water content)').fill('300');
  await yard.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(yard.locator('[data-count="vehicleCount"]')).toContainText('Below the first limit.');
  await expect(yard.locator('[data-count="dieselKg"]')).toContainText('whether the flame symbol');
  await expect(yard.locator('[data-count="gasLitres"]')).toContainText('limit of class 3.');
  await expect(yard).toContainText('Ask the municipality or your environment adviser');
  await expectNoAxeViolations(page);

  await yard.getByRole('button', { name: `Add a date for ${YARD}` }).click();
  await yard.getByLabel('Next day (optional)').fill(shift(10));
  await yard.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(yard.locator('[data-check]')).toContainText('Soon');

  await yard.getByRole('link', { name: 'Fire file' }).click();
  await expect(page.getByText('Last exercise: not known.')).toBeVisible();
  const checks = page.getByRole('region', { name: 'Checks' });
  await checks.getByRole('button', { name: `Add a date for ${YARD}` }).click();
  await checks.getByLabel('Last done on (optional)').fill(belgianDay());
  await checks.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(checks.locator('[data-check]')).toContainText('Check by ');

  const drills = page.getByRole('region', { name: 'Evacuation exercises' });
  await drills.getByLabel('Held on').fill(shift(-30));
  await drills.getByLabel('How many people took part (optional)').fill('12');
  await drills.getByRole('button', { name: 'Save', exact: true }).click();
  await drills.getByRole('button', { name: /^Report of the evacuation exercise of/ }).click();
  await expect(page.locator('.office-paper')).toContainText('12 people took part');
  await expect(page.getByText(/^Next exercise by/).first()).toBeVisible();

  const parts = page.getByRole('region', { name: 'Parts of the file' });
  await parts.getByRole('button', { name: 'Fill in Exceptions you were granted' }).click();
  await parts.getByLabel('Why it is not for us').fill('We never asked for one');
  await parts.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(parts.locator('[data-left]')).toContainText('We never asked for one');
  await expect(parts.locator('[data-part]')).toHaveCount(10);
  // The plan itself, stored encrypted and only downloaded.
  await parts.getByRole('button', { name: 'Fill in Evacuation plan' }).click();
  await parts.getByLabel('Where it is').fill('Red folder (demo)');
  await parts.getByRole('button', { name: 'Save', exact: true }).click();
  const plan = parts.locator('[data-part="evacuation-plan"]');
  await plan.getByText(/^\s*Add the paper itself/).click();
  await plan.locator('input[type=file]').setInputFiles({
    name: 'plan.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic evacuation plan'),
  });
  const paper = plan.getByRole('link', { name: /^Download PDF/ });
  await expect(paper).toBeVisible();
  const download = page.waitForEvent('download');
  await paper.click();
  expect((await download).suggestedFilename()).toMatch(/^fire.*\.pdf$/);
  await expectNoAxeViolations(page);

  await page.goto('/');
  await page.getByRole('link', { name: 'Days at your own buildings: 1' }).click();
  await expect(page.getByRole('heading', { name: 'Our own yards and buildings' })).toBeVisible();
  expect(problems).toEqual([]);
});

// BC105, ADR 0231: a payment plan with a day missed, and a line switched on and off.
test('our pay days: a line, a payment plan and a tick', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/office-year');
  await page.getByRole('link', { name: 'Our pay days' }).click();
  await expect(page.getByText('Nothing in the coming months.')).toBeVisible();
  await page.getByRole('button', { name: 'Remind me of Social security advance' }).click();
  await expect(page.getByRole('status').first()).toContainText('Flie now reminds you');
  const days = page.locator('[data-pay-day]');
  await expect(days.filter({ hasText: 'Social security advance' }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Remind me of Social security advance' }).click();
  await expect(days).toHaveCount(0);

  const plan = page.getByRole('region', { name: 'Add a payment plan or another day' });
  await plan.getByLabel('First day').fill(shift(-3));
  await plan.getByLabel('How many months').fill('3');
  await plan.getByLabel('Amount in euro (optional)').fill('625');
  await plan.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(days).toHaveCount(3);
  await expect(days.first()).toContainText('Day passed');
  await expect(days.first()).toContainText('Ask whoever agreed the plan');
  await expectNoAxeViolations(page);
  await days.first().getByRole('button', { name: /^Tick/ }).click();
  await days.first().getByRole('button', { name: 'Save', exact: true }).click();
  await expect(days).toHaveCount(2);
  await expect(page.locator('[data-ticked]')).toContainText('€625.00');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});

// BC115, ADR 0232: off by default; the demo company of these tests is small.
test('how many people we are: off, then an estimate', async ({ page, baseURL }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/headcount');
  await expect(page.getByText('This estimate is switched off.')).toBeVisible();
  await expectNoAxeViolations(page);
  await setCompanyChoices(baseURL, { headcountNotice: true });
  await page.reload();
  await expect(page.locator('[data-average]')).toContainText('Average over the last year');
  await expect(page.locator('[data-limit="20"]')).toHaveText('20 people: not near.');
  await expect(page.getByText('This is an estimate from the periods')).toBeVisible();
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});
