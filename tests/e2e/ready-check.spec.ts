import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC11, ADR 0032: the ready-to-start check on the Plan page, worked out in the browser.

test('an administrator opens the ready-to-start check for tomorrow and for today', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  await expect(section.getByRole('button', { name: 'Tomorrow' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
  await expect(section).toContainText('It does not check with any government service');
  await expectNoAxeViolations(page);

  await section.getByRole('button', { name: 'Today' }).click();
  await expect(section.getByRole('button', { name: 'Today' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
});

test("a supervisor checks their own sites on Obligations, and cannot read the office's plan", async ({
  page,
}) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/plan');
  await expect(page).not.toHaveURL(/\/plan$/);
  const statuses = await page.evaluate(async () => {
    const day = (offset: number): string =>
      new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
    return Promise.all(
      [
        `/api/v1/plan?from=${day(1)}&to=${day(1)}`,
        '/api/v1/dossier',
        '/api/v1/workers',
        `/api/v1/ready-check?date=${day(-3)}`,
      ].map(async (url) => (await fetch(url)).status),
    );
  });
  expect(statuses).toEqual([403, 403, 403, 422]);

  // BC11, ADR 0032 amendment: the same check, on the published plan for the sites they supervise.
  await page.goto('/obligations');
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
  await expect(section).toContainText('reads the published plan, for the sites you supervise');
  await expect(section.getByRole('link', { name: 'Open the dossier' })).toHaveCount(0);
  await expectNoAxeViolations(page);
});

test('a worker reads nothing of the check', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  const status = await page.evaluate(async () => {
    const day = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    return (await fetch(`/api/v1/ready-check?date=${day}`)).status;
  });
  expect(status).toBe(403);
});
