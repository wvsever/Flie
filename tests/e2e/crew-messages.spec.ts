import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

/** Harbour Lane 12 (demo), from database/seed/demo.sql: Sam supervises, Robin and Kim work there. */
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test.describe.configure({ mode: 'serial' });

test('a supervisor sends a translated safety note, and a worker reads it in French and confirms', async ({
  browser,
}) => {
  const stamp = String(Date.now());
  const dutch = `Draag een harnas op de stelling vanaf niveau 3 (${stamp}).`;
  const french = `Portez un harnais sur l’échafaudage dès le niveau 3 (${stamp}).`;

  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  const samProblems = collectProblems(sam);
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR_SITE}`);
  const section = sam.getByRole('region', { name: 'Crew messages' });
  // Only a safety note asks each person to confirm by default.
  const ask = section.getByLabel('Ask each person to confirm they read it');
  await expect(ask).not.toBeChecked();
  await section.getByLabel('Kind').selectOption('safety');
  await expect(ask).toBeChecked();
  await section.getByLabel('Written in').selectOption('nl');
  await section.getByLabel('Message', { exact: true }).fill(dutch);
  await section.getByRole('button', { name: 'Add a version in another language' }).click();
  await section.getByLabel('Version 1: language').selectOption('fr');
  await section.getByLabel('Message in French').fill(french);
  await section.getByRole('button', { name: 'Send to the crew' }).click();
  await expect(section.getByRole('status')).toContainText('Sent to 2 people.');
  const sent = section.getByRole('listitem').filter({ hasText: stamp });
  await expect(sent).toContainText('0 of 1 confirmed');
  await expect(sent).toContainText('no login: tell them in person');
  await expect(sent).toContainText('In: Dutch, French');
  await expectNoAxeViolations(sam);

  // Robin's phone follows the app's language, English: no English version, so the original.
  const robinContext = await browser.newContext();
  const robin = await robinContext.newPage();
  const robinProblems = collectProblems(robin);
  await signInAs(robin, /Robin Worker/);
  const card = robin.getByRole('region', { name: 'Messages for the crew' });
  const message = card.getByRole('article').filter({ hasText: stamp });
  await expect(message).toContainText(dutch);
  await expect(message).toContainText(
    'Not translated into English. This is the original in Dutch.',
  );
  await expectNoAxeViolations(robin);

  // He chooses French for messages on this phone; the French version shows.
  await card.getByLabel('Show messages in').selectOption('fr');
  await expect(message).toContainText(french);
  await expect(message).not.toContainText('Not translated');

  // Offline, the list stays readable but confirming waits for a connection.
  await robinContext.setOffline(true);
  await expect(message.getByRole('button', { name: 'I have read this' })).toBeDisabled();
  await expect(message).toContainText('Connect to confirm');
  await robinContext.setOffline(false);
  await message.getByRole('button', { name: 'I have read this' }).click();
  await expect(message).toContainText('You confirmed on');
  await expect(message).toContainText('in French');
  await expectNoAxeViolations(robin);

  // The supervisor sees who confirmed, and in which language.
  await sam.reload();
  const confirmed = sam
    .getByRole('region', { name: 'Crew messages' })
    .getByRole('listitem')
    .filter({ hasText: stamp });
  await expect(confirmed).toContainText('1 of 1 confirmed');
  await expect(confirmed).toContainText(/Robin Worker \(demo\) —\s+read on .*, in French/);

  expect(samProblems).toEqual([]);
  expect(robinProblems).toEqual([]);
  await samContext.close();
  await robinContext.close();
});

test('a worker cannot send to the crew', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  const status = await page.evaluate(async (site) => {
    const response = await fetch(`/api/v1/worksites/${site}/crew-messages`);
    return response.status;
  }, HARBOUR_SITE);
  expect(status).toBe(403);
});

// BC20, ADR 0034 amendment of 2 January 2027.
test('an administrator sends one message to several sites and sees what happened on each', async ({
  page,
}) => {
  const problems = collectProblems(page);
  const text = `Crane at 10 (${String(Date.now())}).`;
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR_SITE}`);
  const section = page.getByRole('region', { name: 'Crew messages' });
  await section.getByLabel('Message', { exact: true }).fill(text);
  await section.getByText('Send to other sites too').click();
  await section.getByRole('button', { name: 'Tick all sites' }).click();
  await expect(section.locator('[data-people]').first()).toContainText('people:');
  await expectNoAxeViolations(page);
  await section.getByRole('button', { name: 'Send to the crew' }).click();
  const results = section.locator('[data-results] li');
  await expect(results.first()).toContainText('This site: sent to');
  expect(await results.count()).toBeGreaterThan(1);
  await expect(section.getByLabel('Message', { exact: true })).toHaveValue('');
  await expect(section.getByRole('listitem').filter({ hasText: text })).toHaveCount(1);
  await expectNoAxeViolations(page);
  // The browser logs the server's refusal for each site where nobody is planned, and nothing else.
  const nobody = await results.filter({ hasText: 'nobody is planned' }).count();
  expect(problems.filter((line) => line.includes('status of 409'))).toHaveLength(nobody);
  expect(problems.filter((line) => !line.includes('status of 409'))).toEqual([]);
});

// BC20, ADR 0034 second amendment of 2 January 2027.
test('an administrator looks up a site’s messages and who confirmed them', async ({ page }) => {
  const problems = collectProblems(page);
  const text = `Helmet on level 2 (${String(Date.now())}).`;
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR_SITE}`);
  const section = page.getByRole('region', { name: 'Crew messages' });
  await section.getByLabel('Kind').selectOption('safety');
  await section.getByLabel('Message', { exact: true }).fill(text);
  await section.getByRole('button', { name: 'Send to the crew' }).click();
  await expect(section.getByRole('status')).toContainText('Sent to');
  await section.getByRole('link', { name: 'Crew messages and who read them' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Crew messages and who read them' }),
  ).toBeVisible();
  const card = page.getByRole('region').filter({ hasText: text });
  await expect(card).toContainText('0 of');
  await page.getByLabel('Only safety notes').check();
  await expect(card).toBeVisible();
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});
