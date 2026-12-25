import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC65, ADR 0194: the customer and the contractor sign the acceptance of one phase on the screen.
test('both parties sign the acceptance of a phase on the screen', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Acceptance and guarantee dates' }).first().click();
  const records = page.getByRole('region', { name: 'Acceptance records' });
  await records.getByLabel('Phase or building').fill('Building A (demo)');
  await records.getByLabel('Result').selectOption('with');
  await records.getByLabel('Reservations').fill('Paint in the hall (demo)');
  await records.getByRole('button', { name: 'Sign on this screen' }).click();
  await expect(records).toContainText('The customer accepts the works with these reservations:');
  await expect(records).toContainText('Paint in the hall (demo)');
  await expectNoAxeViolations(page);
  await records.getByRole('button', { name: 'Sign', exact: true }).click();
  await expect(records.getByRole('alert')).toContainText('Both names and both signatures');

  for (const [side, name] of [
    ['customer', 'Ann Peeters (demo)'],
    ['contractor', 'Alex Admin (demo)'],
  ] as const) {
    const signer = records.getByRole('group', { name: `Signature of the ${side}` });
    await signer.getByLabel('Name').fill(name);
    const pad = signer.getByRole('img');
    await pad.scrollIntoViewIfNeeded();
    const box = await pad.boundingBox();
    if (box === null) throw new Error('no area to sign');
    await page.mouse.move(box.x + 20, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + 10, { steps: 5 });
    await page.mouse.up();
  }
  await records.getByRole('button', { name: 'Sign', exact: true }).click();
  await expect(records.getByRole('status')).toContainText('Saved.');

  await page.reload();
  const kept = records.getByRole('listitem').filter({ hasText: 'Building A (demo)' });
  await expect(kept).toContainText('signed on the screen');
  await kept.getByRole('button', { name: 'Show the record' }).click();
  await expect(kept.getByRole('img', { name: 'Signature of Ann Peeters (demo)' })).toBeVisible();
  await expect(kept).toContainText('Check code:');
  await expectNoAxeViolations(page);
  page.once('dialog', (dialog) => void dialog.accept());
  await kept.getByRole('button', { name: 'Remove' }).click();
  await expect(kept).toHaveCount(0);
});
