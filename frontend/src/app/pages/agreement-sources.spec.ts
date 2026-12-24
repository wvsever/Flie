import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { ADMIN_ROUTES } from './admin.routes';
import { AgreementSources } from './agreement-sources';
import { AGREEMENTS } from './agreement-sources-data';
import {
  agreementState,
  bindsByNoticeFrom,
  bindsGenerallyFrom,
  monthsToCheck,
} from './agreement-sources-rules';

/** The synthetic agreement of BC30's acceptance scenario. */
const SYNTHETIC = { start: '2026-07-02', end: null, notice: null, decree: null };
const published = (day: string): { published: string; source: string } => ({
  published: day,
  source: 'synthetic',
});

describe('from when an agreement binds (BC30, ADR 0074)', () => {
  it('counts fifteen days from the Gazette notice', () => {
    const agreement = { ...SYNTHETIC, notice: published('2026-09-01') };
    expect(bindsByNoticeFrom(agreement)).toBe('2026-09-16');
  });

  it('never binds before the agreement starts', () => {
    const agreement = {
      ...SYNTHETIC,
      start: '2026-11-01',
      notice: published('2026-08-17'),
      decree: { signed: '2026-08-20', ...published('2026-09-01') },
    };
    expect(bindsByNoticeFrom(agreement)).toBe('2026-11-01');
    expect(bindsGenerallyFrom(agreement)).toBe('2026-11-01');
  });

  it('works a royal decree back to the start, at most one year before its publication', () => {
    const decree = (day: string) => ({ ...SYNTHETIC, decree: { signed: day, ...published(day) } });
    expect(bindsGenerallyFrom(decree('2027-03-01'))).toBe('2026-07-02');
    expect(bindsGenerallyFrom(decree('2027-07-02'))).toBe('2026-07-02');
    expect(bindsGenerallyFrom(decree('2027-07-03'))).toBe('2026-07-03');
    expect(bindsGenerallyFrom(decree('2028-02-29'))).toBe('2027-02-28');
  });

  it('names the months a later decree reaches back over, for a year after it (BC30)', () => {
    const agreement = {
      ...SYNTHETIC,
      decree: { signed: '2027-02-10', ...published('2027-03-01') },
    };
    const months = { from: '2026-07', to: '2027-02' };
    expect(monthsToCheck(agreement, '2027-02-28')).toBeNull();
    expect(monthsToCheck(agreement, '2027-03-01')).toEqual(months);
    expect(monthsToCheck(agreement, '2028-03-01')).toEqual(months);
    expect(monthsToCheck(agreement, '2028-03-02')).toBeNull();
    // Ended before the decree; and a start on the day it was published binds nothing backwards.
    expect(monthsToCheck({ ...agreement, end: '2026-09-30' }, '2027-03-01')).toEqual({
      from: '2026-07',
      to: '2026-09',
    });
    expect(monthsToCheck({ ...agreement, start: '2027-03-01' }, '2027-03-01')).toBeNull();
    expect(monthsToCheck(SYNTHETIC, '2027-03-01')).toBeNull();
  });

  it('says nothing without a notice or a decree', () => {
    expect(bindsByNoticeFrom(SYNTHETIC)).toBeNull();
    expect(bindsGenerallyFrom(SYNTHETIC)).toBeNull();
  });

  it('shows an agreement as ending from 90 days before its last day', () => {
    const agreement = { ...SYNTHETIC, end: '2026-12-31' };
    expect(agreementState(agreement, '2026-07-01')).toBe('not-yet');
    expect(agreementState(agreement, '2026-07-02')).toBe('in-force');
    expect(agreementState(agreement, '2026-10-01')).toBe('in-force');
    expect(agreementState(agreement, '2026-10-02')).toBe('ending');
    expect(agreementState(agreement, '2026-12-31')).toBe('ending');
    expect(agreementState(agreement, '2027-01-01')).toBe('ended');
    expect(agreementState(SYNTHETIC, '2099-01-01')).toBe('in-force');
  });
});

describe('AgreementSources (BC30, ADR 0074)', () => {
  let fixture: ComponentFixture<AgreementSources>;
  let root: HTMLElement;

  async function render(language: 'en' | 'nl' | 'fr' = 'en'): Promise<void> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    if (language !== 'en') TestBed.inject(I18n).choose(language);
    fixture = TestBed.createComponent(AgreementSources);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const row = (number: string): HTMLElement => {
    const found = root.querySelector<HTMLElement>(`[data-agreement="${number}"]`);
    if (found === null) throw new Error(`No agreement ${number}`);
    return found;
  };

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-23T09:00:00Z') });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('lists every agreement once, those Flie uses first', async () => {
    await render();
    const numbers = [...root.querySelectorAll('[data-agreement]')].map((one) =>
      one.getAttribute('data-agreement'),
    );
    expect([...numbers].sort()).toEqual(AGREEMENTS.map((one) => one.number).sort());
    expect(numbers.slice(0, 3)).toEqual(['125614', '174204', '183496']);
  });

  it('names the royal decree and the day it binds everyone', async () => {
    await render();
    expect(row('181686').textContent).toContain(
      'Binds every PC 124 employer from 7 January 2024: royal decree of 1 September 2024, Belgian Gazette of 7 January 2025.',
    );
  });

  it('says that no decree is known and what the notice does meanwhile', async () => {
    await render();
    const text = row('200903').textContent;
    expect(text).toContain('Royal decree making it binding on everyone: not known.');
    expect(text).toContain('outside the signing organisations from 1 November 2026');
    expect(row('200903').querySelector('a')?.getAttribute('href')).toBe('/plan/calendar');
  });

  it('warns before an agreement ends, with its successor or that none is known', async () => {
    await render();
    expect(row('196413').textContent).toContain('Ends soon');
    expect(row('196413').textContent).toContain('Followed by no. 200903/CO/124.');
    expect(row('198497').textContent).toContain('Ends soon');
    expect(row('198497').textContent).toContain('Successor not known');
    expect(row('199120').textContent).not.toContain('Successor not known');
  });

  it('shows a title in the language chosen', async () => {
    await render('fr');
    expect(row('199118').textContent).toContain('Allocation complémentaire spéciale de gel');
  });

  it('is an administrator page', () => {
    expect(ADMIN_ROUTES.some((route) => route.path === 'settings/agreements')).toBe(true);
  });
});
