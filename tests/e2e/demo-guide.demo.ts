import { devices, expect, test, type Page } from '@playwright/test';
import { addDays, isoWeekday, isWorkday } from '../../scripts/demo-calendar.ts';
import { belgianDay, FIRST_SCREEN_TIMEOUT_MS } from './support';

/** Brussels date `offset` days from today. */
const brusselsDate = (offset: number): string =>
  addDays(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date()),
    offset,
  );
/** Whether the demo plans that day: a weekday that is no Belgian public holiday. */
const workday = (offset: number): boolean => isWorkday(brusselsDate(offset));

/**
 * Every person and promise the demo guide (docs/demo-guide.md) names, checked in the Dutch
 * demo company that `node scripts/demo-data.ts` builds. If this fails after a change to the
 * app or the generator, update the guide in the same change.
 */

async function signInAs(page: Page, name: string): Promise<void> {
  await page.goto('/sign-in');
  await page.getByRole('button', { name: new RegExp(name) }).click();
  // The first signed-in screen of a fresh browser context: see FIRST_SCREEN_TIMEOUT_MS.
  await expect(
    page.getByRole('heading', { name: `Hallo, ${name.split(' ')[0] ?? name}` }),
  ).toBeVisible({ timeout: FIRST_SCREEN_TIMEOUT_MS });
}

function card(page: Page, text: string): ReturnType<Page['getByRole']> {
  return page.getByRole('listitem').filter({ hasText: text });
}

test('the sign-in page offers everyone the guide names', async ({ page }) => {
  await page.goto('/sign-in');
  for (const name of [
    'Dries Aerts',
    'Wim Hermans',
    'Tom Wouters',
    'Jan Renard',
    'Lien Martin',
    'Kevin Vermeulen',
  ]) {
    await expect(page.getByRole('button', { name: new RegExp(name) })).toBeVisible();
  }
});

test.describe('as a worker, on a phone', () => {
  const pixel: Record<string, unknown> = { ...devices['Pixel 7'] };
  delete pixel['defaultBrowserType'];
  test.use(pixel);

  test('Dries Aerts sees his site, the published plan and his work order', async ({ page }) => {
    page.on('response', (response) => {
      if (response.url().includes('/api/') && response.status() >= 400) {
        console.log(`${String(response.status())} ${response.url()}`);
      }
    });
    await signInAs(page, 'Dries Aerts');
    // Today names only today's site, not the yard or Gent he goes to on other days. On a day with
    // one crew site the list is hidden and the time card names the address instead.
    const sites = page.getByRole('region', { name: /Je werven? vandaag/ });
    await expect(page.getByText('Kapucijnenvoer 41, 8000 Brugge').first()).toBeVisible();
    await expect(sites.getByText('Stapelplaats Kortrijk')).toHaveCount(0);
    // A worker's plan has no revision line (decision of 6 December 2026).
    await expect(page.getByText(/Planningsversie/)).toHaveCount(0);
    // His two weeks vary: a Thursday in Gent and an early morning at the yard.
    const plan = page.getByRole('region', { name: 'Jouw planning' });
    // The preview shows the first few shifts; which ones depends on the weekday.
    await plan.getByRole('button', { name: /Alle \d+ shiften tonen/ }).click();
    await expect(plan.getByText(/Appartementen Gent/).first()).toBeVisible();
    await expect(plan.getByText(/06:30–08:30 · Stapelplaats Kortrijk/)).toBeVisible();
    // The company's days off (BC12), invented for the demo.
    await expect(
      plan.getByRole('heading', { name: 'Vrije dagen van het bedrijf, komende zes weken' }),
    ).toBeVisible();
    await expect(plan.getByText('Collectieve rustdag (demo)')).toBeVisible();
    await expect(plan.getByText('Bouwverlof (demo)')).toBeVisible();
    await expect(page.getByText('Badkamer: leidingen plaatsen')).toBeVisible();
    await expect(page.getByText('Bezig').first()).toBeVisible();
  });

  test('Wim Hermans started without a site when crews are clocked in', async ({ page }) => {
    await signInAs(page, 'Wim Hermans');
    await expect(page.getByText('Graslei 9, 2800 Mechelen')).toBeVisible();
    // Crews are clocked in only on a working day between 06:30 and 21:00.
    if (await page.getByText(/Aan het werk sinds/).isVisible()) {
      await expect(page.getByText('Nog geen werf gekozen').first()).toBeVisible();
    }
  });
});

