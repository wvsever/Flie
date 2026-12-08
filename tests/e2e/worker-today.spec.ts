import type { Response } from '@playwright/test';
import { expect, test, type Page } from './fixtures';
import { expectNoAxeViolations, setWorkerScreens, signInAs } from './support';

// A worker's Today stays simple (ADR 0045 amendment of 6 December 2026): with a new
// installation's choices it shows the day and the time card, and checking in and out stays one
// tap at the same place. The extra cards appear once the administrator switches them on.
test.describe.configure({ mode: 'serial' });

const EXTRA_CARDS = ['Expenses', 'Time off', 'Snag list', 'Mileage'];

async function startTop(page: Page): Promise<number> {
  const start = page.getByRole('button', { name: 'Start work' });
  await expect(start).toBeVisible();
  const box = await start.boundingBox();
  if (box === null) throw new Error('Start work has no box');
  return Math.round(box.y);
}

test('with the defaults, Today has no extra card and check-in and out stay one tap', async ({
  page,
}) => {
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  for (const name of EXTRA_CARDS)
    await expect(page.getByRole('region', { name, exact: true })).toHaveCount(0);
  // Nothing to show: no empty work-order card and no connection row while the service answers.
  await expect(page.getByText('No work orders for today')).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Connection' })).toHaveCount(0);
  await expectNoAxeViolations(page);

  const top = await startTop(page);
  // On a phone the button is on the first screen, without scrolling.
  const viewport = page.viewportSize();
  if (viewport !== null) expect(top).toBeLessThan(viewport.height);
  // The UI is optimistic; the next serial test must see the persisted stopped session.
  const timeEvent = (response: Response): boolean =>
    new URL(response.url()).pathname === '/api/v1/me/time-events' &&
    response.request().method() === 'POST';
  const [started] = await Promise.all([
    page.waitForResponse(timeEvent),
    page.getByRole('button', { name: 'Start work' }).click(),
  ]);
  expect(started.ok(), `HTTP ${started.status()}`).toBe(true);
  const stop = page.getByRole('button', { name: 'Stop work' });
  await expect(stop).toBeVisible();
  const [stopped] = await Promise.all([page.waitForResponse(timeEvent), stop.click()]);
  expect(stopped.ok(), `HTTP ${stopped.status()}`).toBe(true);
  await expect(page.getByRole('button', { name: 'Start work' })).toBeVisible();
  expect(await startTop(page)).toBe(top);
});

test('with the choices on, the extra cards appear below the time card', async ({
  page,
  baseURL,
}) => {
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  const before = await startTop(page);
  await setWorkerScreens(baseURL, true);
  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('region', { name: 'Expenses', exact: true })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Time off', exact: true })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Snag list', exact: true })).toBeVisible();
  // Each extra card is below the time card: the Start button has not moved.
  expect(await startTop(page)).toBe(before);
  await expectNoAxeViolations(page);
  await setWorkerScreens(baseURL, false);
});

test('the connection row says when the phone goes offline, and goes when it is back', async ({
  page,
  context,
}) => {
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  const connection = page.getByRole('region', { name: 'Connection' });
  await expect(connection).toHaveCount(0);
  await context.setOffline(true);
  await expect(connection.getByRole('status')).toContainText('This phone is offline.');
  await context.setOffline(false);
  await expect(connection).toHaveCount(0);
});
