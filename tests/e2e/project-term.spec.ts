import { expect, test } from './fixtures';
import { asAdmin, expectNoAxeViolations, signInAs } from './support';

// BC97, ADR 0222 amendment of 1 January 2027: the days of a private contract's term.
test('the office counts the days of a private contract', async ({ page, baseURL }) => {
  const label = `House ${test.info().project.name} ${String(Date.now())} (demo)`;
  const site = await asAdmin(baseURL, async (api, headers) => {
    const post = async (path: string, data: object): Promise<string> => {
      const made = await api.post(`/api/v1/${path}`, { headers, data });
      expect(made.ok()).toBe(true);
      return ((await made.json()) as { id: string }).id;
    };
    const projectId = await post('projects', { label });
    return post('worksites', { label: `Yard of ${label}`, address: '', projectId });
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  const row = page.locator('.row').filter({ hasText: label });
  await row.getByRole('link', { name: 'Days of the contract term' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Days of the contract term');
  await page.getByLabel('Length of the term, in days').fill('40');
  await page.getByRole('combobox', { name: 'Counted in' }).selectOption('working');
  await page.locator('#field-start-on').fill('2026-03-02');
  await page.locator('section[aria-labelledby="term-facts"] button[type=submit]').click();
  // Thirty-nine working days after 2 March 2026, without Easter Monday.
  const status = page.getByRole('region', { name: 'Where the term stands' });
  await expect(status).toContainText('27 Apr 2026');

  const weather = page.getByRole('region', { name: 'Bad-weather days' });
  await weather.getByLabel('Another accepted day').fill('2026-03-10');
  await weather.getByRole('button', { name: 'Add this day' }).click();
  await expect(weather.locator('[data-weather]')).toHaveCount(1);
  await expect(status).toContainText('28 Apr 2026');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  // The letter that confirms it, to print; e-mail is off until the company switches it on.
  await page.getByText('Confirm the accepted days to the customer').click();
  const letter = page.getByRole('article', { name: 'Letter to the customer' });
  await expect(letter).toContainText('10 Mar 2026');
  await expect(letter).toContainText('the term now ends on 28 Apr 2026');
  await expectNoAxeViolations(page);

  // Extra days for another reason: what the office types stands only in the letter.
  await page.getByText('Ask for extra days for another reason').click();
  await expect(letter).toHaveCount(0);
  await page.getByLabel('Why you need the extra days').fill('The customer ordered a dormer.');
  await page.getByLabel('Extra days to ask for').fill('2');
  await expect(letter).toContainText('The customer ordered a dormer.');
  await expect(letter).toContainText('the term then ends on 30 Apr 2026 instead of 28 Apr 2026');
  await expectNoAxeViolations(page);

  // The page of the site says where the term stands, as its supervisors see it.
  await page.goto(`/sites/${site}`);
  const card = page.getByRole('region', { name: 'Days of the contract term' });
  await expect(card).toContainText('28 Apr 2026');
  await expectNoAxeViolations(page);

  // The Overview names it until the works are noted as completed.
  await page.goto('/');
  const line = page.locator('[data-term-reminder] li').filter({ hasText: label });
  await expect(line).toContainText('the term ended on 28 Apr 2026');
  await line.getByRole('link').click();
  await page.getByLabel('Day the works were completed').fill('2026-04-20');
  await page.locator('section[aria-labelledby="term-facts"] button[type=submit]').click();
  await expect(status).toContainText('The works were completed on 20 Apr 2026');
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.waitForLoadState('networkidle');
  await expect(line).toHaveCount(0);
});
