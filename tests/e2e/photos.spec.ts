import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs, installedForOffline } from './support';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
/** A real 1×1 PNG, so the browser decodes and re-encodes it like a camera photo. */
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

test('a worker adds a photo offline, it uploads on reconnect and the supervisor sees it', async ({
  browser,
}) => {
  const title = `Photo check ${String(Date.now())} (demo)`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  const orders = admin.getByRole('region', { name: 'Work orders' });
  await orders.getByLabel('Title').fill(title);
  await orders.getByRole('button', { name: 'Create' }).click();
  const row = orders.getByRole('listitem').filter({ hasText: title });
  await row.getByLabel('Assign to').selectOption({ label: 'Robin Worker (demo)' });
  await row.getByRole('button', { name: 'Assign' }).click();
  await expect(row).toContainText('For Robin Worker (demo)');
  await adminContext.close();

  const workerContext = await browser.newContext({ serviceWorkers: 'allow' });
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await installedForOffline(worker);
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await mine.getByRole('button', { name: 'Start' }).click();
  await expect(mine).toContainText('In progress');

  await workerContext.setOffline(true);
  await mine
    .getByLabel('Add photo')
    .setInputFiles({ name: 'site.png', mimeType: 'image/png', buffer: PNG });
  await expect(mine).toContainText('Photo waiting to upload.');
  await expectNoAxeViolations(worker);
  await workerContext.setOffline(false);
  // Uploads on reconnect, retrying for a few seconds while the connection settles.
  await expect(mine).toContainText('Photo added.', { timeout: 20_000 });
  await expect(mine).not.toContainText('waiting to upload');
  await mine.getByRole('button', { name: 'Mark complete' }).click();
  await mine.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(mine).toContainText('Completed');
  await expect(mine).not.toContainText('Waiting to be sent');
  await workerContext.close();

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto(`/sites/${HARBOUR}`);
  const review = supervisor
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await review.getByRole('button', { name: 'Show photos' }).click();
  const image = review.getByRole('img', { name: `Photo 1 of ${title}` });
  await expect(image).toBeVisible();
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1);
  await supervisorContext.close();
});

test('a worker starts, photographs and completes a work order offline; all of it arrives on reconnect', async ({
  browser,
}) => {
  const title = `Offline order ${String(Date.now())} (demo)`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  const orders = admin.getByRole('region', { name: 'Work orders' });
  await orders.getByLabel('Title').fill(title);
  await orders.getByRole('button', { name: 'Create' }).click();
  const row = orders.getByRole('listitem').filter({ hasText: title });
  await row.getByLabel('Assign to').selectOption({ label: 'Robin Worker (demo)' });
  await row.getByRole('button', { name: 'Assign' }).click();
  await expect(row).toContainText('For Robin Worker (demo)');
  await adminContext.close();

  const workerContext = await browser.newContext({ serviceWorkers: 'allow' });
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await installedForOffline(worker);
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await expect(mine).toContainText('Assigned');

  await workerContext.setOffline(true);
  await mine.getByRole('button', { name: 'Start' }).click();
  await expect(mine).toContainText('In progress');
  await expect(mine).toContainText('Waiting to be sent from this device.');
  await mine
    .getByLabel('Add photo')
    .setInputFiles({ name: 'site.png', mimeType: 'image/png', buffer: PNG });
  await expect(mine).toContainText('Photo waiting to upload.');
  await mine.getByRole('button', { name: 'Mark complete' }).click();
  await mine.getByLabel('Note for the supervisor (optional)').fill('Done without signal');
  await mine.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(mine).toContainText('Completed');
  await expect(mine).toContainText('Note: Done without signal');
  await expectNoAxeViolations(worker);

  await workerContext.setOffline(false);
  // The start, then the photo and the completion, once the connection settles.
  await expect(mine).not.toContainText('Waiting to be sent', { timeout: 20_000 });
  await expect(mine).not.toContainText('waiting to upload', { timeout: 20_000 });
  await expect(mine).toContainText('Completed');
  await workerContext.close();

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto(`/sites/${HARBOUR}`);
  const review = supervisor
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await expect(review).toContainText('Completed');
  await expect(review).toContainText('Note: Done without signal');
  await review.getByRole('button', { name: 'Show photos' }).click();
  await expect(review.getByRole('img', { name: `Photo 1 of ${title}` })).toBeVisible();
  await supervisorContext.close();
});
