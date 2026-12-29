import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC37, ADR 0110: an administrator makes an inspection dossier per site and period; the two kinds
// of inspection differ in scope. A supervisor has no such page and the server refuses them.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('an administrator makes a dossier for each kind of inspection', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  await page.getByRole('link', { name: 'Inspection dossier' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Inspection dossier' })).toBeVisible();
  const make = page.getByRole('button', { name: 'Make the dossier' });
  await make.click();
  const dossier = page.getByRole('article');
  await expect(dossier.getByRole('heading', { name: 'Social inspection' })).toBeVisible();
  await expect(dossier).toContainText('Declaration of works');
  await expect(dossier).toContainText('Internal working time, not Checkinatwork');
  await expect(
    dossier.getByRole('heading', { name: 'Official registrations sent from Flie' }),
  ).toBeVisible();
  await expect(dossier).not.toContainText('Prior notice');
  await expectNoAxeViolations(page);

  await page.getByLabel('Made for').selectOption({ label: 'Well-being at work inspection' });
  await expect(dossier).toHaveCount(0);
  await make.click();
  await expect(dossier).toContainText('Prior notice');
  await expect(dossier).toContainText('Global prevention plan');
  await expect(dossier).not.toContainText('Internal working time');
  await expect(dossier).not.toContainText('Limosa');
  await expect(dossier).not.toContainText('Official registrations');
  await expectNoAxeViolations(page);

  const earlier = page.getByRole('region', { name: 'Made earlier for this site' });
  await expect(earlier).toContainText('by Alex Admin');
  await expect(earlier.getByText('Social inspection', { exact: false }).first()).toBeVisible();

  // On paper only the dossier shows.
  await page.evaluate(() => {
    document.body.classList.add('printing-inspection');
  });
  await page.emulateMedia({ media: 'print' });
  await expect(
    dossier.getByRole('heading', { name: 'Well-being at work inspection' }),
  ).toBeVisible();
  await expect(make).toBeHidden();
  await expect(earlier).toBeHidden();
});

test('a supervisor has no inspection dossier', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  await expect(page.getByRole('link', { name: 'Site diary' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Inspection dossier' })).toHaveCount(0);
  expect(
    await page.evaluate(
      async (site) =>
        (
          await fetch(`/api/v1/worksites/${site}/inspection-dossiers`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ inspector: 'social', from: '2026-01-05', to: '2026-01-06' }),
          })
        ).status,
      HARBOUR,
    ),
  ).toBe(403);
});
