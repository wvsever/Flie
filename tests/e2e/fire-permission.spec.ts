import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);
/** Harbour Lane 12 (demo), from database/seed/demo.sql: Sam supervises it. */
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

// BC61, ADR 0121: a flue replaced in a bakery that stays open.
test('the office prepares the fire permission, and the supervisor records the signed copy', async ({
  page,
  browser,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { signedPaperPhotos: true });
  const title = `Replace a flue ${String(Date.now())}`;
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  const orderId = await page.evaluate(
    async ({ site, orderTitle }) => {
      const id = crypto.randomUUID();
      await fetch(`/api/v1/worksites/${site}/work-orders`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          id,
          title: orderTitle,
          plannedOn: new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
            new Date(),
          ),
        }),
      });
      return id;
    },
    { site: HARBOUR_SITE, orderTitle: title },
  );

  await page.goto(`/work-orders/${orderId}/fire-permission`);
  const sheet = page.locator('[data-fire-sheet]');
  await expect(sheet).toHaveCount(0);
  await page.getByLabel('In a customer’s business that stays in use').check();
  await page.getByLabel('This work can cause fire').check();
  await page.getByRole('radio', { name: 'Yes' }).check();
  await page.getByLabel('Welding').check();
  await page.getByLabel('Risks our work brings').fill('Sparks behind the oven (demo)');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await expectNoAxeViolations(page);

  // Only the sheet is printed, in the customer's language.
  await page.getByLabel('Language of the paper').selectOption('nl');
  await expect(sheet).toContainText('Sparks behind the oven (demo)');
  await expect(sheet).toContainText('Vuurvergunning');
  await page.getByLabel('With a covering letter').check();
  const letter = page.locator('[data-fire-letter]');
  await expect(letter).toContainText('Geachte mevrouw');
  await expectNoAxeViolations(page);
  await page.evaluate(() => {
    document.body.classList.add('printing-fire');
  });
  await page.emulateMedia({ media: 'print' });
  await expect(sheet).toBeVisible();
  await expect(letter).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save' })).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => {
    document.body.classList.remove('printing-fire');
  });

  // Sam, on site, sees the question and records the paper that came back.
  const context = await browser.newContext();
  const sam = await context.newPage();
  const samProblems = collectProblems(sam);
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR_SITE}`);
  const row = sam.getByRole('listitem').filter({ hasText: title });
  await row.getByRole('link', { name: 'In a customer’s business or fire risk' }).click();
  await expect(sam.getByLabel('Risks our work brings')).toHaveValue(
    'Sparks behind the oven (demo)',
  );
  const today = await sam.evaluate(() =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date()),
  );
  await sam.getByLabel('Signed fire permission received on').fill(today);
  await sam.getByRole('button', { name: 'Save' }).click();
  await expect(sam.getByRole('status')).toContainText('Saved.');
  const copy = sam.getByRole('region', { name: 'Photo of the signed paper' });
  await copy
    .getByLabel('Add photo')
    .setInputFiles({ name: 'signed.png', mimeType: 'image/png', buffer: PNG });
  await expect(copy.getByRole('img')).toBeVisible();
  await expectNoAxeViolations(sam);

  // Sam starts the crew message here and finishes it on the site page.
  await sam.getByRole('link', { name: 'Write this to the crew' }).click();
  const crewText = sam.locator('#crew-message-body');
  await expect(crewText).toHaveValue(`${title}: safety and fire instructions from the customer:\n`);
  await expect(sam.locator('#crew-message-kind')).toHaveValue('safety');
  await sam.reload();
  await expect(crewText).toHaveValue('');
  await context.close();

  expect(problems).toEqual([]);
  expect(samProblems).toEqual([]);
});
