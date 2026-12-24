import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { ADMIN_ROUTES } from './admin.routes';
import { ObligationInventoryPage } from './obligation-inventory';
import { INVENTORY } from './obligation-inventory-data';
import { coverageCounts, filterInventory } from './obligation-inventory-rules';

const NO_FILTER = { search: '', coverage: '', region: '' } as const;

describe('filterInventory (BC32, ADR 0072)', () => {
  it('keeps every row without a filter', () => {
    expect(filterInventory(INVENTORY, NO_FILTER, 'en')).toEqual([...INVENTORY]);
  });

  it('finds every word in the language shown, without accents, or in the law', () => {
    const titles = (search: string, language: 'en' | 'nl' | 'fr'): string[] =>
      filterInventory(INVENTORY, { ...NO_FILTER, search }, language).map((row) => row.title.en);
    expect(titles('declaration travaux onss', 'fr')).toContain(
      'Declare the works to RSZ (declaration of works)',
    );
    expect(titles('30BIS § 7', 'nl')).toContain(
      'Tell your contractor in writing before you engage a subcontractor',
    );
    expect(titles('no such obligation', 'en')).toEqual([]);
  });

  it('combines coverage and region', () => {
    const rows = filterInventory(
      INVENTORY,
      { search: '', coverage: 'advice', region: 'flanders' },
      'en',
    );
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((row) => row.coverage === 'advice' && row.region === 'flanders')).toBe(true);
  });

  it('counts every row once', () => {
    const counts = [...coverageCounts(INVENTORY).values()];
    expect(counts.reduce((sum, count) => sum + count, 0)).toBe(INVENTORY.length);
  });
});

describe('ObligationInventoryPage (BC32, ADR 0072)', () => {
  let fixture: ComponentFixture<ObligationInventoryPage>;
  let root: HTMLElement;

  async function render(language: 'en' | 'nl' | 'fr' = 'en'): Promise<void> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    if (language !== 'en') TestBed.inject(I18n).choose(language);
    fixture = TestBed.createComponent(ObligationInventoryPage);
    fixture.detectChanges();
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const item = (title: string): Element | undefined =>
    [...root.querySelectorAll('[data-obligation]')].find((row) =>
      row.querySelector('summary')?.textContent.includes(title),
    );
  const fact = (title: string, name: string): string | undefined =>
    item(title)?.querySelector(`[data-fact="${name}"]`)?.textContent.trim();

  it('lists every obligation, says it is no statement of compliance and names its version', async () => {
    await render();
    expect(root.querySelectorAll('[data-obligation]').length).toBe(INVENTORY.length);
    expect(root.querySelector('[role="note"]')?.textContent).toContain(
      'not a statement of compliance',
    );
    expect(root.textContent).toContain('Version 15, 24 December 2026');
  });

  it('shows a rule’s facts, its end and its ticket', async () => {
    await render();
    const title = 'Register daily presence on construction sites';
    expect(fact(title, 'instrument')).toContain('Welfare Act of 4 August 1996');
    expect(fact(title, 'until')).toBe('31 December 2026');
    expect(fact(title, 'owner')).toBe('BC1, BE2, ADR 0017, ADR 0025');
    expect(item(title)?.querySelector('.badge')?.textContent.trim()).toBe('Advice');
  });

  it('shows unknown where nothing is recorded, and not covered without a ticket', async () => {
    await render();
    const title = 'Use machinery with a declaration of conf';
    for (const name of [
      'instrument',
      'from',
      'actors',
      'trigger',
      'deadline',
      'evidence',
      'service',
    ])
      expect(fact(title, name)).toBe('Unknown');
    expect(fact(title, 'owner')).toBeUndefined();
    expect(item(title)?.querySelector('.badge')?.textContent.trim()).toBe('Not covered');
  });

  it('offers only coverages the list uses, and says how many rows match', async () => {
    await render();
    const select = root.querySelector<HTMLSelectElement>('#inventory-coverage');
    if (select === null) throw new Error('no coverage filter');
    expect([...select.options].map((option) => option.value)).toEqual([
      '',
      'not-covered',
      'by-hand',
      'advice',
    ]);
    select.value = 'by-hand';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    const shown = root.querySelectorAll('[data-obligation]').length;
    expect(shown).toBe(coverageCounts(INVENTORY).get('by-hand'));
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      `${shown} of ${INVENTORY.length} obligations`,
    );
  });

  it('is read in the reader’s language', async () => {
    await render('nl');
    expect(item('De werken aangeven bij de RSZ')).toBeDefined();
    expect(fact('De werken aangeven bij de RSZ', 'deadline')).toBe('Vóór de start van de werken.');
  });

  it('is one of the administrators’ routes, whose parent checks the role', () => {
    expect(ADMIN_ROUTES.map((route) => route.path)).toContain('obligations/inventory');
  });
});
