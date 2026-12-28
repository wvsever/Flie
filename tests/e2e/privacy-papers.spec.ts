import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC63, ADR 0119: the drafts from the installation's own settings, and the log of requests and
// incidents, which is off until an administrator switches it on.
test('an administrator reads the draft, completes it and downloads it in Dutch', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Privacy papers' }).click();
  const paper = page.getByTestId('privacy-paper');
  await expect(paper).toContainText('Working time');
  await expect(paper).toContainText('legal basis: to complete');
  await page
    .getByRole('region', { name: 'What only your company knows' })
    .getByLabel('Working time', { exact: true })
    .fill('Our own words (demo)');
  await expect(paper).toContainText('Our own words (demo)');
  await page.getByLabel('Paper', { exact: true }).selectOption('workers');
  await page.getByLabel('Language of the paper').selectOption('nl');
  await expect(paper).toHaveAttribute('lang', 'nl');
  await expect(paper).toContainText('Gegevensbeschermingsautoriteit');
  await expectNoAxeViolations(page);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download to edit' }).click();
  expect((await download).suggestedFilename()).toBe('flie-privacy-workers-nl.html');
  await page.getByLabel('Paper', { exact: true }).selectOption('customers');
  await expect(paper).toContainText('Privacyverklaring voor klanten');
});

// BC63 (ADR 0119 amendment): who else gets the data is on the papers once the company lists them.
test('an administrator lists who else receives the data', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/privacy-papers');
  const name = `Payroll ${String(Date.now())} (demo)`;
  await page.getByRole('button', { name: 'Add a recipient' }).click();
  const recipient = page.getByRole('group', { name: /^Recipient/ }).last();
  await expect(recipient.getByLabel('Name')).toBeFocused();
  await recipient.getByLabel('Name').fill(name);
  await recipient.getByLabel('What for').fill('wages');
  await recipient.getByLabel('How it uses the data').selectOption('processor');
  const paper = page.getByTestId('privacy-paper');
  await expect(paper).toContainText(`agreement with ${name}: day to complete`);
  await recipient.getByLabel('Day of the agreement about the data').fill('2026-01-12');
  await expect(paper).toContainText('agreement of 12 January 2026');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save answers' }).click();
  await expect(page.locator('#papers-notice')).toHaveAttribute('role', 'status');
  await page.reload();
  await expect(paper).toContainText(name);
  await page.getByLabel('Paper', { exact: true }).selectOption('customers');
  await expect(paper).not.toContainText(name);
  await page
    .getByRole('button', { name: /^Remove recipient/ })
    .last()
    .click();
  await page.getByRole('button', { name: 'Save answers' }).click();
  await expect(page.locator('#papers-notice')).toHaveAttribute('role', 'status');
});

test('the log shows the last day to answer, and is off again without losing a line', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/choices');
  const card = page.getByRole('region', { name: 'Log of privacy requests and incidents' });
  await card.getByLabel('Yes, keep the log').check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await card.getByRole('link', { name: 'Privacy requests and incidents' }).click();
  await page.getByLabel('Request received on').fill('2026-03-10');
  await page.getByLabel('Who asked').fill('Bo Customer (demo)');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  const line = page.getByRole('listitem').filter({ hasText: 'Bo Customer (demo)' });
  await expect(line).toContainText('10 Apr 2026');
  await expectNoAxeViolations(page);
  await line.getByRole('button', { name: /^Remove/ }).click();
  await expect(page.getByRole('status')).toContainText('Removed.');
  await page.goto('/settings/choices');
  await card.getByLabel('Yes, keep the log').uncheck();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.getByRole('link')).toHaveCount(0);
});

test('a supervisor is refused', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  for (const path of ['/api/v1/privacy-papers', '/api/v1/privacy-log'])
    expect(await page.evaluate(async (url) => (await fetch(url)).status, path)).toBe(403);
});