test('Tom Wouters reviews weeks, the approval history and work to accept', async ({ page }) => {
  await signInAs(page, 'Tom Wouters');
  await expect(page.getByRole('heading', { name: 'Weken goed te keuren' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: /Dakgoot achtergevel vervangen.*Rijwoning Brugge/ }),
  ).toBeVisible();

  await page.goto('/timesheets');
  await page.getByRole('button', { name: 'Vorige week' }).click();
  const ruben = card(page, 'Ruben François');
  await expect(ruben.getByText('Niet ingediend')).toBeVisible();
  // He stayed until 21:30 on Thursday: working-time notes, advice only (BC22, ADR 0044).
  await expect(ruben.getByTestId('working-time-hint')).toBeVisible();
  await ruben.getByRole('button', { name: 'Corrigeren' }).click();
  const notes = ruben.getByRole('region', { name: 'Opmerkingen over arbeidstijd' });
  await expect(notes).toContainText('boven de grens van 11 uur (art. 27)');
  await expect(notes).toContainText('Arbeid tussen 20 en 6 uur');
  // He also worked Saturday morning; a supervisor does not read his agreements, so the note
  // keeps its general next step (BC22, ADR 0044 amendment).
  await expect(notes).toContainText('zaterdagwerk');
  await expect(notes).toContainText('het vrijwillige schriftelijke akkoord van de werknemer');
  await ruben.getByRole('button', { name: 'Corrigeren' }).click();
  await expect(card(page, 'Wim Hermans').getByText('Ingediend', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Vorige week' }).click();
  const dries = card(page, 'Dries Aerts');
  // The list re-renders when the week changes; wait for this week's state first.
  await expect(dries.getByText('Ingediend', { exact: true })).toBeVisible();
  await dries.getByRole('button', { name: 'Corrigeren' }).click();
  const history = dries.getByRole('region', { name: 'Goedkeuringsgeschiedenis' });
  await expect(history).toContainText(/Heropend door .*Middagpauze op vrijdag ontbreekt/);
  await expect(dries.getByRole('button', { name: 'Week goedkeuren' })).toBeVisible();

  await page.goto('/sites');
  await page.getByRole('link', { name: /Rijwoning Brugge/ }).click();
  const gutter = card(page, 'Dakgoot achtergevel vervangen');
  await expect(gutter.getByRole('button', { name: 'Aanvaarden' })).toBeVisible();
  await expect(gutter.getByRole('button', { name: 'Terugsturen' })).toBeVisible();
  await expect(gutter.getByText('Foto’s tonen')).toBeVisible();
});

test('Tom Wouters sees his sites’ facts without the contract value', async ({ page }) => {
  await signInAs(page, 'Tom Wouters');
  await page
    .getByRole('navigation', { name: 'Hoofdmenu' })
    .getByRole('link', { name: 'Verplichtingen' })
    .click();
  const obligations = page.getByRole('region', { name: 'Verplichtingen', exact: true });
  await expect(
    obligations.locator('.site').filter({ hasText: 'Appartementen Gent' }).locator('.facts'),
  ).toHaveText(
    'Gewest: Vlaanderen · Project: contractwaarde niet zichtbaar voor ploegleiders, hoofdaannemer, twee of meer onderaannemers (uit de keten), werken met voorafgaande kennisgeving',
  );
  await expect(obligations).not.toContainText('1.650.000');
});

test('Tom Wouters finds the handover snags at Rijwoning Brugge, one to accept', async ({
  page,
}) => {
  await signInAs(page, 'Tom Wouters');
  await page.goto('/sites');
  await page.getByRole('link', { name: /Rijwoning Brugge/ }).click();
  const snags = page.getByRole('region', { name: 'Opleverpunten' });
  await expect(snags).toContainText('1 open');
  await expect(snags).toContainText('1 hersteld, te aanvaarden');
  await expect(snags).toContainText('1 aanvaard');
  const roof = snags.getByRole('listitem').filter({ hasText: 'Loodslab' });
  await expect(roof.getByLabel('Te herstellen door')).toHaveValue(/.+/);
  const bathroom = snags.getByRole('listitem').filter({ hasText: 'Silicone voeg' });
  await expect(bathroom.getByRole('button', { name: 'Aanvaarden' })).toBeVisible();
  await expect(snags.locator('.snag-handover tbody tr')).toHaveCount(3);
});

test('Tom Wouters reads the site diary of the last working day at Appartementen Mechelen', async ({
  page,
}) => {
  await signInAs(page, 'Tom Wouters');
  await page.goto('/sites');
  await page.getByRole('link', { name: /Appartementen Mechelen/ }).click();
  await page.getByRole('link', { name: 'Werfdagboek' }).click();
  await expect(page.getByRole('heading', { name: 'Werfdagboek', level: 1 })).toBeVisible();
  const dayField = page.locator('#diary-date');
  const before = page.getByRole('button', { name: /Dag ervoor/ });
  const note = page.getByLabel('Notitie voor de dag');
  // Step back to the last working day, at most a long weekend away.
  for (let step = 0; step < 5; step += 1) {
    const shown = await dayField.inputValue();
    await before.click();
    await expect(dayField).not.toHaveValue(shown);
    await expect(before).toBeEnabled();
    if ((await note.inputValue()) !== '') break;
  }
  await expect(note).toHaveValue(/Bekisting van de oostgevel/);
  await expect(page.getByLabel('Weer', { exact: true })).toHaveValue('rain');
  await expect(page.getByRole('region', { name: 'Ploeg en uren' })).toContainText('gewerkte uren');
  await expect(page.getByRole('region', { name: 'Werk' })).toContainText(
    'Levering van Bouwmaterialen Voorbeeld (demo): 8',
  );
});

test('Tom Wouters sees two plasterboards short and no price (BC13)', async ({ page }) => {
  await signInAs(page, 'Tom Wouters');
  await page.getByRole('link', { name: 'Aankopen' }).click();
  const differences = page.getByRole('region', { name: 'Verschillen per project' });
  await expect(differences).toContainText('Gipsplaat 260 x 120 (demo)');
  await expect(differences).toContainText(/10 .* besteld, 8 .* geleverd, nog 2 /);
  await expect(page.getByText('Twee platen gebroken')).toBeVisible();
  await expect(page.getByText('€')).toHaveCount(0);
});

test('Kevin Vermeulen sees the prices and a request to order (BC13)', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/purchases');
  await expect(page.getByText('Isolatieplaat 10 cm (demo)').first()).toBeVisible();
  await expect(page.getByText(/11,45/)).toBeVisible();
  await page
    .getByRole('region', { name: 'Nog niet goedgekeurde facturen' })
    .getByRole('link', { name: 'SYNTH-BOUW-0117' })
    .click();
  await expect(page.getByRole('region', { name: 'Vergelijking' })).toContainText(
    /in totaal 10 .* gefactureerd, 8 .* geleverd/,
  );
});

test('Dries Aerts finds the drain pipe to receive at Rijwoning Brugge (BC13)', async ({ page }) => {
  await signInAs(page, 'Dries Aerts');
  await page.getByRole('link', { name: 'Levering noteren' }).click();
  await expect(card(page, 'Sanitair Voorbeeld (demo)')).toContainText('Afvoerbuis 110 mm (demo)');
  await expect(page.getByText('€')).toHaveCount(0);
});

test('Tom Wouters reads the validity of the papers on file at Rijwoning Brugge', async ({
  page,
}) => {
  await signInAs(page, 'Tom Wouters');
  await page.goto('/sites');
  await page.getByRole('link', { name: /Rijwoning Brugge/ }).click();
  const papers = page.getByRole('region', { name: 'Papieren in het dossier' });
  const sofie = papers.getByRole('listitem').filter({ hasText: 'Sofie Janssens' }).first();
  await expect(sofie).toContainText('Tewerkgesteld als: Gedetacheerd naar België.');
  const own = sofie.getByRole('list', { name: /Papieren van Sofie Janssens/ });
  await expect(own.getByRole('listitem').filter({ hasText: 'A1-attest' })).toContainText(
    'Loopt binnenkort af',
  );
  await expect(sofie).toContainText('Limosa-melding');
  const roofer = papers.getByRole('list', { name: /Papieren van Dakwerken Voorbeeld/ });
  await expect(
    roofer.getByRole('listitem').filter({ hasText: 'Arbeidsongevallenverzekering' }),
  ).toContainText('Afgelopen');
  await expect(papers.getByRole('link')).toHaveCount(0);
  await expect(papers.getByRole('button')).toHaveCount(0);
});

test('Kevin Vermeulen sees the revoked snag link the roofer opened twice', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/sites');
  await page.getByRole('link', { name: /Rijwoning Brugge/ }).click();
  const links = page.getByRole('region', { name: 'Links voor onderaannemers' });
  const link = links.getByRole('listitem').filter({ hasText: 'Gestuurd naar de dakwerker' });
  await expect(link).toContainText('Ingetrokken');
  await expect(link).toContainText('2× geopend');
  await expect(link.getByRole('button')).toHaveCount(0);
});

