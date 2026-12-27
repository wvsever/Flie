import { expect, test, type Locator } from './fixtures';
import { collectProblems, expectNoAxeViolations, setWorkerScreens, signInAs } from './support';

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

// A worker's phone shows these only when the company switches them on (ADR 0045, 6 December
// 2026); a new installation has them off.
test.beforeEach(async ({ baseURL }) => {
  await setWorkerScreens(baseURL, true);
});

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
    // "Record snag" while the site has none open, "Open the snag list" with its count otherwise.
    .getByRole('button', { name: /(Record snag|Open the snag list) · Harbour Lane 12/ })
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
    // Agreed for a day that has passed, so the supervisor reads it as late.
    if (index === 2) await list.locator('form').getByLabel('Ready by').fill('2026-01-15');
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
  const late = site.getByRole('listitem').filter({ hasText: rooms[2] });
  await expect(late).toContainText('Late: this had to be ready by');
  await late.getByLabel('Ready by').fill('2099-01-15');
  await late.getByRole('button', { name: 'Save the day' }).click();
  await expect(late).not.toContainText('Late:');
  await expect(late).not.toContainText('waiting to send');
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

test('an administrator sends the roofer a read-only link that shows only its snags, then revokes it', async ({
  browser,
}) => {
  const stamp = String(Date.now());
  const roofer = `Chimney flashing ${stamp}`;
  const ours = `Skirting board ${stamp}`;
  const label = `Sent to the roofer ${stamp}`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  // One snag for the roofer and one for our own company, recorded through the API.
  const statuses = await admin.evaluate(
    async ({ site, snags }) => {
      const answers: number[] = [];
      for (const [location, employer] of snags) {
        const response = await fetch(`/api/v1/worksites/${site}/snags`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            id: crypto.randomUUID(),
            location,
            description: 'To put right before handover.',
            responsibleEmployerId: employer,
          }),
        });
        answers.push(response.status);
      }
      return answers;
    },
    {
      site: HARBOUR_SITE,
      snags: [
        [roofer, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02'],
        [ours, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01'],
      ],
    },
  );
  expect(statuses).toEqual([201, 201]);

  await admin.goto(`/sites/${HARBOUR_SITE}`);
  const card = admin.getByRole('region', { name: 'Links for subcontractors' });
  const company = card.getByLabel('Company');
  const roofing = await company
    .locator('option', { hasText: 'Example Roofing' })
    .getAttribute('value');
  await company.selectOption(roofing ?? '');
  await card.getByLabel('Note for yourself').fill(label);
  await card.getByRole('button', { name: 'Create link' }).click();
  const field = card.getByLabel(`Snag link “${label}”`);
  await expect(field).toHaveValue(/\/customer\/snags#token=[A-Za-z0-9_-]{43}$/);
  await expect(card.getByRole('status')).toContainText('share it only with that company');
  const url = await field.inputValue();
  const row = card.getByRole('listitem').filter({ hasText: label });
  await expect(row).toContainText('for Example Roofing Subcontractor (demo)');
  await expect(row).toContainText('not opened yet');
  await expectNoAxeViolations(admin);

  // The roofer, without an account, sees its own snag and nothing else, with nothing to act on.
  const visitorContext = await browser.newContext();
  const visitor = await visitorContext.newPage();
  const visitorProblems = collectProblems(visitor);
  await visitor.goto(url);
  await expect(visitor.getByRole('heading', { level: 1 })).toHaveText(
    'Snags at Harbour Lane 12 (demo)',
  );
  await expect(visitor).toHaveURL(/\/customer\/snags$/);
  const seen = visitor.getByRole('article').filter({ hasText: roofer });
  await expect(seen).toContainText('Open');
  await expect(seen).toContainText('recorded on');
  const text = await visitor.locator('main').innerText();
  for (const hidden of [ours, 'Robin Worker', 'Sam Supervisor', 'Alex Admin', 'Exampletown'])
    expect(text).not.toContain(hidden);
  await expect(visitor.getByRole('main').getByRole('button')).toHaveCount(0);
  await expectNoAxeViolations(visitor);
  expect(visitorProblems).toEqual([]);

  // The office sees the opening and revokes the link; opened again, it says only that it no
  // longer works.
  await admin.reload();
  const opened = admin
    .getByRole('region', { name: 'Links for subcontractors' })
    .getByRole('listitem')
    .filter({ hasText: label });
  await expect(opened).toContainText('opened 1×');
  admin.once('dialog', (dialog) => void dialog.accept());
  await opened.getByRole('button', { name: `Revoke the link “${label}”` }).click();
  await expect(opened).toContainText('Revoked');
  expect(adminProblems).toEqual([]);
  const later = await visitorContext.newPage();
  await later.goto(url);
  await expect(later.getByRole('heading', { level: 1 })).toHaveText('This link no longer works');
  await expect(later.getByText(roofer)).toHaveCount(0);
  await visitorContext.close();
  await adminContext.close();
});
