import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC22, ADR 0044 amendment of 23 December 2026: a planned Saturday asks for a letter to the social
// inspector; the office fills it in from the plan, records it and prints it. Flie sends nothing.

const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';

test('the office records the letter for a planned Saturday and prints it', async ({ page }) => {
  const problems = collectProblems(page);
  await page.addInitScript(() => {
    window.print = () => {
      document.documentElement.dataset['printed'] = 'yes';
    };
  });
  await signInAs(page, /Alex Admin/);
  // A site and worker of their own, so the browser projects do not meet.
  const label = `Saturday site ${test.info().project.name} ${String(Date.now())} (demo)`;
  const status = await page.evaluate(
    async ([label, employerId]) => {
      const post = async (url: string, body: unknown) => {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        return { status: response.status, body: (await response.json()) as { id?: string } };
      };
      const site = await post('/api/v1/worksites', {
        label,
        address: 'Voorbeeldkaai 1, 9000 Gent',
        latitude: 51.05,
        longitude: 3.72,
      });
      // The Saturday of next week, so the letter is still due whatever the day the test runs.
      const day = new Date();
      day.setUTCDate(day.getUTCDate() + 7 + ((6 - day.getUTCDay() + 7) % 7));
      const date = day.toISOString().slice(0, 10);
      const worker = await post('/api/v1/workers', {
        displayName: `Worker of ${label}`,
        employerId,
        startsOn: '2026-01-05',
      });
      await post(`/api/v1/worksites/${String(site.body.id)}/assignments`, {
        workerId: worker.body.id,
        siteRole: 'crew',
        startsOn: '2026-01-05',
      });
      const shift = await post('/api/v1/plan/shifts', {
        id: crypto.randomUUID(),
        workerId: worker.body.id,
        worksiteId: site.body.id,
        date,
        startsAt: '07:00',
        endsAt: '15:30',
      });
      return [site.status, worker.status, shift.status];
    },
    [label, OWN] as const,
  );
  expect(status).toEqual([201, 201, 201]);

  await page.goto('/plan');
  await page.getByRole('link', { name: 'Weekend and public-holiday work' }).click();
  const line = page.getByRole('listitem').filter({ hasText: label });
  await expect(line).toContainText('Notice to the social inspector due by');
  await line.getByRole('button', { name: 'Write the letter' }).click();
  await page
    .getByLabel('Social inspector of the district of the works')
    .fill('Synthetic inspection office\nExample street 1, 9000 Gent');
  await page.getByRole('button', { name: /Royal decree no\. 213/ }).click();
  const letter = page.getByRole('article', { name: 'Letter to the social inspector' });
  await expect(letter).toContainText('Voorbeeldkaai 1, 9000 Gent');
  await expect(letter).toContainText('number of workers: 1');
  await expectNoAxeViolations(page);

  await page.getByRole('button', { name: 'Print the letter and record the notice' }).click();
  await expect(line).toContainText('Notified on');
  await expect(page.locator('html[data-printed=yes]')).toHaveCount(1);

  // It is kept: after a reload the line still says so.
  await page.reload();
  await expect(line).toContainText('Notified on');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});
