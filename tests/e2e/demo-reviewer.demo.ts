import { devices, expect, test, type Page } from '@playwright/test';
import { reviewerPort } from '../../playwright.demo.config';
import { collectProblems, expectNoAxeViolations } from './support';

// The authenticated shared demo (DEMO-AUTH) on a phone: a reviewer signs in, chooses an
// invented person, switches from the banner, and a tab left on the previous person catches up
// instead of acting as them. The loopback development reviewer stands in for Google and
// Microsoft, whose flows need real registrations in staging.
const BASE = `http://127.0.0.1:${String(reviewerPort)}`;

const { viewport, userAgent, deviceScaleFactor, isMobile, hasTouch } = devices['Pixel 7'];
test.use({ viewport, userAgent, deviceScaleFactor, isMobile, hasTouch, baseURL: BASE });

async function choose(page: Page, role: string, name: RegExp): Promise<void> {
  await page.getByText(role, { exact: true }).click();
  await page.getByRole('button', { name }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hello');
}

test('a reviewer chooses, switches and signs out; a stale tab catches up', async ({
  page,
  context,
}) => {
  const problems = collectProblems(page);
  await page.goto('/');
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Try Flie');
  // No one-click people on the authenticated demo: only a sign-in.
  await expect(page.locator('.role-choice')).toHaveCount(0);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  await expect(page).toHaveURL(/\/persona$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choose who to be');
  await expectNoAxeViolations(page);

  // On a laptop, switching role tabs changes how many people show; the tabs must stay put.
  // The small seed has one person per role, so grow the list as a longer role would.
  await page.setViewportSize({ width: 1440, height: 900 });
  const tabs = page.locator('.persona-tabs');
  const before = await tabs.boundingBox();
  await page.locator('flie-persona-list').evaluate((list) => {
    (list as HTMLElement).style.minHeight = '420px';
  });
  expect((await tabs.boundingBox())?.y).toBe(before?.y);
  await page.locator('flie-persona-list').evaluate((list) => {
    (list as HTMLElement).style.minHeight = '';
  });
  await page.setViewportSize(viewport);
  await choose(page, 'Worker', /Continue as Robin/);
  const banner = page.getByRole('complementary', { name: 'Public demo' });
  await expect(banner).toContainText('Acting as Robin');
  await expect(banner).toContainText('Worker');

  // Switch from the banner without signing in again; the role applies at once.
  await banner.getByRole('link', { name: 'Switch person' }).click();
  await expect(page.locator('[aria-current="true"]')).toContainText('Robin');
  await choose(page, 'Administrator', /Continue as Alex/);
  await expect(banner).toContainText('Administrator');
  await expect(page.getByRole('navigation', { name: 'Main' })).toContainText('Plan');

  // A second tab switches to the supervisor; the first still shows the administrator.
  const other = await context.newPage();
  await other.goto('/persona');
  await choose(other, 'Supervisor', /Continue as Sam/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Sites' }).click();
  // The first tab's next request names the old persona and is refused; it re-reads the
  // session and shows who it now acts as instead of carrying on as the administrator.
  await expect(banner).toContainText('Supervisor');
  await other.close();

  await page.locator('summary[aria-label="Account menu"]').click();
  await page.getByRole('button', { name: 'Sign out of the demo' }).click();
  await expect(page).toHaveURL(/\/sign-in\?signedOut=1$/);
  expect(await (await page.request.get('/api/v1/session')).json()).toEqual({ user: null });
  // Only the deliberate stale-tab refusal may appear as a failed request.
  expect(problems.filter((problem) => !problem.includes('409'))).toEqual([]);
});
