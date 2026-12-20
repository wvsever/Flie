import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC29, ADR 0050 amendment accepted by the owner on 16 December 2026 (item 178): an administrator
// records per engagement whether a worker is a manual worker. The projects share one database, so
// each adds its own synthetic worker.
test('an administrator records a manual worker on Workers, and it stays after a reload', async ({
  page,
}, testInfo) => {
  const name = `Morgan Mason ${testInfo.project.name} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/workers');
  await expect(page.getByText('do not show for other staff')).toBeVisible();
  await page.getByLabel('Name', { exact: true }).fill(name);
  await page.getByRole('button', { name: 'Add', exact: true }).click();

  const category = page.getByLabel(`Manual worker: ${name}`);
  await expect(category).toHaveValue('unknown');
  await category.selectOption('manual');
  await expect(page.getByRole('status')).toContainText(`Recorded for ${name}.`);
  await page.reload();
  await expect(page.getByLabel(`Manual worker: ${name}`)).toHaveValue('manual');
  await expectNoAxeViolations(page);
});

test('a supervisor cannot record it, and a worker never sees it', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  const status = await page.evaluate(
    async () =>
      (
        await fetch('/api/v1/engagements/6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f03/worker-category', {
          method: 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ workerCategory: 'manual', version: 1 }),
        })
      ).status,
  );
  expect(status).toBe(403);

  await signInAs(page, /Robin Worker/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText(/Manual worker|Other staff/)).toHaveCount(0);
});
