import { expect, test } from './fixtures';
import {
  asAdmin,
  collectProblems,
  expectNoAxeViolations,
  setCompanyChoices,
  signInAs,
} from './support';

// ADR 0067 amendment: a supervisor reads on the site page what the customer accepted, without a
// price, once an administrator switched it on. Everything here is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';

test.use({ freshDataPerTest: true });

test('a supervisor sees the accepted work without prices once it is switched on', async ({
  page,
  baseURL,
}) => {
  await asAdmin(baseURL, async (api, headers) => {
    const send = async (
      method: 'POST' | 'PUT',
      path: string,
      data: Record<string, unknown>,
    ): Promise<void> => {
      const response = await api.fetch(`/api/v1${path}`, { method, data, headers });
      expect(response.ok(), await response.text()).toBe(true);
    };
    const [taxCodeId, id, revisionId] = [
      crypto.randomUUID(),
      crypto.randomUUID(),
      crypto.randomUUID(),
    ];
    await send('POST', '/tax-codes', {
      id: taxCodeId,
      label: 'Rate (demo)',
      rateBasisPoints: 2100,
    });
    await send('POST', '/quotations', {
      id,
      revisionId,
      projectId: PROJECT,
      title: 'Bathroom (demo)',
    });
    const line = { id: crypto.randomUUID(), kind: 'material', description: 'Wall tiles (demo)' };
    await send('PUT', `/quotation-revisions/${revisionId}`, {
      version: 1,
      lines: [
        {
          ...line,
          quantityThousandths: 18_500,
          unit: 'square-metre',
          unitPriceCents: 3995,
          unitCostCents: 2750,
          taxCodeId,
        },
      ],
    });
    await send('PUT', `/quotation-revisions/${revisionId}/state`, {
      version: 2,
      state: 'in-review',
    });
    await send('PUT', `/quotation-revisions/${revisionId}/state`, {
      version: 3,
      state: 'accepted',
    });
  });

  const problems = collectProblems(page);
  await signInAs(page, /Sam Supervisor/);
  const card = page.getByRole('region', { name: 'What the customer accepted' });
  const answered = (): Promise<unknown> =>
    page.waitForResponse((response) => response.url().endsWith('/quoted-work'));
  const off = answered();
  await page.goto(`/sites/${HARBOUR}`);
  await off;
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(card).toHaveCount(0);

  await setCompanyChoices(baseURL, { siteQuotedWork: true });
  await page.reload();
  await expect(card).toContainText('Bathroom (demo)');
  await expect(card).toContainText('Wall tiles (demo)');
  await expect(card).toContainText('18.5');
  await expect(card).not.toContainText('€');
  // The whole price: the card also shows a time, which can hold the same digits.
  await expect(card).not.toContainText(/39[.,]95/);
  await expectNoAxeViolations(page);
  await card.screenshot({ path: 'test-results/site-quoted-work.png' });
  expect(problems).toEqual([]);
});
