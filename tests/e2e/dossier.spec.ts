import { expect, test } from './fixtures';
import { expectNoAxeViolations, openFromMore, signInAs } from './support';

// BC4, ADR 0031: the subcontractor and posted-worker dossier, recorded by hand.
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';

test('an administrator records a posted worker’s A1 and sees what to ask the adviser', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  // A worker of the roofing subcontractor of their own, so the browser projects do not meet.
  const name = `Piotr ${test.info().project.name} ${String(Date.now())} (demo)`;
  const status = await page.evaluate(
    async ([displayName, employerId]) =>
      (
        await fetch('/api/v1/workers', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ displayName, employerId, startsOn: '2026-01-05' }),
        })
      ).status,
    [name, ROOFING] as const,
  );
  expect(status).toBe(201);

  await openFromMore(page, 'Dossier');
  await expect(page.getByRole('heading', { level: 1, name: 'Dossier' })).toBeVisible();
  const posting = page.getByRole('form', { name: `How ${name} is engaged` });
  await posting.getByLabel('Engaged as').selectOption('posted');
  await posting.getByRole('button', { name: 'Save' }).click();
  const worker = page.locator('.worker').filter({ hasText: name });
  await expect(worker).toContainText(
    'with no current Limosa declaration or A1 certificate recorded. A Limosa declaration is due before a posted worker starts',
  );

  await worker.getByText('Add a document').click();
  const form = worker.getByRole('form', { name: 'Add a document' });
  await form.getByLabel('Document').selectOption('a1');
  await form.getByLabel('Reference (optional)').fill('SYNTH-A1-E2E');
  await form.getByLabel('Issued by (optional)').selectOption('PL');
  await form.getByLabel('I saw the original today').check();
  await form.getByRole('button', { name: 'Add' }).click();
  await expect(worker).toContainText('A1 certificate');
  await expect(worker).toContainText('SYNTH-A1-E2E · issued in Poland');
  await expect(worker).toContainText(
    'with no current Limosa declaration recorded. A Limosa declaration is due before a posted worker starts',
  );
  await expectNoAxeViolations(page);

  // BC36, ADR 0032 amendment of 2 January 2027: a declaration without a last day.
  await form.getByLabel('Document').selectOption('limosa');
  await form.getByRole('button', { name: 'Add' }).click();
  await expect(worker).toContainText('One Limosa declaration covers at most 24 months');
  await expectNoAxeViolations(page);

  await worker.getByRole('button', { name: 'Withdraw A1 certificate' }).click();
  await expect(worker).not.toContainText('SYNTH-A1-E2E');
});

test('a worker who starts within 30 days is listed, and a subcontractor links to its withholding check', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  // ADR 0031 amendment of 4 December 2026: documents before the first day of work.
  const name = `Nina ${test.info().project.name} ${String(Date.now())} (demo)`;
  const startsOn = new Date(Date.now() + 12 * 86_400_000).toISOString().slice(0, 10);
  const status = await page.evaluate(
    async ([displayName, employerId, day]) => {
      // The roofer's enterprise number, recorded once for official attendance.
      await fetch(`/api/v1/employers/${employerId}/official-number`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ kind: 'enterprise', number: '0876543270' }),
      });
      return (
        await fetch('/api/v1/workers', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ displayName, employerId, startsOn: day }),
        })
      ).status;
    },
    [name, ROOFING, startsOn] as const,
  );
  expect(status).toBe(201);

  await openFromMore(page, 'Dossier');
  const worker = page.locator('.worker').filter({ hasText: name });
  await expect(worker.locator('h3 .badge')).toContainText('starts');
  await worker.getByText('Add a safety qualification', { exact: true }).click();
  await expect(
    worker.getByRole('form', { name: `Add a safety qualification for ${name}` }),
  ).toBeVisible();
  await expectNoAxeViolations(page);

  const roofing = page.locator('section.card').filter({
    has: page.getByRole('heading', { name: 'Example Roofing Subcontractor (demo)' }),
  });
  await roofing
    .getByRole('link', { name: 'Record a check for Example Roofing Subcontractor (demo)' })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Withholding checks');
  await expect(page.getByLabel('Company number')).toHaveValue('0876.543.270');
  // No project's chain holds the roofer here, so none is filled in (ADR 0041 update).
  await expect(page.getByLabel('Project (optional)')).toHaveValue('');
});

test('an administrator records a subcontractor’s recognition with its class (BC36)', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/dossier');
  const form = page.getByRole('form', { name: 'Add a document' }).first();
  await page.getByText('Add a document').first().click();
  await form.getByLabel('Document').selectOption('recognition');
  await expect(form).toContainText('royal decree of 14 January 2013, art. 78/1');
  await form.getByLabel('Category and class (optional)').fill('D, class 3');
  const number = `SYNTH-${test.info().project.name.slice(0, 7)}-${String(Date.now())}`;
  await form.getByLabel('Register number (optional)').fill(number);
  await expectNoAxeViolations(page);
  await form.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('Contractor recognition: D, class 3').first()).toBeVisible();
  await expect(page.getByText(number)).toBeVisible();
});
