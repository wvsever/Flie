import type { APIRequestContext } from '@playwright/test';
import { expect, test } from './fixtures';
import { asAdmin, belgianDay, expectNoAxeViolations, signInAs } from './support';

/** Extra work of the project that the customer approved on paper today. */
async function approvedExtra(
  api: APIRequestContext,
  headers: Record<string, string>,
  projectId: string,
): Promise<void> {
  const send = async (method: string, path: string, data: object): Promise<void> => {
    const answer = await api.fetch(`/api/v1/${path}`, { method, headers, data });
    expect(answer.ok(), `${method} ${path}`).toBe(true);
  };
  const [id, revisionId, taxCodeId, lineId] = Array.from({ length: 4 }, () => crypto.randomUUID());
  const label = `Term ${String(taxCodeId).slice(0, 8)}`;
  await send('POST', 'tax-codes', { id: taxCodeId, label, rateBasisPoints: 2100 });
  await send('POST', 'quotations', { id, revisionId, projectId, title: 'Roof window' });
  const line = {
    id: lineId,
    kind: 'other',
    description: 'Roof window',
    quantityThousandths: 1000,
    unit: 'piece',
    unitPriceCents: 90_000,
    unitCostCents: null,
    taxCodeId,
  };
  const revision = `quotation-revisions/${String(revisionId)}`;
  await send('PUT', revision, { version: 1, lines: [line] });
  await send('PUT', `${revision}/state`, { version: 2, state: 'in-review' });
  await send('PUT', `quotations/${String(id)}/extra`, { version: 0, customerId: null });
  await send('PUT', `${revision}/approval`, { version: 3, answeredOn: belgianDay() });
}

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
    await approvedExtra(api, headers, projectId);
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
  const reason = page.getByLabel('Why you need the extra days');
  await reason.fill('The customer ordered a dormer.');
  await page.getByRole('button', { name: 'Put in the reason' }).click();
  await expect(reason).toHaveValue(/ordered a dormer\.\nYou approved the extra work “Roof window”/);
  await page.getByLabel('Extra days to ask for').fill('2');
  await expect(letter).toContainText('The customer ordered a dormer.');
  await expect(letter).toContainText('the term then ends on 30 Apr 2026 instead of 28 Apr 2026');
  await expectNoAxeViolations(page);

  // Noted in the list, with the answer; the term follows only what the office fills in.
  await page.getByRole('button', { name: 'Note this in the list of requests' }).click();
  const requests = page.getByRole('region', { name: 'Extra days you asked for' });
  await expect(requests.locator('#term-request-askedOn')).toBeFocused();
  await expect(requests.getByLabel('Days you asked for')).toHaveValue('2');
  await requests.getByRole('button', { name: 'Save' }).click();
  await expect(requests.locator('[data-request]')).toContainText('No answer noted yet.');
  await expect(requests.locator('[data-request]')).toContainText(
    'About the extra work “Roof window”.',
  );
  await expect(page.locator('[data-asked-before]')).toContainText(': 2');
  await requests.getByRole('button', { name: /^Change Extra days asked/ }).click();
  // The form shows the request in the next frame; what is typed before that is lost.
  await expect(requests.getByRole('heading', { name: 'Change the request' })).toBeVisible();
  await requests.getByLabel('Days the customer agreed to').fill('1');
  await requests.getByLabel('Day of the answer').fill(belgianDay());
  await requests.getByRole('button', { name: 'Save' }).click();
  await expect(requests.locator('[data-more-agreed]')).toContainText('the term above counts 0');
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

  // Completed two days after the end, at an amount per day from the contract.
  await page.getByLabel('Day the works were completed').fill('2026-04-30');
  await page.getByLabel('What a day of delay costs under the contract').fill('50');
  await page.locator('section[aria-labelledby="term-facts"] button[type=submit]').click();
  await expect(status).toContainText('At €50.00 per calendar day, this delay comes to €100.00.');
  await expectNoAxeViolations(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.waitForLoadState('networkidle');
  await expect(line).toHaveCount(0);
});
