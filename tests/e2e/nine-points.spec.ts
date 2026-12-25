import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC85, ADR 0160: the nine points for a self-employed person, answered and printed, never stored.
test('an administrator prints the nine points for a self-employed person', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const name = `Tiler ${test.info().project.name} ${String(Date.now())}`;
  await page.evaluate(async (name) => {
    const post = async (url: string, body: unknown) => {
      const response = await fetch(`/api/v1${url}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${url}: ${await response.text()}`);
      return (await response.json()) as { id: string };
    };
    const employer = await post('/employers', { displayName: `Business of ${name}` });
    await post('/workers', {
      displayName: name,
      employerId: employer.id,
      startsOn: '2026-03-01',
      userId: null,
    });
  }, name);

  await page.goto('/workers');
  await page.getByRole('link', { name: `Self-employed? The nine points for ${name}` }).click();
  await expect(
    page.getByRole('heading', { name: 'Self-employed in your crew: the nine points' }),
  ).toBeVisible();
  const writes: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') writes.push(request.url());
  });
  await page.getByLabel(/^How does this person work/).selectOption('self');
  await page.getByLabel(/^d\) /).selectOption('yes');
  const sheet = page.locator('.print-sheet');
  await expect(sheet).toContainText('yes 1, no 0, not known 8.');
  await expect(sheet).toContainText('Commission: until 28 Feb 2027.');
  await expect(sheet).toContainText('Flie holds no vehicle or item of yours');
  await expectNoAxeViolations(page);
  expect(writes).toEqual([]);
  // The answers are gone after leaving the page.
  await page.reload();
  await expect(sheet).toContainText('yes 0, no 0, not known 9.');
});
