import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC37, ADR 0089: the site's supervisor records a toolbox talk on the site page; the office
// records a risk assessment by reference and removes both. Workers are refused.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('a supervisor records a toolbox talk and the office a risk assessment', async ({
  page,
  browser,
}, info) => {
  // The browser projects share one database, so each names its own lines.
  const talk = `Ladders ${info.project.name}`;
  const roof = `Flat roof ${info.project.name}`;
  const context = await browser.newContext();
  const phone = await context.newPage();
  await signInAs(phone, /Sam Supervisor/);
  await phone.goto(`/sites/${HARBOUR}`);
  const theirs = phone.getByRole('region', { name: 'Risk assessments and toolbox talks' });
  await theirs.getByText('Record a toolbox talk').click();
  await theirs.getByLabel('Subject').fill(talk);
  await theirs.getByRole('button', { name: 'Record', exact: true }).click();
  await expect(theirs.getByRole('status')).toContainText('Recorded.');
  await expect(theirs.getByRole('listitem').filter({ hasText: talk })).toBeVisible();
  await context.close();

  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  const card = page.getByRole('region', { name: 'Risk assessments and toolbox talks' });
  await card.getByText('Record a risk assessment or toolbox talk').click();
  await card.getByLabel('Subject').fill(roof);
  await card.getByLabel(/^Reference/).fill('SYNTH-RA-E2E');
  await expectNoAxeViolations(page);
  await card.getByRole('button', { name: 'Record', exact: true }).click();
  await expect(card.getByRole('listitem').filter({ hasText: roof })).toContainText(
    'reference SYNTH-RA-E2E',
  );
  page.on('dialog', (dialog) => void dialog.accept());
  for (const subject of [talk, roof]) {
    await card.getByRole('button', { name: `Remove “${subject}”` }).click();
    await expect(card.getByRole('listitem').filter({ hasText: subject })).toHaveCount(0);
  }
});

test('a worker cannot read them', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  expect(
    await page.evaluate(
      async (site) => (await fetch(`/api/v1/worksites/${site}/safety-records`)).status,
      HARBOUR,
    ),
  ).toBe(403);
});
