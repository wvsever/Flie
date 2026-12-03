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

test('a supervisor cannot reach the check or any of what it reads for the office', async ({
  page,
}) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/plan');
  await expect(page).not.toHaveURL(/\/plan$/);
  await expect(page.getByText('Ready to start')).toHaveCount(0);
  const statuses = await page.evaluate(async () => {
    const day = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    return Promise.all(
      [`/api/v1/plan?from=${day}&to=${day}`, '/api/v1/dossier'].map(
        async (url) => (await fetch(url)).status,
      ),
    );
  });
  expect(statuses).toEqual([403, 403]);
});
