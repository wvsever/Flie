import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC49, ADR 0114: the office lists a product with its safety data sheet, says on which site it is
// used, and the site's supervisor opens the sheet.
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PDF = Buffer.from('%PDF-1.4\n% synthetic safety data sheet\n%%EOF\n');

test('the office adds a product with its sheet, and the supervisor opens it on the site', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/hazardous-products');
  await page.getByLabel('Product name').fill('Example PU foam');
  await page.getByLabel('Contains diisocyanates').selectOption('yes');
  await page.getByRole('button', { name: 'Add product' }).click();
  await expect(page.getByRole('status')).toContainText('Product saved.');
  const list = page.getByRole('region', { name: 'Your products' });
  await expect(list).toContainText('No safety data sheet recorded.');
  await page
    .getByLabel('PDF of the safety data sheet of Example PU foam')
    .setInputFiles({ name: 'sheet.pdf', mimeType: 'application/pdf', buffer: PDF });
  await expect(page.getByRole('status')).toContainText('Safety data sheet stored.');
  await expect(list).not.toContainText('No safety data sheet recorded.');
  await expectNoAxeViolations(page);

  await page.goto(`/sites/${HARBOUR}`);
  const card = page.getByRole('region', { name: 'Hazardous products here' });
  await card.getByText('Add a product to this site').click();
  await card.getByLabel('Product', { exact: true }).selectOption({ label: 'Example PU foam' });
  await card.getByRole('button', { name: 'Add to this site' }).click();
  await expect(card.getByRole('listitem')).toContainText('needs a diisocyanate training');

  // The Plan page asks about the training of a worker planned there, one of this run's own.
  const name = `Lou ${test.info().project.name} ${String(Date.now())} (demo)`;
  const shiftId = await page.evaluate(
    async ([displayName, employerId, worksiteId]) => {
      const post = async (url: string, body: object): Promise<string> => {
        const response = await fetch(`/api/v1${url}`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (response.status !== 201) throw new Error(`${url}: ${String(response.status)}`);
        return ((await response.json()) as { id: string }).id;
      };
      const workerId = await post('/workers', { displayName, employerId, startsOn: '2026-01-05' });
      await post(`/worksites/${worksiteId}/assignments`, {
        workerId,
        siteRole: 'crew',
        startsOn: '2026-01-05',
      });
      const id = crypto.randomUUID();
      const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
        new Date(),
      );
      await post('/plan/shifts', {
        id,
        workerId,
        worksiteId,
        date,
        startsAt: '05:00',
        endsAt: '05:30',
      });
      return id;
    },
    [name, OWN, HARBOUR] as const,
  );
  await page.goto('/plan');
  const note = page
    .getByRole('region', { name: 'Training for PU foams and glues' })
    .getByRole('listitem')
    .filter({ hasText: name });
  await expect(note).toContainText('Example PU foam');
  await expect(note).toContainText('needs the diisocyanate training first');
  await expectNoAxeViolations(page);
  const removed = await page.evaluate(
    async (id) => (await fetch(`/api/v1/plan/shifts/${id}`, { method: 'DELETE' })).status,
    shiftId,
  );
  expect(removed).toBeLessThan(300);

  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  const link = card.getByRole('link', {
    name: /Download the safety data sheet of Example PU foam/,
  });
  const download = page.waitForEvent('download');
  await link.click();
  expect((await download).suggestedFilename()).toMatch(/\.pdf$/);
  await expect(card.getByRole('button')).toHaveCount(0);
  await expectNoAxeViolations(page);
});
