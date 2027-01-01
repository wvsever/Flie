import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from './fixtures';
import { belgianDay, collectProblems, expectNoAxeViolations, signInAs } from './support';

test.use({ freshDataPerTest: true });

// BC103, BC112, BC119, BC122 and BC123 (ADRs 0245 to 0249). Every site, person and number is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

const fits = (page: Page): Promise<boolean> =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

async function choose(page: Page, names: string[]): Promise<void> {
  await page.goto('/settings/choices');
  for (const name of names)
    await page
      .getByRole('region', { name, exact: true })
      .getByRole('radio', { name: /^Yes/ })
      .check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(
    page.getByRole('region', { name: names[0], exact: true }).locator('[data-changed]'),
  ).toContainText('Alex Admin');
}

test('a letter to the neighbours is made and delivered, and signs are put up', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await choose(page, ['Letters to the neighbours', 'Signs that keep parking places free']);
  const made = await page.evaluate(
    async ({ site, from, until }) =>
      (
        await fetch('/api/v1/site-permits', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            id: crypto.randomUUID(),
            worksiteId: site,
            kind: 'scaffold',
            label: null,
            reference: 'REF-1 (demo)',
            validFrom: from,
            validUntil: until,
          }),
        })
      ).status,
    { site: HARBOUR, from: belgianDay(20), until: belgianDay(40) },
  );
  expect(made).toBeLessThan(300);
  await page.goto(`/sites/${HARBOUR}`);
  await page.getByRole('link', { name: 'Letters and parking signs' }).click();

  const letters = page.getByRole('region', { name: 'Letter to the neighbours' });
  await letters.getByLabel('Street permit').selectOption({ index: 1 });
  await expect(letters.getByLabel('Start the letter names')).toHaveValue(belgianDay(20));
  await letters.getByLabel('What is done').fill('Scaffold on the pavement (demo)');
  await letters.getByLabel('Who to call').fill('Kim Example (demo)');
  await letters.getByLabel('Telephone number').fill('0000 00 00 01');
  await letters.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(letters.locator('[data-letter]')).toContainText('Not delivered yet.');
  await letters.getByText('Text for the board at the site').click();
  const board = letters.getByRole('article', { name: 'Text for the board at the site' });
  await letters.getByLabel('Company address on the board').fill('1 Example Street (demo)');
  await expect(board).toContainText('Tel. 0000 00 00 01');
  await expect(board).toContainText('1 Example Street (demo)');
  await expect(board).not.toContainText('Kim');
  await letters.getByRole('button', { name: /^Delivered today/ }).click();
  await expect(letters.locator('[data-delivered]')).toContainText('Delivered on');

  const signs = page.getByRole('region', { name: 'Signs that keep parking places free' });
  await signs.getByLabel('Street permit').selectOption({ index: 1 });
  await signs.getByLabel('Hours before the start, as in your permit').fill('24');
  await signs.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(signs.locator('[data-by]')).toContainText('Signs up by');
  await signs.getByRole('button', { name: /^They stand now/ }).click();
  await expect(signs.locator('[data-parking]')).toContainText('Up since');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/street.png', fullPage: true });

  page.on('dialog', (dialog) => void dialog.accept());
  await page.getByRole('button', { name: 'Remove every letter and sign of this site' }).click();
  await expect(letters.locator('[data-letter]')).toHaveCount(0);
  await expect(signs.locator('[data-parking]')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('a site connection that came late, and its check', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await choose(page, ['Site power and water']);
  await page.evaluate(async (id) => {
    const read = await fetch(`/api/v1/worksites/${id}`);
    const { version } = (await read.json()) as { version: number };
    const saved = await fetch(`/api/v1/worksites/${id}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ version, region: 'flanders' }),
    });
    if (!saved.ok) throw new Error(await saved.text());
  }, HARBOUR);
  await page.goto(`/sites/${HARBOUR}/power`);
  const form = page.getByRole('region', { name: 'Add a connection' });
  await form.getByLabel('Number of the quote or invoice').fill('Q-1 (demo)');
  await form.getByLabel('Agreed day').fill(belgianDay(-18));
  await form.getByLabel('Connected on').fill(belgianDay(-10));
  await form.getByRole('button', { name: 'Save', exact: true }).click();
  const card = page.getByRole('region', { name: 'Q-1 (demo)' });
  await expect(card).toContainText('No check of the installation recorded.');
  await card.getByRole('button', { name: /^Change/ }).click();
  await page.getByLabel('Installation checked on').fill(belgianDay(-10));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(card).toContainText('next check by');
  await page.goto('/');
  const line = page.locator('[data-street]').getByText('the power was connected 8 days late');
  await expect(line).toBeVisible();
  await line.click();
  await card.getByText('Letter to claim the compensation').click();
  const letter = card.getByRole('article', { name: 'Letter to claim the compensation' });
  await expect(letter).toContainText('factuur: Q-1 (demo)');
  expect(await fits(page)).toBe(true);
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/power.png', fullPage: true });
  await card.getByRole('button', { name: /^Change/ }).click();
  await page.getByLabel('Compensation claimed on').fill(belgianDay());
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(card).toContainText('must pay a complete claim');
  await expect(letter).toHaveCount(0);

  // Water has the same card, without a check or a claim.
  await form.getByLabel('For', { exact: true }).selectOption({ label: 'Water' });
  await expect(form.getByLabel('Installation checked on')).toHaveCount(0);
  await form.getByLabel('Number of the quote or invoice').fill('W-1 (demo)');
  await form.getByLabel('Connected on').fill(belgianDay(-10));
  await form.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Water: W-1 (demo)' })).toContainText(
    'Connected and not ended yet.',
  );
  expect(await fits(page)).toBe(true);
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});

test('a lorry’s tachograph, a driver’s card and the reminder', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await choose(page, ['Drivers’ tachograph cards']);
  await page.goto('/vehicles');
  await page.getByLabel('Name', { exact: true }).fill('Lorry (demo)');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByText('Lorry (demo)').first()).toBeVisible();
  await page.getByRole('link', { name: 'Tachographs' }).click();
  await page.getByRole('button', { name: /^Change: Lorry/ }).click();
  await page.getByLabel('Must its tachograph be used?').selectOption('yes');
  const vehicles = page.getByRole('region', { name: 'Vehicles', exact: true });
  await vehicles.getByLabel('Last downloaded on').fill(belgianDay(-70));
  await vehicles.getByRole('button', { name: 'Save', exact: true }).click();
  const lorry = page.locator('[data-vehicle]').filter({ hasText: 'Lorry (demo)' });
  await expect(lorry).toContainText('it was due by');

  const cards = page.getByRole('region', { name: 'Drivers’ cards' });
  await cards.getByLabel('Worker and period').selectOption({ index: 1 });
  await cards.getByLabel('Last downloaded on').fill(belgianDay());
  await cards.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(cards).toContainText('again by');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/tachographs.png', fullPage: true });

  await page.goto('/');
  await expect(page.locator('[data-tachographs]')).toContainText('Lorry (demo) (1)');
  await page.goto('/tachographs');
  await lorry.getByRole('button', { name: /^Downloaded today/ }).click();
  await expect(lorry).toContainText('again by');
  expect(problems).toEqual([]);
});

test('a tool goes to the Netherlands, comes back, and the list is downloaded', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/tools');
  await page.getByRole('link', { name: 'Own tools in another EU country' }).click();
  const form = page.getByRole('region', { name: 'Add a line' });
  await expect(form.getByLabel('Number', { exact: true })).toHaveValue('1');
  await form.getByLabel('What it is').fill('Mini crane (demo)');
  await form.getByLabel(/^Value/).fill('45000');
  await form.getByLabel('Quantity', { exact: true }).fill('2');
  await form.getByLabel('Left on').fill(belgianDay(-20));
  await form.getByLabel('Country').selectOption('NL');
  await form.getByLabel('Name and address where it goes').fill('Voorbeeldweg 1, Breda (demo)');
  await form.getByRole('button', { name: 'Save', exact: true }).click();
  const line = page.locator('[data-line]');
  await expect(line).toContainText('Still there');
  const back = line.getByRole('button', { name: /^It came back/ });
  await back.click();
  // The same form fills with the line first: a number typed before that would be replaced.
  await expect(page.getByLabel('How many came back')).toHaveValue('2');
  await page.getByLabel('How many came back').fill('1');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(line).toContainText('1 still there');
  await back.click();
  await expect(page.locator('[data-earlier]')).toContainText('1 came back on');
  await expect(page.getByLabel('How many came back')).toHaveValue('1');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(back).toHaveCount(0);
  await expect(line.locator('[data-state]')).toHaveText(/1 came back on .* · 1 came back on /);
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/equipment-abroad.png', fullPage: true });
  const saved = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download the list' }).click();
  expect(await readFile(await (await saved).path(), 'utf8')).toContain('"45000","EUR"');
  expect(problems).toEqual([]);
});
