import { expect, test, type Locator, type Page } from './fixtures';
import { signInAs } from './support';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test.describe.configure({ mode: 'serial' });

/** Pages a test opened in their own contexts; closed after each test so no signed-in page lingers. */
const opened: Page[] = [];
test.afterEach(async () => {
  for (const page of opened.splice(0)) await page.context().close();
});

/** The focused element, described for messages, or null when focus is lost to the page body. */
async function focused(page: Page): Promise<{ text: string; visible: boolean } | null> {
  return page.evaluate(() => {
    const element = document.activeElement as HTMLElement | null;
    if (element === null || element === document.body) return null;
    const style = getComputedStyle(element);
    const outline = style.outlineStyle !== 'none' && style.outlineWidth !== '0px';
    const label = element.getAttribute('aria-label') ?? element.textContent;
    return {
      text: `${element.tagName.toLowerCase()} "${label.trim().slice(0, 60)}"`,
      visible: outline || style.boxShadow !== 'none',
    };
  });
}

/** Presses Tab until the target has focus; every element focused on the way must show it. */
async function tabTo(page: Page, target: Locator): Promise<void> {
  for (let step = 0; step < 150; step += 1) {
    if (await target.evaluate((element) => element === document.activeElement).catch(() => false))
      return;
    await page.keyboard.press('Tab');
    const now = await focused(page);
    if (now !== null) expect(now.visible, `focus indicator on ${now.text}`).toBe(true);
  }
  throw new Error(`could not reach ${String(target)} with Tab`);
}

/** After an action, focus settles on the expected element (never the page body) and is visible. */
async function expectFocusOn(page: Page, target: Locator, after: string): Promise<void> {
  await expect
    .poll(
      () => target.evaluate((element) => element === document.activeElement).catch(() => false),
      {
        message: `focus after ${after}`,
      },
    )
    .toBe(true);
  const now = await focused(page);
  expect(now?.visible, `focus indicator after ${after}`).toBe(true);
}

/** Tab enters a radio group at its checked option, or at the first when none is checked. */
async function radioEntry(group: Locator): Promise<Locator> {
  // The site list loads when the chooser opens and re-renders the options when it arrives;
  // wait until it has, or the arrow keys move through options that are about to be replaced.
  await expect(group.getByRole('radio').first()).toBeVisible();
  await group.page().waitForLoadState('networkidle');
  const checked = group.locator('input[type="radio"]:checked');
  return (await checked.count()) > 0 ? checked.first() : group.getByRole('radio').first();
}

/** Moves through a radio group with the arrow keys until the labelled option is checked. */
async function arrowTo(page: Page, option: Locator): Promise<void> {
  for (let step = 0; step < 20 && !(await option.isChecked()); step += 1)
    await page.keyboard.press('ArrowDown');
  await expect(option).toBeChecked();
}

test('a worker chooses a site, starts with the site pending and links it, by keyboard', async ({
  page,
}) => {
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  const card = page.getByRole('region', { name: 'Working time' });
  const status = card.locator('.time-status');

  await tabTo(page, card.getByRole('button', { name: 'Change site' }));
  await page.keyboard.press('Enter');
  await tabTo(page, await radioEntry(card));
  await arrowTo(page, card.getByLabel('Not known yet, choose later'));
  await tabTo(page, card.getByRole('button', { name: 'Use this site' }));
  await page.keyboard.press('Enter');
  await expect(card).toContainText('Site not chosen yet');
  await expectFocusOn(page, status, 'closing the site chooser');

  await tabTo(page, card.getByRole('button', { name: 'Start work' }));
  await page.keyboard.press('Enter');
  await expect(status).toContainText('Working since');
  await expectFocusOn(page, status, 'Start work');

  await tabTo(page, card.getByRole('button', { name: 'Choose the site' }));
  await page.keyboard.press('Enter');
  await tabTo(page, await radioEntry(card));
  await arrowTo(page, card.getByLabel('Harbour Lane 12 (demo)'));
  await tabTo(page, card.getByRole('button', { name: 'Use this site' }));
  await page.keyboard.press('Enter');
  await expect(card).toContainText('site set afterwards');
  await expectFocusOn(page, status, 'linking the site');

  await tabTo(page, card.getByRole('button', { name: 'Stop work' }));
  await page.keyboard.press('Enter');
  await expect(status).toContainText('You are not working.');
  await expectFocusOn(page, status, 'Stop work');
  await expect(card).not.toContainText('recorded on this device');
});

