import { expect, test, type Page } from './fixtures';
import { collectProblems, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// BC80, BC84, BC87 and BC88 (ADRs 0149 to 0152). Every site, person and number is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);
const day = (offset: number): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    Date.now() + offset * 86_400_000,
  );

test.describe.configure({ mode: 'serial' });

async function choose(page: Page, names: readonly string[], on: boolean): Promise<void> {
  await page.goto('/settings/choices');
  for (const name of names)
    await page
      .getByRole('region', { name, exact: true })
      .getByRole('radio', { name: on ? /^Yes/ : /^No/ })
      .check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(
    page.getByRole('region', { name: names[0], exact: true }).locator('[data-changed]'),
  ).toContainText('Alex Admin');
}

test('the office counts the facilities and writes down who provides them', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  await page.getByRole('link', { name: 'Toilets, washing, canteen and first aid' }).click();
  await page.getByLabel('People of other companies there at the same time').fill('6');
  const toilets = page.getByRole('group', { name: 'Toilets' });
  await toilets.getByLabel('Provided by').selectOption({ label: 'Main contractor' });
  await toilets.getByLabel('Where the written agreement is kept').fill('Site binder (demo)');
  const changing = page.getByRole('group', { name: 'Changing rooms' });
  await changing.getByLabel('Provided by').selectOption({ label: 'Our company' });
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await expect(page.getByRole('article')).toContainText('Main contractor');
  await expect(page.getByRole('article')).toContainText('Changing rooms: Our company');
  await expectNoAxeViolations(page);
});

test('a supervisor reads who provides the facilities, and cannot change them', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  await page.getByRole('link', { name: 'Toilets, washing, canteen and first aid' }).click();
  await expect(page.locator('[data-provided="toilets"]')).toContainText('Main contractor');
  await expect(page.locator('[data-provided="toilets"]')).toContainText('Site binder (demo)');
  await expect(page.getByRole('button', { name: 'Save', exact: true })).toHaveCount(0);
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/facilities-supervisor.png', fullPage: true });
  expect(problems).toEqual([]);
});

