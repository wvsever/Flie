import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC98, ADR 0219: the dated rules for a heat pump on a quotation, and the company's own list of models.
test('a quotation with a heat pump shows the European date', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  await page.evaluate(async (label) => {
    const response = await fetch('/api/v1/projects', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ label }),
    });
    if (!response.ok) throw new Error(await response.text());
  }, `Heated ${tag} (demo)`);
  await page.goto('/quotations/heat-pumps');
  await page.getByLabel('Name or model number').fill(`Split ${tag} (demo)`);
  await page.getByLabel('Kind').selectOption('air-water');
  await page.getByLabel('Rated power on the label (kW)').fill('7,5');
  await page.getByLabel('GWP of the refrigerant, from the label').fill('675');
  await page.getByRole('button', { name: 'Save' }).click();
  const model = page.getByRole('listitem').filter({ hasText: `Split ${tag} (demo)` });
  await expect(model).toContainText('1 Jan 2027');
  await expectNoAxeViolations(page);
  await page.goto('/quotations');
  const taxes = page.getByRole('region', { name: 'Tax codes' });
  await taxes.getByLabel('Label').fill(`Rate ${tag}`);
  await taxes.getByLabel('Rate (%)').fill('6');
  await taxes.getByRole('button', { name: 'Add tax code' }).click();
  await expect(page.getByText(`Tax code Rate ${tag} added.`)).toBeVisible();
  const start = page.getByRole('region', { name: 'New quotation' });
  await start.getByLabel('Project').selectOption({ label: `Heated ${tag} (demo)` });
  await start.getByLabel('Title').fill('Heating (synthetic)');
  await start.getByRole('button', { name: 'Start quotation' }).click();

  await page.getByRole('button', { name: 'Add line' }).click();
  const line = page.getByRole('group', { name: 'Line 1' }).getByLabel('Description');
  const card = page.getByRole('region', { name: 'Boiler, heat pump or air conditioner' });
  await line.fill('Tiles for the hall');
  await expect(card).toBeHidden();
  await line.fill('Air-to-water heat pump');
  await card.getByLabel('Model from your list').selectOption({ label: `Split ${tag} (demo)` });
  await expect(card.getByLabel('Rated power on the label (kW)')).toHaveValue('7.5');
  await expect(card.getByLabel('What do you offer to place?')).toHaveValue('air-water');
  await card.getByLabel('GWP of the refrigerant, from the label').fill('');
  await expect(card).toContainText('Not known: fill in the power and the GWP');
  await card.getByLabel('Rated power on the label (kW)').fill('8');
  await card.getByLabel('GWP of the refrigerant, from the label').fill('675');
  await card.getByLabel('Planned day of placing').fill('2026-12-31');
  await expect(card).toContainText('From 1 Jan 2027 this type may no longer');
  await card.getByLabel('Planned day of placing').fill('2027-01-15');
  await expect(card).toContainText('keeps the proof for five years');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});
