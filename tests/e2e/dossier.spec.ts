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
    'with no current Limosa declaration or A1 certificate recorded. Ask your adviser',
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
    'with no current Limosa declaration recorded. Ask your adviser',
  );
  await expectNoAxeViolations(page);

  await worker.getByRole('button', { name: 'Withdraw A1 certificate' }).click();
  await expect(worker).not.toContainText('SYNTH-A1-E2E');
});