test('a supervisor records a round of the signs and a spill offline, and each arrives once', async ({
  browser,
}) => {
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await choose(admin, ['Rounds along the road signs', 'Pollution on site'], true);
  const permitted = await admin.evaluate(
    async ({ site, from, until }) =>
      (
        await fetch('/api/v1/site-permits', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            id: crypto.randomUUID(),
            worksiteId: site,
            kind: 'scaffold',
            label: null,
            reference: 'REF-1 (demo)',
            validFrom: from,
            validUntil: until,
          }),
        })
      ).status,
    { site: HARBOUR, from: day(-2), until: day(20) },
  );
  expect(permitted).toBe(201);
  await admin.goto(`/sites/${HARBOUR}/signs`);
  await admin.getByLabel('Name', { exact: true }).fill('Kai Contact (demo)');
  await admin.getByLabel('Telephone number').fill('0000 00 00 01');
  await admin.getByRole('button', { name: 'Add this person' }).click();
  await expect(admin.locator('[data-contact]')).toContainText('0000 00 00 01');
  await expectNoAxeViolations(admin);

  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  const problems = collectProblems(sam);
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR}/signs`);
  await expect(sam.getByText('No round recorded today.')).toBeVisible();
  await samContext.setOffline(true);
  await sam.getByLabel('Remark', { exact: true }).fill('Cone moved (demo)');
  await sam.getByRole('button', { name: 'In order', exact: true }).click();
  const round = sam.locator('[data-round]').filter({ hasText: 'Cone moved (demo)' });
  await expect(round).toContainText('waiting to be sent');
  await round
    .getByLabel(/^Add photo/)
    .setInputFiles({ name: 'signs.png', mimeType: 'image/png', buffer: PNG });
  await expect(round.locator('[data-waiting-photo]')).toHaveCount(1);
  await samContext.setOffline(false);
  await sam.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(round.getByRole('img')).toHaveCount(1, { timeout: 30_000 });
  await expect(round).not.toContainText('waiting to be sent');
  await sam.reload();
  await expect(round).toHaveCount(1);
  await expect(sam.getByText('A round is recorded today.')).toBeVisible();
  await expectNoAxeViolations(sam);

  await sam.goto(`/sites/${HARBOUR}/pollution`);
  await expect(sam.getByRole('heading', { name: 'Record pollution' })).toBeVisible();
  await samContext.setOffline(true);
  await sam.getByLabel('Place on the site').fill('Behind the shed (demo)');
  await sam.getByRole('button', { name: 'Save', exact: true }).click();
  const spill = sam.locator('[data-event]').filter({ hasText: 'Behind the shed (demo)' });
  await spill.getByRole('button', { name: 'Record who was told' }).click();
  await spill.getByLabel('Organisation').fill('Example Town (demo)');
  await spill.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(spill.locator('[data-notice]')).toHaveCount(1);
  await samContext.setOffline(false);
  await sam.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(spill).not.toContainText('waiting to be sent', { timeout: 30_000 });
  await sam.reload();
  await expect(spill).toHaveCount(1);
  await expect(spill.locator('[data-notice]')).toHaveCount(1);
  await expectNoAxeViolations(sam);
  expect(problems.filter((problem) => !problem.includes('ERR_INTERNET_DISCONNECTED'))).toEqual([]);
  await samContext.close();

  // The office removes everything about the signs in one go.
  admin.on('dialog', (dialog) => void dialog.accept());
  await admin.reload();
  await expect(admin.locator('[data-round]')).toHaveCount(1);
  await admin
    .getByRole('button', { name: 'Remove everything about the signs of this site' })
    .click();
  await expect(admin.locator('[data-round]')).toHaveCount(0);
  await expect(admin.locator('[data-contact]')).toHaveCount(0);

  // The Overview names the site while its last round is not of today.
  const made = await admin.evaluate(
    async ({ site, madeOn }) =>
      (
        await fetch(`/api/v1/worksites/${site}/sign-rounds`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            id: crypto.randomUUID(),
            madeOn,
            madeTime: null,
            reason: 'daily',
            inOrder: true,
            remark: null,
          }),
        })
      ).status,
    { site: HARBOUR, madeOn: day(-1) },
  );
  expect(made).toBe(201);
  await admin.goto('/');
  const reminder = admin.locator('[data-sign-rounds]');
  await expect(reminder).toContainText('no round recorded today yet. Last round:');
  await expectNoAxeViolations(admin);
  await reminder.scrollIntoViewIfNeeded();
  await admin.screenshot({ path: 'test-results/sign-reminder.png' });
  await reminder.getByRole('link').first().click();
  // The page counts a round it still has to send, so wait until the server has it.
  const saved = admin.waitForResponse(
    (response) => response.url().endsWith('/sign-rounds') && response.request().method() === 'POST',
  );
  await admin.getByRole('button', { name: 'In order', exact: true }).click();
  expect((await saved).status()).toBe(201);
  await expect(admin.getByText('A round is recorded today.')).toBeVisible();
  const missing = await admin.evaluate(
    async () => (await (await fetch('/api/v1/missing-sign-rounds')).json()) as unknown,
  );
  expect(missing).toEqual({ sites: [] });
  await admin.goto('/');
  await expect(admin.getByText('Working now', { exact: true })).toBeVisible();
  await expect(reminder).toHaveCount(0);
  await choose(admin, ['Rounds along the road signs', 'Pollution on site'], false);
  await admin.goto(`/sites/${HARBOUR}/pollution`);
  await expect(admin.getByText('The company does not record this in Flie.')).toBeVisible();
  await adminContext.close();
});

test('a worker records the check of the signs on their own site without a signal', async ({
  browser,
  baseURL,
}) => {
  // The permit of the test before still covers today.
  await setCompanyChoices(baseURL, { signRounds: true, workerSignRounds: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  await signInAs(page, /Robin Worker/);
  const card = page.getByRole('region', { name: 'Check of the road signs' });
  // The office recorded one in the test before; the card tells that, and not who.
  await expect(card.getByText('A round is recorded today.')).toBeVisible();
  await expect(card).not.toContainText('Alex Admin');
  await expect(card.getByRole('button', { name: /^Not in order/ })).toBeDisabled();
  await expectNoAxeViolations(page);
  await context.setOffline(true);
  await card.getByLabel('Remark', { exact: true }).fill('Lamp replaced (demo)');
  await card.getByRole('button', { name: /^Not in order/ }).click();
  await expect(card.getByText('Kept on this phone.')).toBeVisible();
  await context.setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(card.getByText('Kept on this phone.')).toHaveCount(0, { timeout: 30_000 });
  await expect(card.getByText('A round is recorded today.')).toBeVisible();
  await page.reload();
  await expect(card.getByText('A round is recorded today.')).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await card.scrollIntoViewIfNeeded();
  await card.screenshot({ path: 'test-results/worker-signs.png' });
  await context.close();

  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/sites/${HARBOUR}/signs`);
  const round = sam.locator('[data-round]').filter({ hasText: 'Lamp replaced (demo)' });
  await expect(round).toHaveCount(1);
  await expect(round).toContainText('Robin Worker');
  await samContext.close();
  await setCompanyChoices(baseURL, { signRounds: false, workerSignRounds: false });
});

test('pumping: a job, a reading and the list of the year', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await choose(page, ['Pumping groundwater'], true);
  await page.goto(`/sites/${HARBOUR}/pumping`);
  await page.getByLabel('Name, such as the basement').fill('Basement (demo)');
  await page.getByLabel(/^Capacity of all pumps/).fill('12,5');
  await page.getByLabel('Where the water goes').selectOption({
    label: 'Public sewer that ends in a treatment plant',
  });
  await page.getByLabel('Pumping started on').fill(day(-30));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const job = page.getByRole('region', { name: 'Basement (demo)' });
  await expect(job).toContainText('express consent');
  await expect(job).toContainText('No reading this week.');
  // The Overview asks the same until a reading is there.
  const reminder = page.getByRole('link', { name: /^Pumping at .*Basement \(demo\)/ });
  await page.goto('/');
  await expect(reminder).toContainText('no meter reading this week yet');
  await expectNoAxeViolations(page);
  await reminder.click();
  await job.getByRole('button', { name: 'Add a reading: Basement (demo)' }).click();
  await job.getByLabel('Meter number').fill('M1');
  await job.getByLabel('Reading in m³').fill('250,5');
  await job.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(job.locator('[data-reading]')).toContainText('250.5 m³');
  await expect(job).not.toContainText('No reading this week.');
  await expectNoAxeViolations(page);
  await page.goto('/');
  await expect(page.getByText('Working now', { exact: true })).toBeVisible();
  await expect(reminder).toHaveCount(0);
  await page.goto(`/sites/${HARBOUR}/pumping`);
  await page.getByRole('link', { name: 'Volumes per year on all sites' }).click();
  await page.getByLabel('Calendar year').fill(day(0).slice(0, 4));
  await expect(page.locator('[data-year-job]')).toContainText('Basement (demo)');
  await expectNoAxeViolations(page);
  await choose(page, ['Pumping groundwater'], false);
});
