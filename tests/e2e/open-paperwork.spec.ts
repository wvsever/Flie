import { expect, test } from './fixtures';
import {
  asAdmin,
  collectProblems,
  expectNoAxeViolations,
  setCompanyChoices,
  signInAs,
} from './support';

// ADR 0171 (BC49, BC52, BC63, BC86). Every site, person and device is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROOFER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const today = new Date().toISOString().slice(0, 10);
const day = (shift: number): string =>
  new Date(Date.parse(today) + shift * 86_400_000).toISOString().slice(0, 10);

test('an administrator sees the paperwork that is still open', async ({ page, baseURL }) => {
  const problems = collectProblems(page);
  await setCompanyChoices(baseURL, { wasteRegister: true, privacyLog: true });
  await asAdmin(baseURL, async (api, headers) => {
    const save = async (method: 'post' | 'put', path: string, data: object) => {
      const saved = await api[method](`/api/v1${path}`, { data, headers });
      expect(saved.ok(), `${path}: ${await saved.text()}`).toBe(true);
    };
    await save('post', `/worksites/${HARBOUR}/waste-removals`, {
      id: crypto.randomUUID(),
      removedOn: day(-10),
      stream: 'rubble',
      carrier: 'own',
    });
    await save('post', '/privacy-log', {
      id: crypto.randomUUID(),
      kind: 'request',
      receivedOn: day(-1),
      requestType: 'access',
      who: 'Jan Janssens (demo)',
    });
    const product = crypto.randomUUID();
    await save('post', '/hazardous-products', {
      id: product,
      name: 'Example PU foam',
      diisocyanates: 'yes',
    });
    await save('put', `/worksites/${HARBOUR}/products/${product}`, {});
    const id = crypto.randomUUID();
    const file = {
      worksiteId: HARBOUR,
      employerId: ROOFER,
      orderId: null,
      agreed: null,
      missing: 'Nobody came (demo)',
      since: day(-20),
      days: [],
      snagIds: [],
      linePositions: [],
    };
    await save('post', '/shortcomings', { id, ...file });
    await save('put', `/shortcomings/${id}`, {
      ...file,
      sentOn: day(-15),
      termOn: day(-2),
      version: 1,
    });
  });

  await signInAs(page, /Alex Admin/);
  await page.goto('/');
  const reminder = page.locator('[data-office-reminder]');
  await expect(reminder).toContainText('1 waste removal without a receipt recorded');
  await expect(reminder).toContainText('Privacy request: answer by');
  await expect(reminder).toContainText('1 term you gave a subcontractor or supplier has passed');
  await expect(reminder).toContainText('1 hazardous product in use without a safety data sheet');
  await expect(reminder).not.toContainText('Janssens');
  await expect(reminder).not.toContainText('PU foam');
  await expectNoAxeViolations(page);
  await reminder.getByRole('link', { name: /waste removal/ }).click();
  await expect(page.getByRole('heading', { name: 'Waste removals' })).toBeVisible();

  // The site's supervisor sees the line of their own site, without the office's other ones.
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/');
  const mine = page.locator('[data-site-paperwork]');
  await expect(mine).toContainText('1 waste removal without a receipt recorded');
  await expect(mine.getByRole('listitem')).toHaveCount(1);
  await expect(reminder).toHaveCount(0);
  await expectNoAxeViolations(page);
  await mine.getByRole('link', { name: /waste removal/ }).click();
  await expect(page.getByRole('heading', { name: 'Waste removals' })).toBeVisible();
  expect(problems).toEqual([]);
});
