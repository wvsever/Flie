import { expect, test } from './fixtures';
import {
  expectNoAxeViolations,
  setCompanyChoices,
  FIRST_SCREEN_TIMEOUT_MS,
  signInAs,
} from './support';

// BC67, BC72, BC73 and BC78 (ADRs 0137 to 0140): the office's registers, from an administrator's
// first line to the paper it prints.
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);
const day = (offset: number): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    Date.now() + offset * 86_400_000,
  );

test('company papers, the office year and the reminder on the Overview', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/dossier');
  await page.getByRole('link', { name: 'Company papers' }).click();
  await page.getByLabel('Kind of paper').selectOption('lease');
  await page.getByLabel('Name', { exact: true }).fill('Yard lease (demo)');
  await page.getByLabel('Ends on').fill(day(200));
  await page.getByLabel('Last day to give notice').fill(day(9));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  const list = page.getByRole('region', { name: 'Papers', exact: true });
  await expect(list).toContainText('Notice day soon');
  await expectNoAxeViolations(page);

  // The lease itself, stored encrypted and only ever downloaded.
  await list.getByText('Add the paper itself').click();
  await expectNoAxeViolations(page);
  await list.getByLabel('File for Yard lease (demo)').setInputFiles({
    name: 'lease.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7\nInvented lease\n%%EOF'),
  });
  await expect(list.getByRole('status')).toContainText('File added.');
  const downloading = page.waitForEvent('download');
  await list.getByRole('link', { name: /^Download PDF.* of Yard lease/ }).click();
  expect((await downloading).suggestedFilename()).toBe('Yard-lease-demo.pdf');

  await page.getByRole('button', { name: 'Note a copy: Yard lease (demo)' }).click();
  await list.getByLabel('Copy sent to').fill('Example Bank (demo)');
  await expectNoAxeViolations(page);
  await list.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(list).toContainText('Copy sent to Example Bank (demo) on');

  await page.goto('/');
  // The whole app loads again before the Overview can ask for its reminders.
  await expect(page.locator('[data-office-due]')).toContainText(
    'Company papers that end or need notice: 1',
    { timeout: FIRST_SCREEN_TIMEOUT_MS },
  );
  await page.goto('/company-papers');
  await page.getByRole('button', { name: 'Renew: Yard lease (demo)' }).click();
  await page.getByLabel('Ends on').fill(day(565));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(list.getByRole('listitem')).toHaveCount(1);
  await expect(list).not.toContainText('Notice day soon');
  await page.getByRole('button', { name: 'Copy sent today to Example Bank (demo)' }).click();
  await expect(list).toContainText('Copy sent to Example Bank (demo) on');
  await expect(list).not.toContainText('Had the paper before this one');

  await page.getByRole('link', { name: 'The office year' }).click();
  await page.getByRole('button', { name: 'Tick Prevention action plan for next year' }).click();
  await page.getByLabel('Where the proof is').fill('Green binder');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).first().click();
  const lines = page.getByRole('region', { name: /^Lines for/ });
  await expect(lines).toContainText('Green binder');
  // A day the office chooses for one of Flie's own lines.
  await lines.getByRole('button', { name: 'Reminder day of Training plan' }).click();
  await lines.getByLabel('Day of the month').fill('1');
  await lines.getByLabel('Month', { exact: true }).selectOption('1');
  await expectNoAxeViolations(page);
  await lines.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(lines).toContainText('Your day:');
  await expect(lines.getByRole('listitem').filter({ hasText: 'Training plan' })).toContainText(
    'To do',
  );
});

