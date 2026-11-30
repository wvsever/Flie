import { expect, test } from '@playwright/test';
import { expectNoAxeViolations, signInAs } from './support';

/** Days well ahead, different per browser project, since the projects share one database. */
function requestedDays(project: string): { first: string; last: string } {
  const offset = project === 'mobile-chromium' ? 40 : 50;
  const day = (n: number): string =>
    new Date(Date.now() + (offset + n) * 86_400_000).toISOString().slice(0, 10);
  return { first: day(0), last: day(2) };
}

test('a worker asks for time off, an administrator approves it, and the worker sees the answer', async ({
  browser,
}, testInfo) => {
  const { first, last } = requestedDays(testInfo.project.name);
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const timeOff = worker.getByRole('region', { name: 'Time off' });
  await timeOff.getByLabel('Reason').selectOption({ label: 'Compensatory rest day' });
  await timeOff.getByLabel('First day').fill(first);
  await timeOff.getByLabel('Last day').fill(last);
  await timeOff.getByRole('button', { name: 'Send request' }).click();
  await expect(timeOff.getByRole('status')).toContainText('Request sent.');
  await expect(timeOff).toContainText('Compensatory rest day');
  await expect(timeOff).toContainText('3 whole day(s)');
  await expect(timeOff).toContainText('Waiting');
  await expectNoAxeViolations(worker);

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  const review = admin.getByRole('region', { name: 'Time-off requests' });
  await expect(review).toContainText('Robin Worker (demo)');
  await expect(review).toContainText('Compensatory rest day');
  await expectNoAxeViolations(admin);
  await review
    .getByRole('button', { name: 'Approve the request of Robin Worker (demo)' })
    .first()
    .click();
  await expect(review.getByRole('status')).toContainText('Approved. The days are now on the plan.');
  await expect(review).toContainText('Approved and not yet over');

  await worker.reload();
  await expect(timeOff).toContainText('Approved');
  // Approved and not yet started: the worker can still withdraw it.
  await expect(
    timeOff.getByRole('button', { name: /Cancel the request for/ }).first(),
  ).toBeEnabled();
  await adminContext.close();
  await workerContext.close();
});
