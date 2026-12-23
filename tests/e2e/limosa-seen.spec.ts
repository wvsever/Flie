import { expect, test } from './fixtures';
import { expectNoAxeViolations, openFromMore, setCompanyChoices, signInAs } from './support';

// BC36 with BC4, ADR 0031 amendment of 23 December 2026: the day the company saw a posted
// worker's Limosa receipt, recorded only once an administrator switched the choice on.
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';

test('once switched on, one tap records that a posted worker’s Limosa receipt was seen', async ({
  page,
  baseURL,
}) => {
  await signInAs(page, /Alex Admin/);
  const name = `Piotr Limosa ${test.info().project.name} ${String(Date.now())} (demo)`;
  const statuses = await page.evaluate(
    async ([displayName, employerId]) => {
      const send = (method: string, path: string, body: unknown) =>
        fetch(`/api/v1${path}`, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
      const created = await send('POST', '/workers', {
        displayName,
        employerId,
        startsOn: '2026-01-05',
      });
      const { workers } = (await (await fetch('/api/v1/workers')).json()) as {
        workers: { displayName: string; engagements: { id: string; version: number }[] }[];
      };
      const engagement = workers.find((worker) => worker.displayName === displayName)
        ?.engagements[0];
      const posted = await send('PUT', `/engagements/${engagement?.id ?? ''}/posting`, {
        version: engagement?.version,
        postingStatus: 'posted',
      });
      return [created.status, posted.status];
    },
    [name, ROOFING] as const,
  );
  expect(statuses).toEqual([201, 200]);

  await setCompanyChoices(baseURL, { limosaSeen: false });
  await openFromMore(page, 'Dossier');
  const worker = page.locator('.worker').filter({ hasText: name });
  await expect(worker).toContainText('with no current Limosa declaration or A1 certificate');
  await expect(worker.getByLabel('Limosa receipt seen on')).toHaveCount(0);

  await setCompanyChoices(baseURL, { limosaSeen: true });
  await page.reload();
  await expect(worker.getByLabel('Limosa receipt seen on')).toHaveValue('');
  await expect(worker).toContainText('Only the day is kept, not the receipt.');
  await expectNoAxeViolations(page);
  await worker.getByRole('button', { name: 'Seen today' }).click();
  await expect(worker.getByLabel('Limosa receipt seen on')).toHaveValue(/^\d{4}-\d{2}-\d{2}$/);
  await expect(worker).toContainText('with no current A1 certificate recorded');
  await expect(worker).not.toContainText('with no current Limosa');

  // The day can be corrected and cleared.
  await worker.getByLabel('Limosa receipt seen on').fill('');
  await worker
    .getByRole('form', { name: `Limosa receipt of ${name}` })
    .getByRole('button', { name: 'Save' })
    .click();
  await expect(worker).toContainText('with no current Limosa declaration or A1 certificate');
  await expectNoAxeViolations(page);
});
