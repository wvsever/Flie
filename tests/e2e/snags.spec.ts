import { expect, test, type Locator } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

/** Harbour Lane 12 (demo), from database/seed/demo.sql: Sam supervises, Robin works there. */
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
/** A real 1×1 PNG, so the browser decodes and re-encodes it like a camera photo. */
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

test.describe.configure({ mode: 'serial' });

async function openCount(list: Locator): Promise<number> {
  const text = (await list.getByRole('status').first().textContent()) ?? '';
  return Number(/(\d+) open/.exec(text)?.[1] ?? Number.NaN);
}

test('a worker records three snags offline, one is fixed with a photo, and the supervisor accepts it', async ({
  browser,
}) => {
  const stamp = String(Date.now());
  const rooms = ['Hall', 'Roof edge', 'Stairs'].map((room) => `${room} ${stamp}`);

  const robinContext = await browser.newContext();
  const robin = await robinContext.newPage();
  const robinProblems = collectProblems(robin);
  await signInAs(robin, /Robin Worker/);
  await robin
    .getByRole('region', { name: 'Snag list' })
    .getByRole('button', { name: /Open the snag list · Harbour Lane 12/ })
    .click();
  const list = robin.getByRole('region', { name: 'Snags at Harbour Lane 12 (demo)' });
  // Loaded: either the snags so far or the empty-list line.
  await expect(list.getByRole('listitem').first()).toBeVisible();
  const before = await openCount(list);
  await expectNoAxeViolations(robin);

  // No signal at the handover: three snags go into the phone's outbox.
  await robinContext.setOffline(true);
  for (const [index, room] of rooms.entries()) {
    await list.getByLabel('Where').fill(room);
    await list.getByLabel('What is wrong').fill('Finish not acceptable (demo)');
    if (index === 1)
      await list
        .locator('form')
        .getByLabel('To be fixed by')
        .selectOption({ label: 'Example Roofing Subcontractor (demo)' });
    await list.getByRole('button', { name: 'Record snag' }).click();
    await expect(list.getByRole('listitem').filter({ hasText: room })).toContainText(
      'waiting to send',
    );
  }
  await expect(list).toContainText('No connection');
  expect(await openCount(list)).toBe(before + 3);

  await robinContext.setOffline(false);
  await robin.evaluate(() => window.dispatchEvent(new Event('online')));
  for (const room of rooms)
    await expect(list.getByRole('listitem').filter({ hasText: room })).not.toContainText(
      'waiting to send',
    );
  const roof = list.getByRole('listitem').filter({ hasText: rooms[1] });
  await expect(roof.getByLabel('To be fixed by')).toHaveValue(/.+/);

  // The subcontractor's repair, photographed and reported fixed: the open count falls.
  await roof
    .getByText('Add photo')
    .locator('input')
    .setInputFiles({ name: 'repair.png', mimeType: 'image/png', buffer: PNG });
  await expect(roof.getByRole('img')).toHaveCount(1, { timeout: 20_000 });
  await roof.getByRole('button', { name: 'Mark fixed' }).click();
  await expect(roof).toContainText('Fixed');
  await expect.poll(() => openCount(list)).toBe(before + 2);
  // Requests tried while offline fail by design; nothing else may.
  expect(robinProblems.filter((problem) => !problem.includes('ERR_INTERNET_DISCONNECTED'))).toEqual(
    [],
  );
  await robinContext.close();

  // The supervisor accepts it on the site page and prints the handover list.
  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  const samProblems = collectProblems(sam);
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR_SITE}`);
  const site = sam.getByRole('region', { name: 'Snag list' });
  const fixed = site.getByRole('listitem').filter({ hasText: rooms[1] });
  await fixed.getByRole('button', { name: 'Accept' }).click();
  await expect(fixed).toContainText('Accepted');
  await expectNoAxeViolations(sam);
  const handover = site.locator('.snag-handover tbody tr');
  for (const room of rooms) await expect(handover.filter({ hasText: room })).toHaveCount(1);
  await expect(handover.filter({ hasText: rooms[1] })).toContainText('Accepted');
  await expect(handover.filter({ hasText: rooms[0] })).toContainText('Open');
  expect(samProblems).toEqual([]);
  await samContext.close();
});

test('a worker gets 404 for the snag list of a site they are not on today', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  // Harbour Lane yard (demo): nobody is assigned there in the seed.
  const status = await page.evaluate(async (site) => {
    const response = await fetch(`/api/v1/worksites/${site}/snags`);
    return response.status;
  }, '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02');
  expect(status).toBe(404);
});
