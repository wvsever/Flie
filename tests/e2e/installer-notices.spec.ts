import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

/** Harbour Lane 12 (demo), from database/seed/demo.sql. */
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

// BC56, ADR 0122: solar panels placed in Flanders, from the work order to the month's list.
test('the office records solar panels, prints the customer’s paper and marks the list as sent', async ({
  page,
}) => {
  const title = `Place solar panels ${String(Date.now())}`;
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  const orderId = await page.evaluate(
    async ({ site, orderTitle }) => {
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
        new Date(),
      );
      const json = async (path: string): Promise<Record<string, unknown>> =>
        (await (await fetch(`/api/v1${path}`)).json()) as Record<string, unknown>;
      const send = (method: string, path: string, body: unknown): Promise<Response> =>
        fetch(`/api/v1${path}`, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
      const choices = await json('/company-choices');
      await send('PUT', '/company-choices', { ...choices, installerNotices: true });
      const orderId = crypto.randomUUID();
      await send('POST', `/worksites/${site}/work-orders`, {
        id: orderId,
        title: orderTitle,
        plannedOn: today,
      });
      const { version } = await json(`/worksites/${site}`);
      await send('PATCH', `/worksites/${site}`, { version, region: 'flanders' });
      return orderId;
    },
    { site: HARBOUR_SITE, orderTitle: title },
  );

  await page.goto(`/sites/${HARBOUR_SITE}`);
  const row = page.getByRole('listitem').filter({ hasText: title });
  await row.getByRole('link', { name: 'Installed equipment and notices' }).click();
  await expect(page).toHaveURL(new RegExp(orderId));
  await page.getByRole('radio', { name: 'New installation' }).check();
  await page.getByLabel('EAN code of the connection').fill('541448820000000001');
  await page.getByLabel('Inverter power (kVA)').fill('4,6');
  await page.getByLabel('Last name or company').fill('Example customer (demo)');
  await page.getByLabel('E-mail').fill('customer@example.invalid');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await expect(page.locator('[data-installed-device]')).toHaveCount(1);
  await expectNoAxeViolations(page);

  // Only the paper is printed, in the customer's language.
  const sheet = page.locator('[data-installed-sheet]');
  await page.getByLabel('Language of the paper').selectOption('nl');
  await expect(sheet).toContainText('Wat u zelf nog moet aangeven');
  await expect(sheet).toContainText('4,6');
  await page.evaluate(() => {
    document.body.classList.add('printing-installed');
  });
  await page.emulateMedia({ media: 'print' });
  await expect(sheet).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save' })).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => {
    document.body.classList.remove('printing-installed');
  });

  await page.goto('/installer-notices');
  const list = page.locator('[data-notice-list]').filter({ hasText: title });
  await expect(list.locator('[data-gaps]')).toContainText('panel power');
  const download = page.waitForEvent('download');
  await list.getByRole('button', { name: /Download the file/ }).click();
  const file = await readFile(await (await download).path(), 'utf8');
  expect(file).toContain('"541448820000000001";"PV-zonnepanelen";"";');
  await list.getByLabel('Reference (optional)').fill('Demo');
  await list.getByRole('button', { name: /Mark as sent/ }).click();
  await expect(page.getByRole('status')).toContainText('Marked as sent:');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});
