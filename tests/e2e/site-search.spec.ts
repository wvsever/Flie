import { expect, test, type Page, type Route } from '@playwright/test';
import { expectNoAxeViolations, signInAs } from './support';

test.describe.configure({ mode: 'serial' });
// Requests from a service worker bypass page.route; these tests serve the site list themselves.
test.use({ serviceWorkers: 'block' });

/** 40 synthetic open sites; none exists in the database, so nothing is ever started at them. */
const FORTY = [
  ...Array.from({ length: 38 }, (_, index) => ({
    id: `00000000-0000-4000-8000-${String(index + 1).padStart(12, '0')}`,
    label: `Search demo site ${String(index + 1).padStart(2, '0')}`,
    latitude: null,
    longitude: null,
  })),
  {
    id: '00000000-0000-4000-8000-000000000039',
    label: 'Chaussée de Mons 12 (search demo)',
    latitude: null,
    longitude: null,
  },
  {
    id: '00000000-0000-4000-8000-000000000040',
    label: 'CHAUSSEE depot (search demo)',
    latitude: null,
    longitude: null,
  },
];

const card = (page: Page) => page.getByRole('region', { name: 'Working time' });
const count = (page: Page) => card(page).locator('.chooser [role="status"][aria-live="polite"]');

async function serveForty(page: Page): Promise<void> {
  await page.route('**/api/v1/site-labels', (route: Route) =>
    route.fulfill({ json: { sites: FORTY } }),
  );
}

async function openChooser(page: Page): Promise<void> {
  await card(page).getByRole('button', { name: 'Change site' }).click();
  await expect(card(page).getByLabel('Search demo site 01')).toBeVisible();
}

test('a worker narrows 40 sites by typing, ignoring case and accents', async ({ page }) => {
  await serveForty(page);
  await signInAs(page, /Robin Worker/);
  await openChooser(page);
  const search = card(page).getByRole('searchbox', { name: 'Search sites' });
  await expect(search).toBeVisible();
  // Planned sites, 40 others and "choose later".
  const options = card(page).getByRole('radio');
  const all = await options.count();
  expect(all).toBeGreaterThanOrEqual(42);

  await search.fill('chaussee');
  await expect(count(page)).toHaveText('Other sites matching: 2 of 40');
  await expect(card(page).getByLabel('Chaussée de Mons 12 (search demo)')).toBeVisible();
  await expect(card(page).getByLabel('CHAUSSEE depot (search demo)')).toBeVisible();
  await expect(card(page).getByLabel('Search demo site 01')).toHaveCount(0);
  await expect(card(page).getByLabel('Harbour Lane 12 (demo)')).toBeVisible();
  await expect(card(page).getByLabel('Not known yet, choose later')).toBeVisible();
  await expect(options).toHaveCount(all - 38);
  await expectNoAxeViolations(page);

  await search.fill('nowhere at all');
  await expect(count(page)).toHaveText('No other site matches "nowhere at all".');
  await expect(card(page).getByLabel('Harbour Lane 12 (demo)')).toBeVisible();
  await expect(card(page).getByLabel('Not known yet, choose later')).toBeVisible();
  await expect(options).toHaveCount(all - 40);

  await search.fill('');
  await expect(count(page)).toHaveText('');
  await expect(options).toHaveCount(all);
  await card(page).getByRole('button', { name: 'Cancel' }).click();
  await expect(card(page).getByRole('status').first()).toContainText('You are not working.');
});

test('the search works offline from the list the phone saw last', async ({ page }) => {
  await serveForty(page);
  await signInAs(page, /Robin Worker/);
  await openChooser(page); // stores the list on the device
  await card(page).getByRole('button', { name: 'Cancel' }).click();

  await page.unroute('**/api/v1/site-labels');
  await page.route('**/api/v1/site-labels', (route: Route) => route.abort('internetdisconnected'));
  await page.reload();
  await openChooser(page);
  await card(page).getByRole('searchbox', { name: 'Search sites' }).fill('MONS 12');
  await expect(count(page)).toHaveText('Other sites matching: 1 of 40');
  await expect(card(page).getByLabel('Chaussée de Mons 12 (search demo)')).toBeVisible();
  await card(page).getByRole('button', { name: 'Cancel' }).click();
});

test('search, choose and confirm by keyboard, with the count announced politely', async ({
  page,
}) => {
  await serveForty(page);
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  const changeSite = card(page).getByRole('button', { name: 'Change site' });
  await changeSite.focus();
  await page.keyboard.press('Enter');
  const search = card(page).getByRole('searchbox', { name: 'Search sites' });
  await expect(card(page).getByLabel('Search demo site 01')).toBeVisible();
  await page.waitForLoadState('networkidle');

  // Tab from the chooser's first control until the search field has focus.
  for (
    let step = 0;
    step < 10 && !(await search.evaluate((e) => e === document.activeElement));
    step += 1
  )
    await page.keyboard.press('Tab');
  await expect(search).toBeFocused();
  const ring = await search.evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(ring).not.toBe('none');

  await page.keyboard.type('chaussée mons');
  await expect(count(page)).toHaveText('Other sites matching: 1 of 40');
  await expect(count(page)).toHaveAttribute('aria-live', 'polite');
  // Enter in the field does not submit or close anything.
  await page.keyboard.press('Enter');
  await expect(search).toBeFocused();

  // Tab enters the radio group (at the checked option), and the arrow keys move through it.
  const target = card(page).getByLabel('Chaussée de Mons 12 (search demo)');
  await page.keyboard.press('Tab');
  for (let step = 0; step < 10 && !(await target.isChecked()); step += 1)
    await page.keyboard.press('ArrowDown');
  await expect(target).toBeChecked();
  await expect(target).toBeFocused();

  const use = card(page).getByRole('button', { name: 'Use this site' });
  for (
    let step = 0;
    step < 10 && !(await use.evaluate((e) => e === document.activeElement));
    step += 1
  )
    await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(card(page).locator('.time-site')).toContainText(
    'at Chaussée de Mons 12 (search demo)',
  );
  await expect(card(page).locator('.time-status')).toBeFocused();
  // The chosen site is only on this page; Start work is not pressed, so nothing is recorded.
});
