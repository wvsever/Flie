import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { asAdmin, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// A Dimona reference, a permit's renewal, working partners and contact persons in the dossier (BC4,
// BC11 and BC36; ADRs 0202 and 0203), and a health decision (BC8, ADR 0210), against the real server, which has a test key. Everything is
// synthetic, recorded for a company made for this test, and removed again.
const CHOICES = [
  'dimonaReferences',
  'permitRenewals',
  'fitnessDecisions',
  'workingPartners',
  'companyContacts',
];
const day = (offset: number): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    Date.now() + offset * 86_400_000,
  );

async function expectFits(page: Page): Promise<void> {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
}

test('the office keeps encrypted papers and people in the dossier, once switched on', async ({
  page,
  baseURL,
}, testInfo) => {
  const mark = `${testInfo.project.name} ${String(Date.now())} (demo)`;
  const [own, posted] = [`Olga ${mark}`, `Pavel ${mark}`];
  await setCompanyChoices(baseURL, Object.fromEntries(CHOICES.map((choice) => [choice, false])));
  await asAdmin(baseURL, async (api, headers) => {
    const post = async (path: string, data: object, method: 'post' | 'put' = 'post') => {
      const answer = await api[method](`/api/v1/${path}`, { headers, data });
      expect([200, 201], await answer.text()).toContain(answer.status());
    };
    const employers = async () =>
      (
        (await (await api.get('/api/v1/employers', { headers })).json()) as {
          employers: { id: string; displayName: string; ownCompany: boolean }[];
        }
      ).employers;
    await post('employers', { displayName: `Roofers ${mark}` });
    const all = await employers();
    const ownId = all.find(({ ownCompany }) => ownCompany)?.id;
    const subId = all.find(({ displayName }) => displayName === `Roofers ${mark}`)?.id;
    await post('workers', { displayName: own, employerId: ownId, startsOn: day(-30) });
    await post('workers', { displayName: posted, employerId: subId, startsOn: day(-30) });
    const { workers } = (await (await api.get('/api/v1/workers', { headers })).json()) as {
      workers: {
        id: string;
        displayName: string;
        engagements: { id: string; version: number }[];
      }[];
    };
    const worker = workers.find(({ displayName }) => displayName === posted);
    await post(
      `engagements/${worker?.engagements[0]?.id ?? ''}/posting`,
      { version: worker?.engagements[0]?.version, postingStatus: 'posted' },
      'put',
    );
    await post('dossier-documents', {
      id: crypto.randomUUID(),
      workerId: worker?.id,
      kind: 'work-permit',
      validFrom: day(-300),
      validUntil: day(20),
    });
  });

  await signInAs(page, /Alex Admin/);
  await page.goto('/dossier');
  await expect(page.locator('.worker').filter({ hasText: own })).toBeVisible();
  await expect(page.locator('flie-people-papers')).toHaveCount(0);

  await setCompanyChoices(baseURL, Object.fromEntries(CHOICES.map((choice) => [choice, true])));
  await page.reload();
  const company = page.locator('section').filter({
    has: page.getByRole('heading', { level: 2, name: `Roofers ${mark}` }),
  });
  await expect(company.locator('[data-liaison]')).toBeVisible();
  await page
    .getByRole('button', { name: `Add a contact person, Roofers ${mark}`, exact: true })
    .click();
  const contacts = company.locator('[data-papers="contacts"]');
  await contacts.getByLabel('Name').fill('Kim Liaison (demo)');
  await contacts.getByLabel('Phone').fill('+32 2 555 01 00');
  await contacts.getByLabel('E-mail').fill('kim@example.invalid');
  await contacts.getByLabel('Is the liaison person for posted workers').check();
  await expectFits(page);
  await contacts.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(contacts.getByRole('link', { name: 'kim@example.invalid' })).toBeVisible();
  await expect(company.locator('[data-liaison]')).toHaveCount(0);

  const partners = company.locator('[data-papers="partners"]');
  await partners.getByRole('button', { name: /^Add a partner or helper/ }).click();
  await partners.getByLabel('Name').fill('Noor Partner (demo)');
  await partners.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(partners).toContainText('No day of registration in the KBO recorded');

  const renewal = page.locator('.worker').filter({ hasText: posted }).locator('[data-papers]');
  await expect(renewal).toHaveCount(1);
  await renewal.getByRole('button', { name: /^Record the renewal/ }).click();
  await renewal.getByLabel('Day the renewal was asked for').fill(day(-3));
  await renewal.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(renewal).toContainText('no temporary paper recorded');

  const dimona = page.locator('.worker').filter({ hasText: own }).locator('[data-papers="dimona"]');
  await dimona.getByRole('button', { name: /^Record the Dimona reference/ }).click();
  // By role: the button just pressed has the same words in its label until the form replaces it.
  await dimona.getByRole('textbox', { name: 'Dimona reference' }).fill('SYNTH-DIMONA-1');
  await dimona.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(dimona).toContainText('no day of the declaration recorded');

  const fitness = page
    .locator('.worker')
    .filter({ hasText: own })
    .locator('[data-papers="fitness"]');
  await fitness.getByRole('button', { name: /^Record the decision/ }).click();
  await expect(fitness.getByLabel('Decision of the occupational physician')).toHaveValue('');
  await fitness.getByLabel('Decision of the occupational physician').selectOption('adapted');
  await fitness.getByLabel('Day of the decision').fill(day(-3));
  await fitness.getByLabel('Next date on the form').fill(day(300));
  await expectFits(page);
  await fitness.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(fitness).toContainText('Measures or other work asked');
  await expect(fitness).toContainText('Read on the form which measures');
  await expectFits(page);
  if (process.env['E2E_SCREENS'] === '1')
    await page.screenshot({ path: testInfo.outputPath('people-papers.png'), fullPage: true });

  // The permit itself is stored encrypted too, and can be removed (ADR 0209).
  const crew = page.locator('.worker').filter({ hasText: posted });
  const permit = crew.locator('flie-dossier-documents .row').filter({ hasText: 'Work permit' });
  await expect(permit).toHaveCount(1);

  for (const card of [contacts, partners, renewal, dimona, fitness]) {
    await card.getByRole('button', { name: /^Remove/ }).click();
    await card.getByRole('button', { name: /^Yes, remove/ }).click();
    await expect(card).toContainText('Nothing recorded yet.');
  }
  await permit.getByRole('button', { name: /^Remove/ }).click();
  await permit.getByRole('button', { name: /^Yes, remove/ }).click();
  await expect(permit).toHaveCount(0);
  await setCompanyChoices(baseURL, Object.fromEntries(CHOICES.map((choice) => [choice, false])));
});
