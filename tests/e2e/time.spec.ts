import { expect, test, type Page } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// Each scenario changes or inspects Robin's server-side time state independently.
test.use({ freshDataPerTest: true });

const card = (page: Page) => page.getByRole('region', { name: 'Working time' });

async function signInAsIdleWorker(page: Page): Promise<void> {
  await signInAs(page, /Robin Worker/);
  await expect(card(page)).toContainText('You are not working.');
}

test('a worker starts at the planned site with one tap, takes a break and stops', async ({
  page,
}) => {
  await signInAsIdleWorker(page);
  // Choose explicitly so the scenario does not depend on the seed's planned site.
  await card(page).getByRole('button', { name: 'Change site' }).click();
  await card(page).getByLabel('Harbour Lane 12 (demo)').check();
  await card(page).getByRole('button', { name: 'Use this site' }).click();
  await expect(card(page)).toContainText('at Harbour Lane 12 (demo)');
  await card(page).getByRole('button', { name: 'Start work' }).click();
  await expect(card(page).getByRole('status')).toContainText('Working since');
  await expect(card(page)).toContainText('not an official attendance registration');
  await expectNoAxeViolations(page);

  await card(page).getByRole('button', { name: 'Take a break' }).click();
  await expect(card(page).getByRole('status')).toContainText('On a break since');
  await card(page).getByRole('button', { name: 'Resume work' }).click();
  await expect(card(page).getByRole('status')).toContainText('Working since');
  await card(page).getByRole('button', { name: 'Stop work' }).click();
  await expect(card(page).getByRole('status')).toContainText('You are not working.');
  await expect(card(page)).toContainText('Worked today:');

  // The state survives a reload: it comes from the server, not the page.
  await page.reload();
  await expect(card(page).getByRole('status')).toContainText('You are not working.');
});

test('a worker starts with the site pending and sets it afterwards, keeping the start time', async ({
  page,
}) => {
  await signInAsIdleWorker(page);
  await card(page).getByRole('button', { name: 'Change site' }).click();
  await card(page).getByLabel('Not known yet, choose later').check();
  await card(page).getByRole('button', { name: 'Use this site' }).click();
  await expect(card(page)).toContainText('Site not chosen yet');
  await card(page).getByRole('button', { name: 'Start work' }).click();
  const status = card(page).getByRole('status');
  await expect(status).toContainText('Working since');
  const startedText = await status.textContent();

  await card(page).getByRole('button', { name: 'Choose the site' }).click();
  await card(page).getByLabel('Harbour Lane yard (demo)').check();
  await card(page).getByRole('button', { name: 'Use this site' }).click();
  await expect(card(page)).toContainText('at Harbour Lane yard (demo)');
  await expect(card(page)).toContainText('site set afterwards');
  await expect(status).toHaveText(startedText ?? '');
  await expectNoAxeViolations(page);

  await card(page).getByRole('button', { name: 'Stop work' }).click();
  await expect(status).toContainText('You are not working.');
});

test('an administrator without a worker record gets no time card, and is told why', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const company = page.getByRole('region', { name: 'Your company' });
  await expect(company).toContainText('You have no worker record');
  await expect(card(page)).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Start work' })).toHaveCount(0);
});

test('Use my location ranks open sites on the device and only preselects the nearest', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: 51.051, longitude: 3.721 });
  const sent: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/')) sent.push(`${request.url()} ${request.postData() ?? ''}`);
  });
  await signInAsIdleWorker(page);
  await card(page).getByRole('button', { name: 'Change site' }).click();
  await card(page).getByRole('button', { name: 'Use my location' }).click();
  await expect(card(page)).toContainText('Nearest site: Harbour Lane 12 (demo)');
  await expect(card(page).getByLabel(/Harbour Lane 12 \(demo\)/)).toBeChecked();
  await expect(card(page)).toContainText(/\d+ m/);
  await expectNoAxeViolations(page);
  // The position never leaves the device, and nothing is recorded until Start work.
  expect(sent.filter((line) => line.includes('51.05') || line.includes('time-events'))).toEqual([]);
});

test('a scanned site code preselects the site, and an unknown code leaves Start work available', async ({
  page,
}) => {
  await signInAsIdleWorker(page);
  await page.goto('/?site=8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02');
  await expect(card(page)).toContainText('at Harbour Lane yard (demo)');
  await expect(card(page)).toContainText('Tap Start work to confirm');
  await expect(page).toHaveURL(/\/$/);
  await expect(card(page).getByRole('status').first()).toContainText('You are not working.');

  // The archived depot is not an open site.
  await page.goto('/?site=8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03');
  await expect(card(page)).toContainText('does not match an open site');
  await expect(card(page).getByRole('button', { name: 'Start work' })).toBeEnabled();
});
