import { expect, test, type Page } from '@playwright/test';
import { expectNoAxeViolations, signInAs } from './support';

test.describe.configure({ mode: 'serial' });

const card = (page: Page) => page.getByRole('region', { name: 'Working time' });

test('a worker starts at the planned site with one tap, takes a break and stops', async ({
  page,
}) => {
  await signInAs(page, /Robin Worker/);
  // Earlier tests may plan a second site for Robin today; choose explicitly so the test is order-independent.
  await card(page).getByRole('button', { name: 'Change site' }).click();
  await card(page).getByLabel('Harbour Lane 12 (demo)').check();
  await card(page).getByRole('button', { name: 'Use this site' }).click();
  await expect(card(page)).toContainText('at Harbour Lane 12 (demo)');
  await card(page).getByRole('button', { name: 'Start work' }).click();
  await expect(card(page).getByRole('status')).toContainText('Working since');
  await expect(card(page)).toContainText('not an official attendance registration');
  await expectNoAxeViolations(page);

  await card(page).getByRole('button', { name: 'Take a break' }).click();
  await expect(card(page).getByRole('status')).toContainText('On a break since');
  await card(page).getByRole('button', { name: 'Resume work' }).click();
  await expect(card(page).getByRole('status')).toContainText('Working since');
  await card(page).getByRole('button', { name: 'Stop work' }).click();
  await expect(card(page).getByRole('status')).toContainText('You are not working.');
  await expect(card(page)).toContainText('Worked today:');

  // The state survives a reload: it comes from the server, not the page.
  await page.reload();
  await expect(card(page).getByRole('status')).toContainText('You are not working.');
});

test('a worker starts with the site pending and sets it afterwards, keeping the start time', async ({
  page,
}) => {
  await signInAs(page, /Robin Worker/);
  await card(page).getByRole('button', { name: 'Change site' }).click();
  await card(page).getByLabel('Not known yet, choose later').check();
  await card(page).getByRole('button', { name: 'Use this site' }).click();
  await expect(card(page)).toContainText('Site not chosen yet');
  await card(page).getByRole('button', { name: 'Start work' }).click();
  const status = card(page).getByRole('status');
  await expect(status).toContainText('Working since');
  const startedText = await status.textContent();

  await card(page).getByRole('button', { name: 'Choose the site' }).click();
  await card(page).getByLabel('Harbour Lane yard (demo)').check();
  await card(page).getByRole('button', { name: 'Use this site' }).click();
  await expect(card(page)).toContainText('at Harbour Lane yard (demo)');
  await expect(card(page)).toContainText('site set afterwards');
  await expect(status).toHaveText(startedText ?? '');
  await expectNoAxeViolations(page);

  await card(page).getByRole('button', { name: 'Stop work' }).click();
  await expect(status).toContainText('You are not working.');
});

test('an administrator without a worker record is told so instead of seeing Start work', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await expect(card(page)).toContainText('not linked to a worker record');
  await expect(card(page).getByRole('button', { name: 'Start work' })).toHaveCount(0);
});