test('Lien Martin reads the safety note in French, and Polish falls back to the original', async ({
  page,
}) => {
  await signInAs(page, 'Lien Martin');
  const messages = page.getByRole('region', { name: 'Berichten voor de ploeg' });
  const note = messages.getByRole('article').filter({ hasText: 'Jan Renard' });
  await expect(note).toContainText('Draag boven niveau 2 altijd je harnas');
  await messages.getByLabel('Berichten tonen in').selectOption('fr');
  await expect(note).toContainText('portez toujours votre harnais');
  await messages.getByLabel('Berichten tonen in').selectOption('pl');
  await expect(note).toContainText('Niet vertaald in het Pools');
  await expect(note.getByRole('button', { name: 'Ik heb dit gelezen' })).toBeEnabled();
  // Her site's permits on Today (ADR 0036 amendment): the parking ban, never who issued it.
  const permits = page.getByRole('region', { name: 'Vergunningen voor deze werf' });
  await expect(permits).toContainText('Parkeerverbod');
  await expect(permits).toContainText('Borden 48 uur vooraf plaatsen');
  await expect(permits).toContainText('Dit scherm is niet de vergunning');
  await expect(permits).not.toContainText('Wegbeheerder');
});

test('Jan Renard sees who confirmed his safety note at Basisschool Leuven', async ({ page }) => {
  await signInAs(page, 'Jan Renard');
  await page.goto('/sites');
  await page.getByRole('link', { name: /Basisschool Leuven/ }).click();
  const section = page.getByRole('region', { name: 'Berichten voor de ploeg' });
  const note = section.getByRole('listitem').filter({ hasText: 'harnas' });
  await expect(note).toContainText('1 van 2 bevestigd');
  await expect(note).toContainText(/Wout Mertens —\s+gelezen op .*, in het Frans/);
  await expect(note).toContainText(/Lien Martin —\s+nog niet bevestigd/);
});

test('Jan Renard sees only the sites he supervises', async ({ page }) => {
  await signInAs(page, 'Jan Renard');
  await page.goto('/sites');
  await expect(page.getByRole('link', { name: /Basisschool Leuven/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Kantoren Namen/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Rijwoning Brugge/ })).toHaveCount(0);
});

