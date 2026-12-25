import { expect, test, type Page } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// Goes offline: the app must come from the service worker, as on a phone.
test.use({ serviceWorkers: 'allow' });

test.describe.configure({ mode: 'serial' });

const card = (page: Page) => page.getByRole('region', { name: 'Working time' });

/** How many files of the app the service worker has still to cache; runs in the page. */
async function filesToCache(): Promise<number> {
  const manifest = (await (await fetch('/ngsw.json')).json()) as {
    assetGroups: { installMode: string; urls: string[] }[];
  };
  const files = manifest.assetGroups
    .filter((group) => group.installMode === 'prefetch')
    .flatMap((group) => group.urls);
  const found = await Promise.all(files.map((url) => caches.match(url)));
  return files.length === 0 ? -1 : found.filter((response) => response === undefined).length;
}

async function serverEvents(page: Page): Promise<number> {
  return page.evaluate(async () => {
    const response = await fetch('/api/v1/me/time');
    const body = (await response.json()) as { events: unknown[] };
    return body.events.length;
  });
}

test('airplane mode: open the app offline, start work, survive a restart and sync on reconnect', async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await signInAs(page, /Sam Supervisor/);
  await expect(card(page).getByRole('button', { name: 'Start work' })).toBeVisible();
  await page.evaluate(async () => navigator.serviceWorker.ready);
  // On localhost the worker answers nothing until it has cached every file of the app, about 300,
  // so wait for that before the reload. Elsewhere it caches in the background.
  await expect.poll(() => page.evaluate(filesToCache), { timeout: 60_000 }).toBe(0);
  await page.reload(); // now controlled by the service worker, with the day cached
  await expect(card(page).getByRole('button', { name: 'Start work' })).toBeVisible({
    timeout: 15_000,
  });
  const before = await serverEvents(page);

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { name: /Hello, Sam/ })).toBeVisible();
  await expect(page.getByRole('region', { name: /Your site/ })).toContainText(
    'Harbour Lane 12 (demo)',
  );
  await card(page).getByRole('button', { name: 'Start work' }).click();
  await expect(card(page).getByRole('status').first()).toContainText('Working since');
  await expect(card(page)).toContainText('1 action(s) recorded on this device');
  await expectNoAxeViolations(page);

  // Close the app and open it again, still offline: the tap is still there.
  await page.close();
  const reopened = await context.newPage();
  await reopened.goto('/');
  await expect(card(reopened)).toContainText('1 action(s) recorded on this device');
  await expect(card(reopened).getByRole('status').first()).toContainText('Working since');

  await context.setOffline(false);
  await reopened.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(card(reopened)).not.toContainText('recorded on this device');
  expect(await serverEvents(reopened)).toBe(before + 1);

  await card(reopened).getByRole('button', { name: 'Stop work' }).click();
  await expect(card(reopened).getByRole('status').first()).toContainText('You are not working.');
});

test.describe('without the service worker', () => {
  test.use({ serviceWorkers: 'block' });

  test('a response lost after the server committed is resent and recorded once', async ({
    page,
  }) => {
    await signInAs(page, /Sam Supervisor/);
    await expect(card(page).getByRole('button', { name: 'Start work' })).toBeVisible();
    const before = await serverEvents(page);

    // The phone's own sends fail; only the test's marked request below gets through.
    await page.route('**/api/v1/me/time-events', (route) =>
      route.request().headers()['x-test-direct'] === '1'
        ? route.continue()
        : route.abort('internetdisconnected'),
    );
    await card(page).getByRole('button', { name: 'Start work' }).click();
    await expect(card(page)).toContainText('1 action(s) recorded on this device');
    expect(await serverEvents(page)).toBe(before);

    // The exact stored request reaches the server, as if its answer had been lost on the way back.
    const status = await page.evaluate(async () => {
      const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const open = indexedDB.open('flie', 1);
        open.onsuccess = () => {
          resolve(open.result);
        };
        open.onerror = () => {
          reject(new Error('no device store'));
        };
      });
      const action = await new Promise<{ path: string; body: unknown } | undefined>((resolve) => {
        const store = db.transaction('device').objectStore('device');
        const keys = store.getAllKeys();
        keys.onsuccess = () => {
          const key = keys.result.find(
            (candidate) => typeof candidate === 'string' && candidate.startsWith('outbox:'),
          );
          if (key === undefined) {
            resolve(undefined);
            return;
          }
          const value = store.get(key);
          value.onsuccess = () => {
            resolve(value.result as { path: string; body: unknown });
          };
        };
      });
      if (action === undefined) return 0;
      const response = await fetch(`/api/v1${action.path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-test-direct': '1' },
        body: JSON.stringify(action.body),
      });
      return response.status;
    });
    expect(status).toBe(201);
    expect(await serverEvents(page)).toBe(before + 1);

    // The phone sends it again: the server replays its first answer and records nothing new.
    await page.unroute('**/api/v1/me/time-events');
    await card(page).getByRole('button', { name: 'Send now' }).click();
    await expect(card(page)).not.toContainText('recorded on this device');
    expect(await serverEvents(page)).toBe(before + 1);

    await card(page).getByRole('button', { name: 'Stop work' }).click();
    await expect(card(page).getByRole('status').first()).toContainText('You are not working.');
  });

  test('signing out with unsent actions asks first, and another member never sees them', async ({
    page,
    context,
  }) => {
    await signInAs(page, /Sam Supervisor/);
    await expect(card(page).getByRole('button', { name: 'Start work' })).toBeVisible();
    await context.setOffline(true);
    await card(page).getByRole('button', { name: 'Start work' }).click();
    await expect(card(page)).toContainText('1 action(s) recorded on this device');
    // Block sending before reconnecting, or the reconnect would send it at once.
    await page.route('**/api/v1/me/time-events', (route) => route.abort('internetdisconnected'));
    await context.setOffline(false);
    await page.getByLabel('Account menu').click();
    let warned = '';
    page.once('dialog', (dialog) => {
      warned = dialog.message();
      void dialog.accept();
    });
    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    expect(warned).toContain('have not been sent yet');

    await page.getByRole('button', { name: /Robin Worker/ }).click();
    await expect(page.getByRole('heading', { name: /Hello, Robin/ })).toBeVisible();
    await expect(card(page)).not.toContainText('recorded on this device');

    // Back as Sam, the action is still there and is sent.
    await page.unroute('**/api/v1/me/time-events');
    await page.getByLabel('Account menu').click();
    await page.getByRole('button', { name: 'Sign out' }).click();
    await page.getByRole('button', { name: /Sam Supervisor/ }).click();
    await expect(card(page)).not.toContainText('recorded on this device');
    await expect(card(page).getByRole('status').first()).toContainText('Working since');
    await card(page).getByRole('button', { name: 'Stop work' }).click();
    await expect(card(page).getByRole('status').first()).toContainText('You are not working.');
  });
});
