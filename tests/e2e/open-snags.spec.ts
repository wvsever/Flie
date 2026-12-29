import { expect, test } from './fixtures';
import {
  asAdmin,
  collectProblems,
  expectNoAxeViolations,
  installedForOffline,
  signInAs,
} from './support';

test.use({ freshDataPerTest: true });

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';

// BC19, ADR 0040: one company's snags on every site together, for the office and for supervisors.
test("the office finds one company's snags on all sites; a supervisor sees their own sites", async ({
  page,
  baseURL,
}) => {
  const problems = collectProblems(page);
  await asAdmin(baseURL, async (api, headers) => {
    for (const [site, location, responsibleEmployerId] of [
      [HARBOUR, 'Chimney (demo)', ROOFING],
      [HARBOUR, 'Hall floor (demo)', null],
      [YARD, 'Gutter (demo)', ROOFING],
    ] as const) {
      const response = await api.post(`/api/v1/worksites/${site}/snags`, {
        headers,
        data: {
          id: crypto.randomUUID(),
          location,
          description: 'To put right (demo)',
          responsibleEmployerId,
        },
      });
      expect(response.status()).toBe(201);
    }
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Open snags on all sites' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Open snags on all sites');
  const rows = page.locator('[data-snag]');
  await expect(rows).toHaveCount(3);
  await page.getByLabel('To be fixed by').selectOption(ROOFING);
  await expect(rows).toHaveCount(2);
  await expect(rows.filter({ hasText: 'Gutter (demo)' })).toBeVisible();
  await expectNoAxeViolations(page);
  // On paper only that company's list, one table per site.
  await page.evaluate(() => {
    window.print = () => undefined;
  });
  await page.getByRole('button', { name: 'Print this list' }).click();
  const paper = page.locator('.print-area.printing');
  await expect(paper).toHaveCount(1);
  await page.emulateMedia({ media: 'print' });
  await expect(paper.getByRole('table')).toHaveCount(2);
  await expect(paper).not.toContainText('Hall floor (demo)');
  await expect(page.getByLabel('To be fixed by')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await expect(paper).toHaveCount(0);
  await rows.getByRole('link', { name: 'Chimney (demo)' }).click();
  await expect(page).toHaveURL(new RegExp(`/sites/${HARBOUR}#snag-`));

  await page.context().clearCookies();
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/open-snags');
  await expect(rows).toHaveCount(2);
  await expect(rows.filter({ hasText: 'Gutter (demo)' })).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('without a signal the page shows the list the phone last read', async ({
  browser,
  baseURL,
}) => {
  await asAdmin(baseURL, async (api, headers) => {
    const response = await api.post(`/api/v1/worksites/${HARBOUR}/snags`, {
      headers,
      data: {
        id: crypto.randomUUID(),
        location: 'Cellar (demo)',
        description: 'Damp wall (demo)',
        responsibleEmployerId: ROOFING,
      },
    });
    expect(response.status()).toBe(201);
  });
  const context = await browser.newContext({ serviceWorkers: 'allow' });
  const phone = await context.newPage();
  await signInAs(phone, /Alex Admin/);
  await installedForOffline(phone);
  await phone.goto('/open-snags');
  await phone.waitForFunction(() => navigator.serviceWorker.controller !== null);
  const row = phone.locator('[data-snag]').filter({ hasText: 'Cellar (demo)' });
  await expect(row).toBeVisible();

  await context.setOffline(true);
  await phone.reload();
  await expect(phone.locator('[data-kept]')).toContainText('No signal.');
  await expect(row).toBeVisible();
  await expectNoAxeViolations(phone);
  await context.setOffline(false);
  await expect(phone.locator('[data-kept]')).toHaveCount(0);
  await expect(row).toBeVisible();
  await context.close();
});
