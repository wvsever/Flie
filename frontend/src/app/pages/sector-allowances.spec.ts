import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { ADMIN_ROUTES } from './admin.routes';
import { SectorAllowances } from './sector-allowances';
import { SUPPLEMENTS } from './sector-allowances-data';

describe('SectorAllowances (BC35, ADR 0074)', () => {
  let fixture: ComponentFixture<SectorAllowances>;
  let root: HTMLElement;

  async function render(language: 'en' | 'nl' | 'fr' = 'en'): Promise<void> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    if (language !== 'en') TestBed.inject(I18n).choose(language);
    fixture = TestBed.createComponent(SectorAllowances);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const ids = (): (string | null)[] =>
    [...root.querySelectorAll('[data-supplement]')].map((one) =>
      one.getAttribute('data-supplement'),
    );
  const percent = (id: string): string =>
    root.querySelector(`[data-supplement="${id}"]`)?.textContent.trim() ?? '';

  async function search(text: string): Promise<void> {
    const input = root.querySelector<HTMLInputElement>('input[type="search"]');
    if (input === null) throw new Error('No search field');
    input.value = text;
    input.dispatchEvent(new Event('input'));
    await settle(fixture);
  }

  it('lists every supplement once, with its percentage and agreement', async () => {
    await render();
    expect([...ids()].sort()).toEqual(SUPPLEMENTS.map((one) => one.id).sort());
    expect(percent('trenches')).toBe('+10%');
    expect(percent('cement')).toBe('+12.5%');
    expect(percent('high-rise')).toBe('+10 / 20 / 30 / 40%');
    expect(root.textContent).toContain('no. 123049/CO/124, art. 3, B');
    expect(root.textContent).toContain('never exceed 50% of the normal wage');
    expect(root.textContent).toContain('Flie calculates no pay');
  });

  it('finds a kind of work without accents or word order', async () => {
    await render('fr');
    await search('metres echafaudages');
    expect(ids()).toEqual([]);
    await search('vide echafaudages');
    expect(ids()).toEqual(['scaffold-10', 'scaffold-15']);
    expect(percent('scaffold-15')).toBe('+25%');
  });

  it('does not read an empty search as nothing due', async () => {
    await render();
    await search('swimming');
    expect(ids()).toEqual([]);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'That does not mean none is due',
    );
  });

  it('writes decimals the way the language does', async () => {
    await render('nl');
    expect(percent('cement')).toBe('+12,5%');
  });

  it('shows the board and lodging amounts of 2027 and where they come from', async () => {
    await render();
    expect(root.textContent).toContain('€17.140 for lodging and €35.880 for meals');
    expect(root.textContent).toContain('cp124.be');
  });

  it('is an administrator page', () => {
    expect(ADMIN_ROUTES.some((route) => route.path === 'settings/agreements/allowances')).toBe(
      true,
    );
  });
});