test('a hired machine, and things handed to a worker once the company turns it on', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/tools');
  await page.getByLabel('Name', { exact: true }).fill('Mini digger (demo)');
  await page.getByLabel('Owned or hired').selectOption('hired');
  await page.getByLabel('Hired from').fill('Example Hire (demo)');
  await page.getByLabel('Hire starts on').fill(day(-1));
  await page.getByLabel('Hire ends on').fill(day(3));
  await page.getByLabel('Cost per day, without VAT').fill('145');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('article', { name: 'Still on hire' })).toContainText(
    '2 days: €290.00',
  );
  await page.getByLabel('Where', { exact: true }).selectOption('');
  await expect(page.getByRole('article', { name: 'Check what is there' })).toContainText(
    'Mini digger (demo)',
  );
  await expect(page.getByRole('img', { name: 'Scan code of Mini digger (demo)' })).toBeVisible();
  await page.getByLabel('Where Mini digger (demo) was').click();
  await expect(page.locator('[data-tool-places]')).toContainText('no site or vehicle, entered on');
  await expectNoAxeViolations(page);

  // What a scanned label opens: the register at that tool.
  const records = await page.evaluate(async () => {
    const answer = await fetch('/api/v1/tools');
    return ((await answer.json()) as { records: { id: string; name: string }[] }).records;
  });
  const digger = records.find((tool) => tool.name === 'Mini digger (demo)');
  await page.goto(`/tools?tool=${digger?.id ?? ''}`);
  await expect(page.getByRole('region', { name: 'Scanned tool' })).toContainText(
    'Mini digger (demo)',
    { timeout: FIRST_SCREEN_TIMEOUT_MS },
  );
  await expectNoAxeViolations(page);

  // From a site's page: what the office recorded there.
  await page.goto('/sites');
  await page
    .getByRole('link', { name: /Harbour Lane/ })
    .first()
    .click();
  await page.getByRole('link', { name: 'Tools on this site' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tools on this site');
  await expect(page.getByText('The office recorded no tool at this site.')).toBeVisible();
  await expectNoAxeViolations(page);

  await page.goto('/worker-items');
  await page.getByRole('link', { name: 'Company choices' }).click();
  const card = page.getByRole('region', { name: 'Things handed to workers' });
  await card.getByLabel(/^Yes:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await card.getByRole('link', { name: 'Open the list' }).click();
  await page.getByLabel('What', { exact: true }).fill('Harness (demo)');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('button', { name: /^Receipt to sign/ }).click();
  await expect(page.getByRole('article', { name: 'Receipt to sign' })).toContainText(
    'Harness (demo)',
  );
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Returned today: Harness (demo)' }).click();
  await expect(page.getByText('Nobody has anything from the company.')).toBeVisible();
});

test('a theft with a photo and a summary, and the products on board of a van', async ({
  page,
  baseURL,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/damage-files');
  await page.getByLabel('What happened').selectOption('theft');
  await page.getByLabel('Day it happened or was found').fill(day(-1));
  await page.getByLabel('Place', { exact: true }).fill('Harbour site (demo)');
  await page.getByLabel('What was damaged or stolen, and how').fill('Two drills gone.');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('button', { name: /^Photos and summary/ }).click();
  await page
    .getByLabel('Add a photo')
    .setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: PNG });
  await expect(page.getByRole('status').filter({ hasText: 'Photo saved.' })).toBeVisible();
  const sheet = page.getByRole('article', { name: 'Summary for the insurer' });
  await expect(sheet.getByRole('img')).toHaveCount(1);
  await expect(sheet).toContainText('Two drills gone.');
  const letter = page.getByRole('article', { name: 'Letter: report to the insurer' });
  await expect(letter).toContainText('Two drills gone.');
  await expect(letter).toContainText('Photos enclosed: 1.');
  // The expert's report, stored encrypted and only downloaded.
  await page.getByText(/^\s*Add a paper as a PDF or photo/).click();
  await page.getByLabel(/^File for Theft/).setInputFiles({
    name: 'expert.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic report'),
  });
  const paper = page.getByRole('link', { name: /^Download PDF/ });
  await expect(paper).toBeVisible();
  const saved = page.waitForEvent('download');
  await paper.click();
  expect((await saved).suggestedFilename()).toMatch(/^damage.*\.pdf$/);
  await expectNoAxeViolations(page);

  const made = await page.evaluate(async () => {
    const send = (path: string, body: object) =>
      fetch(`/api/v1${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
    const van = await send('/vehicles', { label: 'Load van (demo)', unit: 'km' });
    const product = await send('/hazardous-products', {
      id: crypto.randomUUID(),
      name: 'Aerosol (demo)',
      diisocyanates: 'no',
      transportLine: 'UN 1950 (demo)',
    });
    return [van.status, product.status];
  });
  expect(made).toEqual([201, 201]);
  await page.goto('/vehicle-loads');
  await page.getByLabel('Vehicle', { exact: true }).selectOption({ label: 'Load van (demo)' });
  await page.getByLabel('Product', { exact: true }).selectOption({ label: 'Aerosol (demo)' });
  await page.getByLabel('Packages').fill('6');
  await page.getByLabel('In each package').fill('0,75');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const load = page.getByRole('article', { name: 'Dangerous products on board' });
  await expect(load).toContainText('UN 1950 (demo)');
  await expect(load).toContainText('In all: 4.5 l');
  await expectNoAxeViolations(page);

  // Its driver of today reads the same lines on the phone, once the company shows the sheets there.
  await setCompanyChoices(baseURL, { workerProductSheets: true });
  const assigned = await page.evaluate(
    async ({ workerId, startsOn }) => {
      const answer = await fetch('/api/v1/vehicles');
      const { vehicles } = (await answer.json()) as { vehicles: { id: string; label: string }[] };
      const van = vehicles.find(({ label }) => label === 'Load van (demo)');
      const response = await fetch(`/api/v1/vehicles/${van?.id ?? ''}/assignments`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ workerId, startsOn, endsOn: null }),
      });
      return response.status;
    },
    { workerId: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', startsOn: day(0) },
  );
  expect(assigned).toBe(201);
  await signInAs(page, /Robin Worker/);
  const aboard = page.getByRole('region', { name: 'Safety data sheets for today' });
  await expect(aboard).toContainText('Load van (demo)');
  await expect(aboard).toContainText('UN 1950 (demo)');
  await expectNoAxeViolations(page);
});

test('a worker reads what the company handed to them, once the company shows it', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { workerItems: true, workerOwnItems: false });
  await signInAs(page, /Alex Admin/);
  await page.goto('/worker-items');
  // Robin's worker record in the seed.
  await page
    .getByLabel('Worker', { exact: true })
    .selectOption('5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02');
  await page.getByLabel('Kind', { exact: true }).selectOption('key');
  await page.getByLabel('What', { exact: true }).fill('Site key (demo)');
  await page.getByLabel('Serial or key number').fill('SYNTH-K1');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('button', { name: /^Returned today: Site key/ })).toBeVisible();

  await page.context().clearCookies();
  await signInAs(page, /Robin Worker/);
  const own = page.getByRole('region', { name: 'What you received from the company' });
  await expect(page.getByRole('button', { name: 'Start work' })).toBeVisible();
  await expect(own).toHaveCount(0);

  await setCompanyChoices(baseURL, { workerOwnItems: true });
  await page.reload();
  await expect(own).toContainText('Site key (demo)');
  await expect(own).toContainText('number SYNTH-K1');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
  await setCompanyChoices(baseURL, { workerItems: false, workerOwnItems: false });
});
