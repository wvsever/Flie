import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC40, ADR 0216: what is still open is named before a project is archived.
test('an administrator sees what is open before archiving a project', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  const name = `Closing ${test.info().project.name} ${String(Date.now())}`;
  await page.evaluate(async (label) => {
    const send = async (url: string, body: object): Promise<{ id: string }> => {
      const response = await fetch(`/api/v1${url}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${url}: ${await response.text()}`);
      return (await response.json()) as { id: string };
    };
    const { id } = await send('/projects', { label });
    await send('/worksites', { label: `Yard of ${label}`, address: '', projectId: id });
  }, name);
  await page.goto('/sites');
  const projects = page.getByRole('region', { name: 'Projects' });
  const project = projects.locator('li.row').filter({ hasText: name });
  await project.getByRole('button', { name: 'Archive', exact: true }).click();
  const question = project.getByRole('group', { name: `Archive ${name}?` });
  await expect(question).toContainText('Sites that are not archived: 1.');
  await expect(question.getByText(`Archive ${name}?`)).toBeFocused();
  await expectNoAxeViolations(page);
  await question.getByRole('button', { name: 'Cancel' }).click();
  await expect(question).toHaveCount(0);

  // Nothing is open on the site itself, so it is archived at once; then the project too.
  const site = page.locator('li.row').filter({ hasText: `Yard of ${name}` });
  await site.getByRole('button', { name: 'Archive', exact: true }).click();
  await expect(site.getByRole('button', { name: 'Restore' })).toBeVisible();
  await project.getByRole('button', { name: 'Archive', exact: true }).click();
  await expect(project.getByRole('button', { name: 'Restore' })).toBeVisible();
  expect(problems).toEqual([]);
});