test('a work order is created, assigned, done and accepted by keyboard, keeping focus on it', async ({
  browser,
}) => {
  const title = `Keyboard order ${String(Date.now())} (demo)`;
  const admin = await (await browser.newContext()).newPage();
  opened.push(admin);
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  await admin.waitForLoadState('networkidle');
  const orders = admin.getByRole('region', { name: 'Work orders' });
  await tabTo(admin, orders.getByLabel('Title'));
  await admin.keyboard.type(title);
  await tabTo(admin, orders.getByRole('button', { name: 'Create' }));
  await admin.keyboard.press('Enter');
  const row = orders.getByRole('listitem').filter({ hasText: title });
  await expectFocusOn(admin, row.getByText(title, { exact: true }), 'Create');
  // The site's crew is read apart from its orders; without it there is nobody to choose yet.
  await expect(row.getByRole('option', { name: /Robin/ })).toBeAttached();
  await tabTo(admin, row.getByLabel('Assign to'));
  await admin.keyboard.type('Robin');
  await expect(row.getByRole('button', { name: 'Assign' })).toBeEnabled();
  await tabTo(admin, row.getByRole('button', { name: 'Assign' }));
  await admin.keyboard.press('Enter');
  await expect(row).toContainText('For Robin Worker (demo)');
  await expectFocusOn(admin, row.getByText(title, { exact: true }), 'Assign');

  const worker = await (await browser.newContext()).newPage();
  opened.push(worker);
  await signInAs(worker, /Robin Worker/);
  await worker.waitForLoadState('networkidle');
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await tabTo(worker, mine.getByRole('button', { name: 'Start' }));
  await worker.keyboard.press('Enter');
  await expect(mine).toContainText('In progress');
  await expectFocusOn(worker, mine.getByText(title, { exact: true }), 'Start');
  await tabTo(worker, mine.getByRole('button', { name: 'Mark complete' }));
  await worker.keyboard.press('Enter');
  await expectFocusOn(
    worker,
    mine.getByLabel('Note for the supervisor (optional)'),
    'Mark complete',
  );
  await worker.keyboard.type('Done by keyboard');
  await tabTo(worker, mine.getByRole('button', { name: 'Send' }));
  await worker.keyboard.press('Enter');
  await expect(mine).toContainText('Completed');
  await expectFocusOn(worker, mine.getByText(title, { exact: true }), 'Send');
  await expect(mine).not.toContainText('Waiting to be sent');

  const supervisor = await (await browser.newContext()).newPage();
  opened.push(supervisor);
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto(`/sites/${HARBOUR}`);
  await supervisor.waitForLoadState('networkidle');
  const review = supervisor
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await tabTo(supervisor, review.getByRole('button', { name: 'Accept' }));
  await supervisor.keyboard.press('Enter');
  await expect(review).toContainText('Accepted');
  await expectFocusOn(supervisor, review.getByText(title, { exact: true }), 'Accept');
});

test('an administrator plans and publishes a shift by keyboard', async ({ page }, testInfo) => {
  // A date well ahead and a time per browser project, so runs never overlap other shifts.
  const ahead = new Date(
    Date.now() + (testInfo.project.name === 'mobile-chromium' ? 20 : 21) * 86_400_000,
  );
  const pad = (n: number): string => String(n).padStart(2, '0');
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan');
  await page.waitForLoadState('networkidle');
  const form = page.getByRole('region', { name: 'Add to the plan' });
  await tabTo(page, form.getByLabel('Worker'));
  await page.keyboard.type('Robin');
  await tabTo(page, form.getByLabel('Site'));
  await page.keyboard.type('Harbour Lane 12');
  await tabTo(page, form.getByLabel('Date'));
  await page.keyboard.type(
    `${pad(ahead.getMonth() + 1)}${pad(ahead.getDate())}${String(ahead.getFullYear())}`,
  );
  await tabTo(page, form.getByLabel('From'));
  await page.keyboard.type('0400AM');
  await tabTo(page, form.getByLabel('Until'));
  await page.keyboard.type('0430AM');
  const add = form.getByRole('button', { name: 'Add' });
  await tabTo(page, add);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toContainText('Shift added.');
  await expectFocusOn(page, add, 'Add');
  const publish = page.getByRole('button', { name: 'Publish' });
  await tabTo(page, publish);
  await page.keyboard.press('Enter');
  const published = page.getByRole('status').filter({ hasText: 'Plan published.' });
  await expect(published).toBeVisible();
  // Nothing is left to publish, so the button is disabled and focus moves to the confirmation.
  await expectFocusOn(page, published, 'Publish');
});

