import { expect, test, type Page } from './fixtures';
import { belgianDay, expectNoAxeViolations, signInAs } from './support';

const fits = (page: Page): Promise<boolean> =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
/** A project marked as a public works contract, straight through the API; its id. */
const publicProject = (page: Page, label: string, contract: object = {}): Promise<string> =>
  page.evaluate(
    async ([name, extra]) => {
      const send = async (method: string, url: string, body: object): Promise<unknown> => {
        const response = await fetch(`/api/v1${url}`, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!response.ok) throw new Error(`${url}: ${await response.text()}`);
        return response.status === 204 ? null : response.json();
      };
      const { id } = (await send('POST', '/projects', { label: name })) as { id: string };
      await send('PUT', `/projects/${id}/public-contract`, {
        version: 0,
        authority: 'Town (synthetic)',
        buyer: 'authority',
        category: 'D',
        estimatedValueCents: 30_000_000,
        guaranteeBasisPoints: 500,
        warrantyMonths: 12,
        processingDays: 30,
        ...extra,
      });
      return id;
    },
    [label, contract] as const,
  );
const name = (what: string): string =>
  `${what} ${test.info().project.name} ${String(Date.now())} (demo)`;

// BC97 and BC117, ADRs 0221 and 0222: the days used, a stop by the authority and its letter.
test('the office follows the term of a public contract and a stop', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const label = name('Term');
  const id = await publicProject(page, label);
  await page.goto(`/projects/${id}/public-term`);
  await expect(page.getByText('Fill in the start day and the length of the term.')).toBeVisible();
  await page.locator('#field-start-on').fill('2026-03-02');
  await page.getByLabel('Length of the term, in days').fill('40');
  await page.getByRole('combobox', { name: 'Counted in' }).selectOption('working');
  await page.locator('section[aria-labelledby="term-facts"] button[type=submit]').click();
  // Thirty-nine working days after 2 March 2026, without Easter Monday.
  const status = page.getByRole('region', { name: 'Where the term stands' });
  await expect(status).toContainText('The term ended on');
  await expect(status).toContainText('27 Apr 2026');

  const stops = page.getByRole('region', { name: 'Stops by the authority' });
  await stops.getByLabel('First day without work').fill('2026-03-09');
  await stops.getByLabel('First day with work again').fill('2026-04-13');
  await stops.getByRole('button', { name: 'Save the stop' }).click();
  await expect(stops.locator('[data-stop]')).toHaveCount(1);
  await expect(page.getByRole('region', { name: 'When the authority is late' })).toBeVisible();
  const letters = page.getByRole('region', { name: 'Letters', exact: true });
  await letters.locator('#field-letter').selectOption('stop');
  await expect(letters).toContainText('Town (synthetic)');
  expect(await fits(page)).toBe(true);
  await expectNoAxeViolations(page);
  await page.reload();
  await expect(stops.locator('[data-stop]')).toHaveCount(1);

  // What was asked of the authority, still without an answer after two weeks.
  const requests = page.getByRole('region', { name: 'Extra days you asked for' });
  await requests.getByLabel('Day you asked').fill(belgianDay(-15));
  await requests.getByLabel('Days you asked for').fill('5');
  await requests.getByRole('button', { name: 'Save' }).click();
  await expect(requests.locator('[data-request]')).toContainText('No answer noted yet.');
  expect(await fits(page)).toBe(true);
  await expectNoAxeViolations(page);

  // The Overview names the term while no completion is noted, and the request.
  await page.goto('/');
  const reminder = page.locator('[data-term-reminder]');
  await expect(reminder).toContainText('the term ended on 27 Apr 2026');
  expect(await fits(page)).toBe(true);
  await expectNoAxeViolations(page);
  await expect(
    page.locator('[data-request-reminder]').getByRole('link', { name: label }),
  ).toHaveAttribute('href', `/projects/${id}/public-term`);
  await reminder.getByRole('link', { name: label }).click();
  await expect(status).toContainText('The term ended on');
});

// BC117, ADR 0221: a contract concluded long ago without an order to start.
test('the Overview says when the authority ordered no start', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const label = name('No start');
  await publicProject(page, label, { concludedOn: belgianDay(-200) });
  await page.goto('/');
  const line = page.locator('[data-authority-reminder] li').filter({ hasText: label });
  await expect(line).toContainText('no start was ordered');
  expect(await fits(page)).toBe(true);
  await expectNoAxeViolations(page);
  await line.getByRole('link', { name: label }).click();
  await expect(page.getByRole('region', { name: 'When the authority is late' })).toBeVisible();
});

// BC118, ADR 0223: a levy is held against the tenth day before the last day for tenders.
test('the office checks a new levy, and nothing of it is stored', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const id = await publicProject(page, name('Levy'));
  await page.goto(`/projects/${id}/public-levy`);
  await page.locator('#field-old-cost').fill('10');
  await page.locator('#field-new-cost').fill('12,50');
  await page.locator('#field-quantity').fill('100');
  await page.locator('#field-tenders-on').fill('2027-03-15');
  await page.locator('#field-levy-on').fill('2027-03-05');
  const answer = page.locator('section[aria-labelledby="levy-answer"]');
  await expect(answer).toContainText('€250');
  const before = await answer.textContent();
  await page.locator('#field-levy-on').fill('2027-03-06');
  await expect(answer).not.toHaveText(before ?? '');
  await page.getByRole('button', { name: 'Add another item' }).click();
  await expect(page.locator('#field-item-2')).toBeFocused();
  await page.locator('#field-old-cost-2').fill('1');
  await page.locator('#field-new-cost-2').fill('2');
  await page.locator('#field-quantity-2').fill('30');
  await expect(answer).toContainText('Together, 2 items: €280.00 extra.');
  expect(await fits(page)).toBe(true);
  await expectNoAxeViolations(page);
  await page.reload();
  await expect(page.locator('#field-old-cost')).toHaveValue('');
});

// BC114, ADR 0224: asked once at the final acceptance, kept as a reference, with the letter.
test('a finally accepted project becomes a reference with a certificate to ask', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const label = name('Reference');
  const id = await publicProject(page, label, {
    completedOn: belgianDay(-500),
    provisionalOn: belgianDay(-490),
    finalOn: belgianDay(-90),
  });
  await page.goto(`/projects/${id}/acceptance`);
  await expect(page.getByText('Keep this project as a reference?')).toBeVisible();
  await expectNoAxeViolations(page);
  await page.getByRole('link', { name: 'Keep as reference' }).click();
  await expect(page.locator('#reference-title')).toHaveValue(label);
  await page.locator('#reference-amountCents').fill('92000');
  await page.locator('section[aria-labelledby="reference-form"] button[type=submit]').click();
  const kept = page.locator('[data-reference]').filter({ hasText: label });
  await expect(kept).toContainText('Certificate not asked');
  await expect(page.locator('[data-waiting]').filter({ hasText: label })).toHaveCount(0);

  await kept.getByRole('button', { name: `Letter for ${label}` }).click();
  const letter = page.getByRole('region', { name: 'Request for a certificate' }).first();
  await letter.getByRole('combobox', { name: 'Language' }).selectOption('nl');
  await expect(letter).toContainText('Vraag om een attest van goede uitvoering');
  await expect(letter).toContainText(label);
  expect(await fits(page)).toBe(true);
  await expectNoAxeViolations(page);

  await page.goto(`/projects/${id}/acceptance`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText('Keep this project as a reference?')).toHaveCount(0);
});
