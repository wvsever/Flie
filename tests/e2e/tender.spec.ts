import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC58, ADR 0126: an administrator marks a quotation as a public tender, reads the last days and
// prepares a letter. Synthetic data; nothing is sent.

test('an administrator follows a public tender on its quotation', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const quotation = await page.evaluate(async (tag) => {
    const send = async (path: string, body: unknown): Promise<unknown> => {
      const response = await fetch(`/api/v1${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
      return response.json();
    };
    const project = (await send('/projects', { label: `Tender ${tag} (demo)` })) as { id: string };
    const id = crypto.randomUUID();
    await send('/quotations', {
      id,
      revisionId: crypto.randomUUID(),
      projectId: project.id,
      title: 'School kitchen (synthetic)',
    });
    return id;
  }, tag);

  await page.goto(`/quotations/${quotation}`);
  const card = page.getByRole('region', { name: 'Public tender' });
  await card.getByText('Public tender', { exact: true }).click();
  await card.getByLabel('Authority', { exact: true }).fill('Example Town (synthetic)');
  await card.getByLabel('Procedure', { exact: true }).selectOption('open');
  await card.getByLabel('Last day to submit').fill('2027-03-10');
  await card.getByLabel(/^Estimated value/).fill('220000');
  await card.getByLabel('Date of the letter that you were not chosen').fill('2027-04-12');
  await card.getByLabel(/^Amount awarded/).fill('120000');
  await card.getByRole('button', { name: 'This is a public tender' }).click();
  await expect(card.getByText('Tender saved.')).toBeVisible();
  const dates = card.locator('[data-tender-dates]');
  await expect(dates).toContainText('Report errors in the documents by: 28 Feb 2027');
  await expect(dates).toContainText('Your price binds you at least until: 8 Jun 2027');
  await expect(dates).toContainText('Ask for the reasons by: 12 May 2027');
  await expectNoAxeViolations(page);

  await card.getByLabel(/^Amount awarded/).fill('220000');
  await card.getByRole('button', { name: 'Save tender' }).click();
  await expect(dates).toContainText('say whether this is a tender in the special sectors');
  await card.getByLabel(/^Special sectors/).selectOption('no');
  await card.getByRole('button', { name: 'Save tender' }).click();
  await expect(dates).toContainText('the authority sends its reasons itself');

  await card.getByRole('button', { name: 'Request for the reasons' }).click();
  const letter = card.getByRole('article', { name: 'Request for the reasons' });
  await expect(letter).toContainText('By letter of 12 Apr 2027');
  await card.getByRole('button', { name: 'Price justification' }).click();
  await expect(card.getByRole('article', { name: 'Price justification' })).toBeVisible();
  await expectNoAxeViolations(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()?.width ?? 0,
  );

  // A worker reaches neither the tender nor the list.
  await signInAs(page, /Robin Worker/);
  const statuses = await page.evaluate(
    async (id) =>
      Promise.all(
        [`/api/v1/quotations/${id}/tender`, '/api/v1/tenders'].map(
          async (path) => (await fetch(path)).status,
        ),
      ),
    quotation,
  );
  expect(statuses).toEqual([403, 403]);
});