test('Kevin Vermeulen sees next week’s plan, people and an exportable week', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/plan');
  await page.getByRole('button', { name: 'Volgende week' }).click();
  await expect(page.getByText(/Doktersbezoek/).first()).toBeVisible();
  await expect(page.getByText(/Verlof/).first()).toBeVisible();
  await expect(page.getByText(/Opleiding veiligheid/).first()).toBeVisible();
  // A concrete pour in Mechelen starts early.
  await expect(page.getByText(/06:00–14:30/).first()).toBeVisible();
  // Revision 2 moved one Thursday shift to a later start.
  await expect(page.getByText(/09:00–15:30/).first()).toBeVisible();

  // The week after next: the rest day, with Dries Aerts planned on it for a reason (BC12).
  await page.getByRole('button', { name: 'Volgende week' }).click();
  await expect(
    page.getByText('Vrije dag: Dringende herstelling van een dak na storm'),
  ).toBeVisible();
  await page.getByRole('link', { name: /^Vrije dagen/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vrije dagen');
  // The rest day is on the Friday after next week, which may already fall in the next year.
  const now = new Date(`${belgianDay()}T12:00:00`);
  const restDay = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7) + 18),
  );
  const year = restDay.getUTCFullYear();
  if (year !== now.getFullYear())
    await page.getByRole('button', { name: `${String(year)} →` }).click();
  await expect(page.getByText('Collectieve rustdag (demo)')).toBeVisible();
  await expect(
    page.getByText('Bron: Verzonnen voor de demo, geen echte sectorkalender').first(),
  ).toBeVisible();

  await page.goto('/people');
  await expect(page.getByText('Pieter Goossens')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Uitnodigingen' })).toBeVisible();

  await page.goto('/timesheets');
  for (let i = 0; i < 3; i += 1) await page.getByRole('button', { name: 'Vorige week' }).click();
  await expect(card(page, 'Tom Wouters').getByText('Goedgekeurd', { exact: true })).toBeVisible();
  const href = await page.getByRole('link', { name: 'CSV downloaden' }).getAttribute('href');
  const csv = await page.evaluate(async (url) => (await fetch(url ?? '')).text(), href);
  expect(csv).toContain('"Tom Wouters"');
});

test('Kevin Vermeulen sees the homeowner, her visits and that she can’t be there', async ({
  page,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page
    .getByRole('navigation', { name: 'Hoofdmenu' })
    .getByRole('button', { name: 'Meer' })
    .click();
  await page
    .getByRole('navigation', { name: 'Hoofdmenu' })
    .getByRole('link', { name: 'Klanten' })
    .click();
  const els = page.getByRole('article', { name: 'Els Maes (klant, demo)' });
  await expect(els).toContainText('Renovatie rijwoning');
  await expect(els.getByRole('button', { name: 'Uitnodiging maken' })).toBeVisible();

  await page.goto('/sites');
  await page.getByRole('link', { name: /Rijwoning Brugge/ }).click();
  const visits = page.getByRole('region', { name: 'Klantbezoeken' });
  await expect(visits.getByText('Gedaan', { exact: true })).toBeVisible();
  await expect(visits.getByText('Gepland', { exact: true })).toBeVisible();
  const moved = visits.getByRole('listitem').filter({ hasText: 'Verplaatst van' });
  await expect(moved).toContainText('Oprit vrijhouden voor de containerwagen');
  await expect(moved).toContainText('Els Maes (klant, demo) kan er niet zijn');
  await expect(moved.getByRole('button', { name: 'Als afgehandeld markeren' })).toBeVisible();
});

test('Kevin Vermeulen sees the obligations per site on their own page', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await expect(page.getByRole('region', { name: 'Verplichtingen vandaag' })).toContainText(
    'Basisschool Leuven · 1 verplicht',
  );
  await page.goto('/obligations');
  const obligations = page.getByRole('region', { name: 'Verplichtingen', exact: true });
  // Covered cleaning at the school: CIaO is required.
  const school = obligations.locator('.site').filter({ hasText: 'Basisschool Leuven' });
  await expect(
    school.getByRole('listitem').filter({ hasText: 'schoonmaak' }).filter({ hasText: 'Verplicht' }),
  ).toBeVisible();
  await expect(school.getByRole('button', { name: 'Bewaren als bewijs' })).toBeVisible();
  // Yesterday's evidence: confirmed at the school, stale at Gent after a corrected amount.
  await obligations.getByRole('button', { name: 'Vorige dag' }).click();
  const keptSchool = obligations.locator('.site').filter({ hasText: 'Basisschool Leuven' });
  await expect(keptSchool).toContainText('Bevestigd, vastgelegd');
  await expect(keptSchool).toContainText('(SYNTH-0001)');
  await expect(
    obligations
      .locator('.site')
      .filter({ hasText: 'Appartementen Gent' })
      .getByText('Verouderd', { exact: true }),
  ).toBeVisible();
  await obligations.getByRole('button', { name: 'Vandaag' }).click();
  // Gent follows the law's date, 1 January 2027, without a configured CIaO start (rule check of
  // 6 December 2026): an attendance duty is required there; Mechelen has no declaration.
  await expect(
    obligations
      .locator('.site')
      .filter({ hasText: 'Appartementen Gent' })
      .getByRole('listitem')
      .filter({ hasText: /CIAW|CIaO/ })
      .filter({ hasText: 'Verplicht' })
      .first(),
  ).toBeVisible();
  await expect(obligations).not.toContainText('De startdatum van CIaO');
  await expect(
    obligations.locator('.site').filter({ hasText: 'Appartementen Mechelen' }),
  ).toContainText('Voor deze werf is op deze dag geen aangifte van werken vastgelegd, en');
  // Brugge is below the threshold: attendance is not applicable.
  await expect(obligations.locator('.site').filter({ hasText: 'Rijwoning Brugge' })).toContainText(
    'Niet van toepassing (3)',
  );
  // Its €180,000 contract needs a declaration of works before the works start (ADR 0042).
  await expect(obligations.locator('.site').filter({ hasText: 'Rijwoning Brugge' })).toContainText(
    'geef de werken aan bij de RSZ voor ze beginnen',
  );
  // Each site names the region and project scope it was evaluated with, or that none is recorded.
  await expect(school.locator('.facts')).toContainText('Gewest: Vlaanderen');
  await expect(school.locator('.facts')).toContainText('onderaannemer, geen onderaannemers');
  await expect(
    obligations.locator('.site').filter({ hasText: 'Kantoren Namen' }).locator('.facts'),
  ).toContainText('Gewest: Wallonië · Project: geen contractwaarde vastgelegd');
  await expect(
    obligations.locator('.site').filter({ hasText: 'Stapelplaats Kortrijk' }).locator('.facts'),
  ).toHaveText('Geen gewest vastgelegd');
});

