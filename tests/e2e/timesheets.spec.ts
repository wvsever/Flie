import { expect, test } from '@playwright/test';
import { expectNoAxeViolations, signInAs } from './support';

test.describe.configure({ mode: 'serial' });

test('a worker hands in the week, an administrator approves and exports it, then reopens it', async ({
  page,
  browser,
}) => {
  const worker = await browser.newPage();
  await signInAs(worker, /Robin Worker/);
  const card = worker.getByRole('region', { name: 'Working time' });
  // Choose the site: earlier tests may have planned a second one, which would leave it pending.
  await card.getByRole('button', { name: 'Change site' }).click();
  await card.getByLabel('Harbour Lane 12 (demo)').check();
  await card.getByRole('button', { name: 'Use this site' }).click();
  await card.getByRole('button', { name: 'Start work' }).click();
  await expect(card.getByRole('status').first()).toContainText('Working since');
  await card.getByRole('button', { name: 'Stop work' }).click();
  await expect(card.getByRole('status').first()).toContainText('You are not working.');
  await card.getByRole('button', { name: 'Hand in this week' }).click();
  await expect(card).toContainText('Week handed in for review.');
  await worker.close();

  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Hours' }).click();
  const robin = page.getByRole('listitem').filter({ hasText: 'Robin Worker (demo)' });
  await expect(robin).toContainText('Handed in');
  await expectNoAxeViolations(page);

  await robin.getByRole('button', { name: 'Approve week' }).click();
  await expect(robin).toContainText('Approved');
  const href = await page.getByRole('link', { name: 'Download CSV' }).getAttribute('href');
  const csv = await page.evaluate(async (url) => (await fetch(url ?? '')).text(), href);
  expect(csv).toContain('"Robin Worker (demo)"');

  page.once('dialog', (dialog) => void dialog.accept('Checked with the crew'));
  await robin.getByRole('button', { name: 'Reopen' }).click();
  await expect(robin).toContainText('Not handed in');
  const after = await page.evaluate(async (url) => (await fetch(url ?? '')).text(), href);
  expect(after).not.toContain('Robin Worker (demo)');
});

test('a supervisor reviews the hours of their crew', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Hours' }).click();
  await expect(page.getByRole('heading', { name: 'Hours to review' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download CSV' })).toHaveCount(0);
  await expect(page.getByRole('listitem').filter({ hasText: 'Kim Roofer' })).toBeVisible();
  await expectNoAxeViolations(page);
});