test('an administrator adds a worker and reaches the erase refusal by keyboard; Escape closes it', async ({
  page,
}) => {
  const name = `Keyboard leaver ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/workers');
  await page.waitForLoadState('networkidle');
  const add = page.getByRole('region', { name: 'Add worker' });
  await tabTo(page, add.getByLabel('Name'));
  await page.keyboard.type(name);
  await tabTo(page, add.getByRole('button', { name: 'Add' }));
  await page.keyboard.press('Enter');
  const row = page.getByRole('listitem').filter({ hasText: name });
  await expect(row).toBeVisible();
  // The add button is disabled while the name field is empty, so focus goes to that field.
  await expectFocusOn(page, add.getByLabel('Name'), 'Add worker');

  const deactivate = row.getByRole('button', { name: 'Deactivate' });
  await tabTo(page, deactivate);
  await page.keyboard.press('Enter');
  await expectFocusOn(page, row.getByRole('button', { name: 'Reactivate' }), 'Deactivate');

  const erase = row.getByRole('button', { name: `Erase ${name}` });
  await tabTo(page, erase);
  await page.keyboard.press('Enter');
  await tabTo(page, row.getByRole('textbox'));
  await page.keyboard.type(name);
  const confirm = row.getByRole('button', { name: 'Erase permanently' });
  await tabTo(page, confirm);
  await page.keyboard.press('Enter');
  await expect(row.getByRole('alert')).toContainText('cannot be erased yet');
  await expectFocusOn(page, confirm, 'Erase permanently');
  await page.keyboard.press('Escape');
  await expect(row.getByRole('form')).toHaveCount(0);
  await expectFocusOn(page, erase, 'Escape');
});

test('a reviewer adds a forgotten stop with a reason and approves the week by keyboard', async ({
  page,
  browser,
}) => {
  // Robin starts work on a planned site (by pointer; only the reviewer's steps are under test).
  const worker = await (await browser.newContext()).newPage();
  opened.push(worker);
  await signInAs(worker, /Robin Worker/);
  const card = worker.getByRole('region', { name: 'Working time' });
  await card.getByRole('button', { name: 'Change site' }).click();
  await card.getByLabel('Harbour Lane 12 (demo)').check();
  await card.getByRole('button', { name: 'Use this site' }).click();
  await card.getByRole('button', { name: 'Start work' }).click();
  await expect(card.locator('.time-status')).toContainText('Working since');
  await expect(card).not.toContainText('recorded on this device');
  await worker.waitForTimeout(1_100);

  await signInAs(page, /Alex Admin/);
  await page.goto('/timesheets');
  await page.waitForLoadState('networkidle');
  const robin = page.getByRole('listitem').filter({ hasText: 'Robin Worker (demo)' }).first();
  await tabTo(page, robin.getByRole('button', { name: 'Correct' }));
  await page.keyboard.press('Enter');
  const entry = robin.getByLabel('Entry', { exact: true });
  await expect(
    robin.locator('.corrections .rows > li').filter({ hasText: 'Start' }).first(),
  ).toBeVisible();
  await tabTo(page, entry);
  await page.keyboard.type('Stop');
  await expect(entry).toHaveValue('stop');
  // The browser's local time to the second, typed into the date and time field part by part.
  const parts = await page.evaluate(() => {
    const now = new Date();
    const pad = (n: number): string => String(n).padStart(2, '0');
    const hour = now.getHours() % 12 === 0 ? 12 : now.getHours() % 12;
    return {
      date: `${pad(now.getMonth() + 1)}${pad(now.getDate())}${String(now.getFullYear())}`,
      time: `${pad(hour)}${pad(now.getMinutes())}${pad(now.getSeconds())}${now.getHours() < 12 ? 'A' : 'P'}`,
    };
  });
  await tabTo(page, robin.getByLabel('Date and time'));
  // The year part takes up to six digits, so the arrow key moves on to the hour.
  await page.keyboard.type(parts.date);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.type(parts.time);
  await expect(robin.getByLabel('Date and time')).not.toHaveValue('');
  await tabTo(page, robin.getByLabel('Reason'));
  await page.keyboard.type('Forgot to tap stop');
  await tabTo(page, robin.getByRole('button', { name: 'Add entry' }));
  await page.keyboard.press('Enter');
  await expect(robin.getByText('added by a reviewer').last()).toBeVisible();
  await expect(robin.getByRole('alert')).toHaveCount(0);
  await expectFocusOn(page, entry, 'Add entry');

  const approve = robin.getByRole('button', { name: 'Approve week' });
  await tabTo(page, approve);
  await page.keyboard.press('Enter');
  await expect(robin).toContainText('Approved');
  await expectFocusOn(
    page,
    robin.getByRole('heading', { name: 'Robin Worker (demo)' }),
    'Approve week',
  );
  // Leave the week open again for other tests (by pointer).
  page.once('dialog', (dialog) => void dialog.accept('Reopened after the keyboard test'));
  await robin.getByRole('button', { name: 'Reopen' }).click();
  await expect(robin.getByRole('button', { name: 'Approve week' })).toBeVisible();
});
