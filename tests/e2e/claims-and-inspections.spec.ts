import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC81, BC82 and BC92 (ADRs 0157 to 0159). Every company, number and letter is invented.
const today = new Date().toISOString().slice(0, 10);
const day = (shift: number): string =>
  new Date(Date.parse(today) + shift * 86_400_000).toISOString().slice(0, 10);

async function choose(page: Page, names: readonly string[], answer: RegExp): Promise<void> {
  await page.goto('/settings/choices');
  for (const name of names) await page.getByRole('region', { name }).getByLabel(answer).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  for (const name of names)
    await expect(page.getByRole('region', { name }).locator('[data-changed]')).toContainText(
      'Alex',
    );
}

test('a claim on what the company owes is kept, warns before a payment and can be removed', async ({
  page,
}) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/payment-holds');
  await expect(page.getByText('Your company does not keep these letters.')).toBeVisible();
  await choose(page, ['Letters that a creditor claims what you owe'], /^Yes/);

  await page.goto('/payment-holds');
  const name = `Roofing ${String(Date.now())} (demo)`;
  await page.getByLabel('Company you owe money to').fill(name);
  await page.getByLabel('Its company number').fill('0876.543.270');
  await page.getByLabel('Name of the sender').fill('Tax office (demo)');
  await page.getByLabel('Day you received it').fill(day(-3));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const hold = page.locator('[data-hold]').filter({ hasText: name });
  await expect(hold).toContainText('(estimate)');
  await hold.getByRole('button', { name: /^Facts for the declaration/ }).click();
  await expect(hold.getByRole('article')).toContainText(name);
  await expectNoAxeViolations(page);

  await page.goto('/withholding-checks/supplier-invoices');
  await page.getByLabel('Company number').fill('0876.543.270');
  await expect(page.locator('[data-claim-warning]')).toContainText('A claim is open');

  await page.goto('/payment-holds');
  page.on('dialog', (dialog) => void dialog.accept());
  await hold.getByRole('button', { name: /^Remove/ }).click();
  await expect(hold).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('the foreman repairs what an inspection ordered, and the office follows the rest', async ({
  page,
  browser,
}) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await choose(page, ['Visits by an inspector'], /^Yes/);
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Harbour Lane 12 (demo)' }).click();
  const snag = `Stairs ${String(Date.now())}`;
  const snags = page.getByRole('region', { name: 'Snag list' });
  await snags.getByLabel('Where').fill(snag);
  await snags.getByLabel('What is wrong').fill('Loose rail (demo)');
  // A slow answer, kept: a snag shows before the server has it, so the test waits for that below.
  await page.route('**/api/v1/worksites/*/snags', async (route) => {
    if (route.request().method() === 'POST') await new Promise((done) => setTimeout(done, 1500));
    await route.continue();
  });
  await snags.getByRole('button', { name: 'Record snag' }).click();
  const recorded = snags.getByRole('listitem').filter({ hasText: snag });
  await expect(recorded).toBeVisible();
  await expect(recorded).not.toContainText('waiting to send');
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Inspections and stop orders' }).click();
  const rail = `Guard rail ${String(Date.now())} (demo)`;
  await page.getByLabel('Site', { exact: true }).selectOption({ label: 'Harbour Lane 12 (demo)' });
  await page.getByLabel('Day of the visit').fill(day(-8));
  await page.getByRole('button', { name: 'Add a point' }).click();
  const first = page.getByRole('group', { name: 'Point 1' });
  await first.getByLabel('Kind').selectOption({ index: 1 });
  await first.getByLabel('What', { exact: true }).fill(rail);
  await first.getByLabel('By when').selectOption({ label: 'At once' });
  await page.getByRole('button', { name: 'Add a point' }).click();
  const second = page.getByRole('group', { name: 'Point 2' });
  await second.getByLabel('What', { exact: true }).fill('Training proofs (demo)');
  await second.getByLabel('By when').selectOption({ label: 'A set day' });
  await second.getByLabel('Last day').fill(day(-1));
  await second.getByLabel('Where the proof is in Flie').selectOption({ label: 'The site’s snags' });
  await second.getByLabel('Which snag').selectOption({ label: `${snag}: Loose rail (demo)` });
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const visit = page.locator('[data-visit]').filter({ hasText: rail });
  await expect(visit).toContainText('Overdue');
  await expect(visit).toContainText('Training proofs (demo): overdue');
  await visit.getByRole('link', { name: `${snag}: Loose rail (demo)` }).click();
  await expect(page.locator('li.snag').filter({ hasText: snag })).toBeInViewport();
  await expect(page).toHaveURL(/#snag-[0-9a-f-]+$/);

  const context = await browser.newContext();
  const foreman = await context.newPage();
  await signInAs(foreman, /Sam Supervisor/);
  await foreman.goto('/sites');
  await foreman.getByRole('link', { name: 'Harbour Lane 12 (demo)' }).click();
  const card = foreman.getByRole('region', { name: 'To repair after an inspection' });
  await expect(card).toContainText(rail);
  await expect(card).not.toContainText('Training proofs');
  const picture = await foreman.screenshot({ clip: { x: 0, y: 0, width: 80, height: 60 } });
  // Without a signal the photo waits on the phone, and it goes once the signal is back.
  await context.setOffline(true);
  await card
    .getByLabel(`Add photo: ${rail}`)
    .setInputFiles({ name: 'rail.png', mimeType: 'image/png', buffer: picture });
  await expect(card.locator('[data-waiting-photo]')).toContainText('Photo waiting to upload.');
  await context.setOffline(false);
  await expect(card.getByRole('link', { name: `Photo 1 of ${rail}` })).toBeVisible();
  await expect(card.locator('[data-waiting-photo]')).toHaveCount(0);
  await card.getByRole('button', { name: `Done: ${rail}` }).click();
  await expect(card).toContainText('done on');
  await expectNoAxeViolations(foreman);
  await context.close();

  await page.goto('/inspection-visits');
  await expect(visit).toContainText(`${rail}: done on`);
  await expect(visit.getByRole('img')).toBeVisible();
  await page.goto('/');
  await expect(page.locator('[data-office-reminder]')).toContainText(
    'Inspection: something was due by',
  );
  await page.goto('/inspection-visits');
  page.on('dialog', (dialog) => void dialog.accept());
  await visit.getByRole('button', { name: /^Remove: Harbour/ }).click();
  await expect(visit).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('the office works out the advance on a public contract', async ({ page }) => {
  const label = `Quay ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/choices');
  const size = page.getByRole('region', { name: 'Size of your company' });
  await size.getByRole('combobox').selectOption('small');
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(size.locator('[data-changed]')).toContainText('Alex');
  await page.goto('/sites');
  const projects = page.locator('section[aria-labelledby="projects-heading"]');
  await projects.locator('#project-label').fill(label);
  await projects.locator('form.form-row button[type=submit]').click();
  const row = projects.getByRole('listitem').filter({ hasText: label });
  await row.getByText('Public works contract', { exact: true }).click();
  await row.getByRole('button', { name: 'This is a public works contract' }).click();
  await expect(row.getByLabel('Contracting authority')).toBeFocused();
  await row.getByLabel('Contracting authority').fill('Town (synthetic)');
  await row.getByRole('button', { name: 'Save' }).click();
  await row.getByRole('link', { name: 'Advance: facts, amount and request' }).click();
  await expect(page.getByRole('heading', { name: 'Advance', level: 1 })).toBeVisible();
  await page.getByLabel('Kind of authority').selectOption('public');
  await page.getByLabel('Award procedure').selectOption('published');
  await page.getByLabel('Length in months').fill('18');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status').first()).toContainText('Saved.');
  // The project has no contract value yet, so Flie says what is missing instead of guessing.
  await expect(page.getByRole('region', { name: 'Is an advance due?' })).toContainText(
    'Missing: the contract value',
  );
  await expect(page.getByRole('article')).toContainText('Town (synthetic)');
  await expectNoAxeViolations(page);
});
