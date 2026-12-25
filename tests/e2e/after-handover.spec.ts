import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC64, BC65, BC68 and BC76: acceptance dates, complaints after handover, money held back and
// maintenance contracts. Complaints and contracts are off until an administrator switches them on.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('an administrator records an acceptance and asks a deposit back', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Acceptance and guarantee dates' }).first().click();
  await expect(
    page.getByRole('heading', { name: 'Acceptance and guarantee dates', level: 1 }),
  ).toBeVisible();
  await page.getByLabel('Day the contract was signed').fill('2025-02-01');
  await page.getByLabel('Acceptances in the contract').selectOption('no');
  await page.getByLabel('Provisional acceptance', { exact: true }).fill('2026-02-02');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await expect(page.getByRole('region', { name: 'What follows' })).toContainText(
    'counted from the provisional acceptance',
  );
  await expectNoAxeViolations(page);
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset['printed'] = 'yes';
    };
  });
  await page.getByRole('button', { name: 'Print' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-printed', 'yes');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.paper-doc')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeHidden();
  // However long the rest of the page is, no blank pages follow the paper.
  await page.evaluate(() => {
    const filler = document.createElement('div');
    filler.style.height = '5000px';
    document.querySelector('main')?.append(filler);
  });
  const pdf = (await page.pdf({ format: 'A4' })).toString('latin1');
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
  await page.emulateMedia({ media: 'screen' });

  await page.getByRole('link', { name: 'Money held back and guarantees' }).click();
  const add = page.getByRole('region', { name: 'Record an amount' });
  await add.getByLabel('Other party').fill('Buyer (demo)');
  await add.getByLabel('Amount in euro').fill('1000,01');
  await add.getByLabel('When it is released').selectOption('breyne');
  await add.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  const list = page.getByRole('region', { name: 'Amounts', exact: true });
  await list.getByRole('button', { name: /Buyer \(demo\)/ }).click();
  await list.getByRole('button', { name: 'Record the request' }).click();
  await expect(list.getByText('provisional acceptance: €500.00')).toBeVisible();
  await list.getByRole('button', { name: 'Released today' }).click();
  await expect(list.getByText('Still held: €500.01 of €1,000.01')).toBeVisible();
  await expectNoAxeViolations(page);
});

test('an administrator follows a complaint and a contract that renews', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/choices');
  for (const name of ['Complaints and repairs after handover', 'Boilers and cooling in service'])
    await page.getByRole('region', { name }).getByLabel(/^Yes:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(page.getByRole('link', { name: 'Open complaints and repairs' })).toBeVisible();
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Complaints and repairs' }).click();
  await page.getByLabel('Site', { exact: true }).selectOption(HARBOUR);
  await page.getByLabel('What is wrong').fill('Leak at the roof window (demo)');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await expectNoAxeViolations(page);
  await page.getByRole('link', { name: 'Leak at the roof window (demo)' }).click();
  await page.getByLabel('Make from this report').selectOption('order');
  await page.getByRole('button', { name: 'Make it' }).click();
  await expect(page.getByRole('status')).toContainText('A work order exists.');
  await expect(page.getByLabel('State')).toHaveValue('planned');
  // A picture made in the page, so nothing real is uploaded.
  const png = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 8;
    canvas.getContext('2d')?.fillRect(0, 0, 8, 8);
    return canvas.toDataURL('image/png').split(',')[1] ?? '';
  });
  await page.getByLabel('Add photo').setInputFiles({
    name: 'demo.png',
    mimeType: 'image/png',
    buffer: Buffer.from(png, 'base64'),
  });
  await expect(page.getByRole('img', { name: 'Photo 1' })).toBeVisible();
  await expectNoAxeViolations(page);

  await page.goto('/');
  await expect(page.locator('[data-handover-reminder]')).toContainText(
    /Open complaints and repairs: \d/,
  );

  await page.goto('/maintenance');
  await page.getByRole('link', { name: 'Maintenance contracts' }).click();
  // The page before this one has a field with the same name.
  await expect(
    page.getByRole('heading', { name: 'Maintenance contracts', level: 1 }),
  ).toBeVisible();
  await page.getByLabel('Site', { exact: true }).selectOption(HARBOUR);
  await page.getByLabel('What it covers').fill('Boiler service (demo)');
  await page.getByLabel('Kind of customer').selectOption('consumer');
  await page.getByLabel('Starts on').fill('2027-01-01');
  await page.getByLabel('Ends on').fill('2027-12-31');
  await page.getByLabel('Renews by itself for this many months').fill('12');
  await page.getByLabel('Last day the customer can object').fill('2027-11-30');
  await page.getByLabel('A visit every … months').fill('6');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await page.getByRole('button', { name: /Boiler service \(demo\)/ }).click();
  await expect(page.getByText(/Remind this consumer by .*15.* at the latest/)).toBeVisible();
  // ADR 0181: the next visit goes into the draft plan from here.
  await expect(page.locator('[data-next-visit]')).toContainText('is not planned yet');
  await page.getByRole('button', { name: 'Plan a visit' }).click();
  const visit = page.locator('[data-visit-form]');
  await visit.getByLabel('Worker').selectOption({ label: 'Kim Roofer (demo, no login)' });
  await expectNoAxeViolations(page);
  await visit.getByRole('button', { name: 'Put the visit in the plan' }).click();
  await expect(page.getByRole('status')).toContainText('The visit is in the draft plan.');
  await expect(page.locator('[data-visits]')).toContainText('Kim Roofer (demo, no login)');
  await expectNoAxeViolations(page);
});

test('a supervisor is refused', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  const answers = await page.evaluate(async () =>
    Promise.all(
      ['after-sales', 'held-amounts', 'maintenance-contracts', 'handover-reminders'].map(
        async (path) => (await fetch(`/api/v1/${path}`)).status,
      ),
    ),
  );
  expect(answers).toEqual([403, 403, 403, 403]);
});
