import { expect, test } from './fixtures';
import { asAdmin, belgianDay, collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC10 and BC72, ADR 0191 amendment: what a hired machine costs a project so far, apart from the
// invoices. Everything here is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';

test.use({ freshDataPerTest: true });

test('the cost page of a project counts the days of a hired machine', async ({ page, baseURL }) => {
  await asAdmin(baseURL, async (api, headers) => {
    const added = await api.post('/api/v1/tools', {
      headers,
      data: {
        id: crypto.randomUUID(),
        kind: 'machine',
        name: 'Mini digger (demo)',
        ownership: 'hired',
        owner: 'Example Hire (demo)',
        worksiteId: HARBOUR,
        hiredOn: belgianDay(-9),
        dayCostCents: 14_500,
        conformity: 'unknown',
      },
    });
    expect(added.status(), await added.text()).toBe(201);
  });
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto(`/projects/${PROJECT}/costs`);
  const card = page.getByRole('region', { name: 'Hired machines' });
  await expect(card).toContainText('Mini digger (demo)');
  await expect(card).toContainText('Still on hire here');
  await expect(card).toContainText('Hire so far: €1,450.00');
  await expect(page.locator('[data-recorded]')).toContainText('0.00');
  await expectNoAxeViolations(page);
  await card.screenshot({ path: 'test-results/project-hire.png' });

  await page.goto('/project-costs');
  const row = page.getByRole('region', { name: 'Harbour Lane renovation (demo)' });
  await expect(row.locator('[data-hired]')).toHaveText('€1,450.00');
  await expectNoAxeViolations(page);
  await row.screenshot({ path: 'test-results/project-hire-list.png' });
  expect(problems).toEqual([]);
});