test('Kevin Vermeulen finds a project’s contract and chain and a site’s region', async ({
  page,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/sites');
  const projects = page.locator('section[aria-labelledby="projects-heading"]');
  const flats = projects.getByRole('listitem').filter({ hasText: 'Nieuwbouw appartementen' });
  await flats.getByText('Contract en keten').click();
  await expect(flats.getByLabel('Contractwaarde zonder btw (€)')).toHaveValue('1650000.00');
  // The chain marks the company, so its role and levels come from there (ADR 0030 amendment).
  await expect(flats.locator('[data-scope="from-chain"]')).toContainText('hoofdaannemer');
  await expect(flats.getByLabel('Je bedrijf is')).toHaveCount(0);
  await expect(
    flats.getByLabel('De werken hebben een voorafgaande kennisgeving volgens de Welzijnswet nodig'),
  ).toHaveValue('yes');
  const offices = projects.getByRole('listitem').filter({ hasText: 'Inrichting kantoren' });
  await offices.getByText('Contract en keten').click();
  await expect(offices.getByLabel('Contractwaarde zonder btw (€)')).toHaveValue('');
  await page.getByRole('link', { name: 'Stapelplaats Kortrijk' }).click();
  await expect(page.getByLabel('Gewest van deze werf')).toHaveValue('');
});

test('Kevin Vermeulen reads the catch-up rest owed for Sunday work (BC22)', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/plan');
  await page.getByRole('link', { name: 'Inhaalrust voor zondags- en feestdagwerk' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Inhaalrust');
  // Bruges: a Sunday two weeks ago with the Tuesday after planned as catch-up rest.
  await expect(page.locator('li[data-state="granted"]')).toHaveCount(1);
  await expect(page.locator('li[data-state="granted"]')).toContainText('Gegeven op');
  // Mechelen: last Sunday, with no rest day yet.
  await expect(page.locator('li[data-state="open"], li[data-state="overdue"]')).toHaveCount(1);
});

test('Kevin Vermeulen reads the working-time arrangements and the notes they word (BC22)', async ({
  page,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Arbeidstijdregelingen' }).click();
  const list = page.getByRole('region', { name: 'Vastgelegde regelingen' });
  await expect(list.locator('li[data-kind="saturday-agreement"]')).toContainText('Ruben François');
  await expect(list.locator('li[data-kind="overtime-agreement"]')).toContainText(
    'Personeelsdossier, map op kantoor',
  );

  await page.goto('/timesheets');
  await page.getByRole('button', { name: 'Vorige week' }).click();
  const ruben = card(page, 'Ruben François');
  await ruben.getByRole('button', { name: 'Corrigeren' }).click();
  const notes = ruben.getByRole('region', { name: 'Opmerkingen over arbeidstijd' });
  await expect(notes).toContainText('Het zaterdagakkoord van de werknemer vanaf');
});

test('Kevin Vermeulen reads the joint committee of the manual workers (BC29)', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Paritair comité' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Paritair comité');
  const today = page.getByRole('region', { name: 'Vandaag van toepassing' });
  await expect(today.locator('li[data-group="manual"]')).toContainText('paritair comité 124');
  await expect(today.locator('li[data-group="other"]')).toContainText('niet ingevuld');
  // The scope rules are folded away under the short introduction.
  await page.getByText('De bevoegdheidsregels en de lijst voor slecht weer').click();
  await expect(
    page.getByText(
      /^Voor de bedienden van een bouwbedrijf is dat normaal paritair comité 200, het aanvullend/,
    ),
  ).toBeVisible();
  await expect(today.locator('li[data-group="other"]')).toContainText(
    'normaal paritair comité 200; je sociaal secretariaat bevestigt het',
  );
});

test('Kevin Vermeulen reads the yearly hours of royal decree no. 213 (BC22)', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/timesheets');
  await page.getByRole('link', { name: /^Uren per jaar \(bouw\)/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Uren per jaar (bouw)');
  // Gent: last Saturday worked and a 13-hour Thursday last week.
  // In the first days of a year that week lies in the year before.
  const saturday = brusselsDate(-1 - isoWeekday(belgianDay()));
  await page.getByRole('combobox', { name: 'Jaar' }).selectOption(saturday.slice(0, 4));
  const ruben = page.locator('li[data-worker]').filter({ hasText: 'Ruben François' });
  await expect(ruben).toContainText('Zaterdaguren');
  await expect(ruben).toContainText('van 96');
  await expect(page.getByText('Koninklijk besluit nr. 213 van 26 september 1983')).toBeVisible();
});

test('Kevin Vermeulen sees who and what is not ready to start', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/plan');
  const section = page.getByRole('region', { name: 'Klaar om te starten' });
  await section.getByText('Klaar om te starten').click();
  await expect(section.getByRole('status')).toContainText('hiaten en');
  await expect(section).toContainText(
    'zegt nooit dat een aangifte, Limosa-melding of Dimona bestaat',
  );
  // BC11: Schuur Waver starts in a few weeks, with neither Walloon notice recorded yet.
  const letter = section.locator('[data-notice="wallonia-letter"]');
  await expect(letter).toContainText('Schuur Waver');
  await expect(letter).toContainText('Uiterlijk op');
  await expect(section.locator('[data-notice="wallonia-notice"]')).toContainText('Uiterlijk op');
  // The plan has working days only; check the next one of today and tomorrow.
  const day = workday(1) ? 1 : workday(0) ? 0 : null;
  test.skip(day === null, 'Neither today nor tomorrow is a working day.');
  if (day === 0) await section.getByRole('button', { name: 'Vandaag', exact: true }).click();
  // Appartementen Mechelen has no declaration of works: a gap, with the site page to record it.
  const mechelen = section
    .getByRole('listitem')
    .filter({ hasText: 'Appartementen Mechelen' })
    .filter({ hasText: 'aangifte van werken' });
  await expect(mechelen).toContainText('Hiaat');
  await expect(mechelen).toContainText('geen aangifte van werken ingevuld');
  await expect(section).toContainText('Klaar:');
  // Breda: Wout came after Bram's last planned day there; Jens was there with Bram (BC28).
  const replacement = section.getByRole('listitem').filter({ hasText: 'Bram Claes' });
  await expect(replacement).toHaveCount(1);
  await expect(replacement).toContainText('van Wout De Smet op Werf Breda');
  // From Tuesday to Thursday the posted roofer, with no Limosa recorded, is a question.
  const checked = isoWeekday(brusselsDate(day ?? 0));
  if (checked >= 2 && checked <= 4) {
    const roofer = section.getByRole('listitem').filter({ hasText: 'gedetacheerd naar België' });
    await expect(roofer).toContainText('Niet beslist');
    // ADR 0032 amendment of 5 December 2026: ask for the receipt, and the notes once below.
    await expect(roofer).toContainText('Limosa-ontvangstbewijs');
    await expect(section).toContainText('geldt niet voor bouwwerk');
  }
});

test('Dries Aerts reads until when his van’s inspection certificate is valid (BC45)', async ({
  page,
}) => {
  await signInAs(page, 'Dries Aerts');
  const note = page.locator('[data-inspection]').filter({ hasText: 'Bestelwagen 1' });
  await expect(note).toHaveCount(1);
  await expect(note).toContainText('keuringsbewijs');
});

test('Kevin Vermeulen reads which planned workers belong to another company (BC26)', async ({
  page,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/plan');
  // The roofers come from Tuesday to Thursday and the demo plans from today, so from Friday on
  // only next week's plan has them.
  await page.getByRole('button', { name: 'Volgende week' }).click();
  const section = page.getByRole('region', {
    name: 'Werknemers van een andere onderneming in deze planning',
  });
  await expect(section).toContainText('Rijwoning Brugge: Dakwerken Voorbeeld');
  await expect(section).toContainText('zoals veiligheidsinstructies, vallen erbuiten');
  // Mechelen's chain records the clause on the electrician's contract.
  await expect(section).not.toContainText('Elektro Voorbeeld');
});

test('Tom Wouters checks his own sites from the Overview count (BC11, amendment)', async ({
  page,
}) => {
  const day = workday(1) ? 1 : workday(0) ? 0 : null;
  test.skip(day === null, 'Neither today nor tomorrow is a working day.');
  await signInAs(page, 'Tom Wouters');
  const count = page.getByRole('status').filter({ hasText: 'Nog niet klaar om te starten:' });
  await count.getByRole('link', { name: day === 1 ? /^Morgen:/ : /^Vandaag:/ }).click();
  await expect(page).toHaveURL(day === 1 ? /\/obligations#ready$/ : /\/obligations#ready-today$/);
  const section = page.getByRole('region', { name: 'Klaar om te starten' });
  await expect(section.getByRole('status')).toContainText('gepubliceerde planning');
  // Appartementen Mechelen, which he supervises: no declaration of works, and a worker whose
  // work-platform qualification ended last week, which the office fills in.
  // From Sunday, the permit ending on Friday is a gap at the same site too, so pick the line.
  await expect(
    section
      .getByRole('listitem')
      .filter({ hasText: 'Appartementen Mechelen' })
      .filter({ hasText: 'aangifte van werken' }),
  ).toBeVisible();
  await expect(
    section.getByRole('listitem').filter({ hasText: 'Hoogwerker (demo)' }),
  ).toContainText('Hiaat');
  await expect(section).toContainText('Het kantoor legt de tewerkstellingen en het dossier vast');
  // Basisschool Leuven is the other supervisor's site.
  await expect(section).not.toContainText('Basisschool Leuven');
});

test('Kevin Vermeulen finds an agency invoice two hours over the approved week', async ({
  page,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/payroll');
  // Last week the agency paid Arne Verhaegen, so the payroll file leaves him out and lists him.
  await page.getByRole('button', { name: /Vorige week/ }).click();
  const paid = page.getByRole('region', { name: 'Betaald door een uitzendkantoor' });
  // Eight hours a day and six on Friday: 38, or less when a public holiday fell in that week.
  const lastMonday = brusselsDate(-6 - isoWeekday(brusselsDate(0)));
  const hours = [8, 8, 8, 8, 6].reduce(
    (sum, length, index) => sum + (isWorkday(addDays(lastMonday, index)) ? length : 0),
    0,
  );
  await expect(paid.getByRole('row', { name: /Arne Verhaegen/ })).toContainText(
    `${String(hours)}:00`,
  );
  await page.getByRole('link', { name: /^Facturen van uitzendkantoren/ }).click();
  // The page opens on the payroll page's week, last week, where the agency invoiced two hours
  // over the approved ones.
  const agency = page.getByRole('region', {
    name: 'Interim Voorbeeld (demo, uitzendkantoor)',
    exact: true,
  });
  const row = agency.getByRole('row', { name: 'Arne Verhaegen' });
  await expect(row).toContainText('+2:00');
  await expect(row).toContainText('Te beslissen');
  // The week before matched and was accepted.
  await page.getByRole('button', { name: /Vorige week/ }).click();
  await expect(agency.getByRole('row', { name: 'Arne Verhaegen' })).toContainText('Aanvaard');
});

test('Kevin Vermeulen reads the week given to payroll and an agency’s statement (BC53, BC51)', async ({
  page,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  const monday = (weeks: number): string =>
    brusselsDate(1 - isoWeekday(brusselsDate(0)) - 7 * weeks);
  await page.goto(`/payroll?week=${monday(2)}`);
  await expect(page.getByRole('button', { name: 'Markering weghalen' })).toBeVisible();
  await page.goto(`/payroll?week=${monday(1)}`);
  await expect(page.locator('[data-given]')).toContainText(/^\s*0 van de/);

  // The agency worker's two weeks can lie in two months: the statement is in the first of them.
  await page.goto('/payroll/team-work');
  await page.locator('#team-month').fill(monday(2).slice(0, 7));
  const paper = page.locator('flie-team-work-statement .paper-doc');
  await expect(paper).toContainText('Interim Voorbeeld');
  await expect(paper).toContainText('Arne Verhaegen');
});

test('Kevin Vermeulen sees a permit ending before planned work, and Tom Wouters reads it', async ({
  page,
  browser,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  // On a working day, the Overview reminds the office of the container permit ending on Friday.
  const weekday = new Intl.DateTimeFormat('en', {
    weekday: 'short',
    timeZone: 'Europe/Brussels',
  }).format(new Date());
  if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday))
    await expect(page.getByRole('main')).toContainText('Vergunningen die binnen 14 dagen aflopen');
  await page.goto('/plan');
  await page.getByRole('button', { name: 'Volgende week' }).click();
  const gaps = page.getByRole('region', { name: 'Shiften na het einde van een vergunning' });
  await expect(gaps).toContainText(
    'Appartementen Mechelen: de vergunning “Container op de openbare weg”',
  );
  await gaps.getByRole('link', { name: 'Werf openen' }).click();
  const permits = page.getByRole('region', { name: 'Vergunningen' });
  await expect(permits).toContainText('referentie SYNTH-PERMIT-0001');
  await expect(permits.getByRole('button', { name: /verlengen/ })).toBeVisible();

  const tom = await browser.newPage();
  await signInAs(tom, 'Tom Wouters');
  await tom.goto('/sites');
  await tom.getByRole('link', { name: 'Appartementen Mechelen' }).click();
  await expect(tom.getByRole('region', { name: 'Vergunningen' })).toContainText(
    'Container op de openbare weg',
  );
  await expect(tom.getByRole('button', { name: /verlengen/ })).toHaveCount(0);
  // Gent's planning permit, with the office's dates on the site page and the note on Today.
  await tom.goto('/sites');
  await tom.getByRole('link', { name: 'Appartementen Gent' }).click();
  await expect(tom.getByRole('region', { name: 'Vergunningen' })).toContainText('aanplakking op');
  await tom.goto('/');
  const today = tom.getByRole('region', { name: 'Vergunningen voor deze werf' });
  await expect(today).toContainText('Omgevingsvergunning (demo)');
  await expect(today).toContainText('Voor een stedenbouwkundige vergunning');
  await tom.close();
});

test('Kevin Vermeulen sees withholding checks as unknown, stale and checked; Tom Wouters gets none', async ({
  page,
  browser,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/dossier');
  await page.getByRole('link', { name: 'Controles inhoudingsplicht' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Controles inhoudingsplicht' }),
  ).toBeVisible();
  await expect(card(page, 'Elektro Voorbeeld')).toContainText('Onbekend');
  await expect(card(page, 'Gevelwerken Voorbeeld')).toContainText('Verouderd');
  await expect(card(page, 'Gevelwerken Voorbeeld')).toContainText('Gemeld: inhoudingsplicht');
  const roofer = card(page, 'Dakwerken Voorbeeld');
  await expect(roofer).toContainText('Gecontroleerd');
  await expect(roofer).toContainText('Bewijs: SYNTH-WITHHOLDING-0001');
  await roofer.getByRole('button', { name: /^Eerdere controles/ }).click();
  await expect(roofer).toContainText('Dienst niet beschikbaar, geen antwoord');
  // The project each check is for, and which companies a project links (ADR 0041 update).
  await expect(roofer).toContainText(/Project: .*Nieuwbouw appartementen/);
  await expect(roofer).toContainText('voor Nieuwbouw appartementen');
  await expect(card(page, 'Gevelwerken Voorbeeld')).toContainText(
    'Geen project verbindt dit bedrijf',
  );
  await card(page, 'Dakwerken Voorbeeld')
    .getByRole('button', { name: /^Controle vastleggen/ })
    .click();
  // Two projects link the roofer, so the office chooses; one project would be filled in.
  const forProject = page.getByLabel('Project (optioneel)');
  await expect(forProject.locator('option:checked')).toContainText('Geen project');
  await expect(forProject.locator('option', { hasText: 'Nieuwbouw appartementen' })).toHaveCount(1);
  // The company asks for evidence on every check (ADR 0045): a reminder, never a block.
  await expect(
    page.getByText('Uw bedrijf vraagt bij elke controle het bewijs van de dienst.'),
  ).toBeVisible();
  await expect(page.getByText('Uw bedrijf bewaart controles 10 jaar')).toBeVisible();

  // Before a payment (ADR 0053): advice from the recorded checks, worked out in the browser.
  await page.getByRole('link', { name: /^Vóór een betaling: / }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Vóór een betaling' })).toBeVisible();
  const payment = page.getByRole('form', { name: 'De betaling' });
  await payment.getByLabel('Bedrijf dat je betaalt').selectOption('0203040596');
  await expect(page.locator('[data-advice]')).toHaveText([
    /ouder dan de periode van 1 dagen/,
    /De laatste controle meldde een inhoudingsplicht\. Na een recente controle/,
  ]);

  // Payments recorded by hand (ADR 0053 amendment), each with the check behind it.
  await page.getByRole('link', { name: /^Betalingen aan Gevelwerken Voorbeeld/ }).click();
  const facades = page.getByRole('region', { name: /^Betalingen aan Gevelwerken Voorbeeld/ });
  await expect(facades.locator('[data-finding="obligation"]')).toContainText('Kijk dit na');
  await page.getByLabel('Bedrijf dat je betaalde').selectOption('0876543270');
  const roof = page.getByRole('region', { name: /^Betalingen aan Dakwerken Voorbeeld/ });
  await expect(roof.locator('[data-payment]')).toHaveCount(2);
  await expect(roof.locator('[data-earlier]')).toHaveCount(1);

  const tom = await browser.newPage();
  await signInAs(tom, 'Tom Wouters');
  await tom.goto('/withholding-checks/payments');
  await expect(tom.getByRole('heading', { name: 'Betalingen aan bedrijven' })).toHaveCount(0);
  await tom.goto('/withholding-checks/before-payment');
  await expect(tom.getByRole('heading', { name: 'Vóór een betaling' })).toHaveCount(0);
  await tom.goto('/withholding-checks');
  await expect(tom.getByRole('heading', { name: 'Controles inhoudingsplicht' })).toHaveCount(0);
  await tom.close();
});

test('Kevin Vermeulen finds the company choices under Settings, one changed from its default', async ({
  page,
}) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Keuzes van het bedrijf' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Keuzes van het bedrijf' }),
  ).toBeVisible();
  const withholding = page.getByRole('region', { name: /Controles inhoudingsplicht/ });
  await expect(withholding.getByRole('radio', { name: /Bij elke controle vragen/ })).toBeChecked();
  await expect(withholding.getByLabel('Elke controle bewaren (jaar)')).toHaveValue('10');
  await expect(withholding).toContainText(/Laatst gewijzigd .* door Kevin Vermeulen/);
  // What the next nightly cleanup would delete, worked out as the years are typed (ADR 0045).
  await expect(withholding).toContainText(
    'Met 10 jaar verwijdert de volgende nachtelijke opruiming geen controles.',
  );
  await withholding.getByLabel('Elke controle bewaren (jaar)').fill('8');
  await expect(withholding).toContainText(
    'Met 8 jaar verwijdert de volgende nachtelijke opruiming 1 controle',
  );
  const counting = page.getByRole('region', { name: /één enkel onderaannemer/ });
  await expect(counting.getByRole('radio', { name: /op elk niveau/ })).toBeChecked();
  await expect(counting).toContainText('Nog niet gewijzigd');
});

test('Kevin Vermeulen reads which gas papers the flats’ region asks', async ({ page }) => {
  await signInAs(page, 'Kevin Vermeulen');
  await page.goto('/sites');
  const flats = page
    .locator('section[aria-labelledby="projects-heading"]')
    .getByRole('listitem')
    .filter({ hasText: 'Nieuwbouw appartementen' })
    .first();
  await flats.getByText('Attesten en waarborgen').click();
  await expect(flats.locator('[data-electrical]')).toContainText('erkend organisme');
  await expect(flats.locator('[data-energy]')).toContainText('startverklaring');
  const gas = flats.locator('[data-gas]');
  await expect(gas).toContainText('Vlaanderen');
  await expect(gas).toContainText('art. 72');
  await expect(gas).not.toContainText('Wallonië');
});
