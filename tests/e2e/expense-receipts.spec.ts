import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC14 first slice, ADR 0036. Goes offline: the app must come from the service worker.
test.use({ serviceWorkers: 'allow' });

/** A real 1×1 PNG, so the browser decodes and re-encodes it like a camera photo. */
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

test('a worker submits a receipt offline, it arrives once on reconnect, and a rejection keeps its reason', async ({
  browser,
}) => {
  const note = `Quay car park ${String(Date.now())} (demo)`;
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await worker.getByRole('link', { name: 'Add a receipt' }).click();
  await expect(worker.getByRole('heading', { level: 1 })).toHaveText('Expense receipts');

  await workerContext.setOffline(true);
  await worker
    .getByLabel('Take a photo')
    .setInputFiles({ name: 'receipt.png', mimeType: 'image/png', buffer: PNG });
  await expect(worker.getByText(/Photo ready/)).toBeVisible();
  await worker.getByLabel('Amount in euro').fill('12,50');
  await worker.getByLabel('What for').selectOption({ label: 'Parking' });
  await worker.getByLabel('Note (optional)').fill(note);
  await worker.getByRole('button', { name: 'Submit receipt' }).click();
  const phone = worker.getByRole('region', { name: 'On this phone' });
  await expect(phone).toContainText('Waiting to send');
  await expectNoAxeViolations(worker);

  await workerContext.setOffline(false);
  await expect(phone).toBeHidden({ timeout: 20_000 });
  const mine = worker.getByRole('region', { name: 'My receipts' });
  await expect(mine.getByRole('listitem').filter({ hasText: note })).toHaveCount(1);
  await expect(mine.getByRole('listitem').filter({ hasText: note })).toContainText(
    'Waiting for a decision',
  );

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.getByRole('link', { name: 'Expense receipts to review' }).click();
  const review = supervisor.getByRole('region', { name: 'Receipts of your sites' });
  const row = review.getByRole('listitem').filter({ hasText: note });
  await row.getByRole('button', { name: 'Show photo' }).click();
  await expect(row.getByRole('img', { name: /Receipt submitted by Robin Worker/ })).toBeVisible();
  await row.getByRole('button', { name: 'Reject' }).click();
  await row.getByLabel(/Why is it rejected/).fill('Private trip (demo)');
  await row.getByRole('button', { name: 'Reject with this reason' }).click();
  await expect(review).toContainText('Rejected the receipt of Robin Worker (demo)');
  await expectNoAxeViolations(supervisor);
  await supervisorContext.close();

  await worker.reload();
  const decided = worker
    .getByRole('region', { name: 'My receipts' })
    .getByRole('listitem')
    .filter({ hasText: note });
  await expect(decided).toContainText('Rejected');
  await expect(decided).toContainText('Reason: Private trip (demo)');
  await workerContext.close();
});
