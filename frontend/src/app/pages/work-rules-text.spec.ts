import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { localToday, shiftDays } from '../shared/today';
import WorkRulesText from './work-rules-text';
import {
  copyBy,
  effectiveOn,
  latestInForce,
  remarksUntil,
  reviewDue,
  siteStates,
  type RulesChange,
} from './work-rules-text-rules';

const CHANGE: RulesChange = {
  id: 'c1',
  version: 1,
  name: 'Hours',
  procedure: 'posting',
  postedOn: '2027-03-01',
  remarks: null,
  startsOn: null,
  sentOn: null,
  handedOn: null,
};

describe('work rules steps', () => {
  it('counts the days of a change posted on 1 March 2027', () => {
    expect(remarksUntil('2027-03-01')).toBe('2027-03-15');
    expect(effectiveOn(CHANGE)).toBe('2027-03-16');
    expect(copyBy('2027-03-16')).toBe('2027-03-24');
    expect(effectiveOn({ ...CHANGE, remarks: 'yes' })).toBeNull();
    expect(effectiveOn({ ...CHANGE, remarks: 'yes', startsOn: '2027-05-03' })).toBe('2027-05-03');
  });

  it('names a site without a copy, and one with an older text', () => {
    const inForce = latestInForce([CHANGE], '2027-03-20');
    expect(latestInForce([CHANGE], '2027-03-15')).toBeNull();
    const copy = (id: string, placedOn: string) => ({ id, version: 1, worksiteId: id, placedOn });
    expect(
      siteStates(
        [{ id: 'a' }, { id: 'b' }, { id: 'c' }],
        [copy('a', '2027-03-16'), copy('b', '2027-03-15')],
        inForce,
      ).map(({ state }) => state),
    ).toEqual(['there', 'old', 'missing']);
  });

  it('asks for a new look after a year', () => {
    expect(reviewDue('2026-03-02', '2027-03-01')).toBe(false);
    expect(reviewDue('2026-03-01', '2027-03-01')).toBe(true);
  });
});

describe('WorkRulesText', () => {
  const today = localToday('Europe/Brussels');
  const list = (records: readonly unknown[]) => ({ enabled: true, records });
  async function show(answers: Record<string, unknown>) {
    const sent: unknown[][] = [];
    const all: Record<string, unknown> = {
      '/work-rules-changes': list([]),
      '/work-rules-items': list([]),
      '/work-rules-copies': list([]),
      '/worksites': { worksites: [] },
      '/workers': { workers: [] },
      '/employers': { employers: [] },
      '/working-time/work-rules': { workRules: [] },
      [`/calendar?from=${today}&to=${shiftDays(today, 365)}`]: { entries: [] },
      '/first-aid-card': {
        reach: 'Phone in the yard hut',
        boxPlace: '',
        prevention: '',
        workRulesPlace: 'Canteen',
        people: [],
        version: 1,
      },
      ...answers,
    };
    TestBed.configureTestingModule({
      imports: [WorkRulesText],
      providers: [
        provideRouter([]),
        {
          provide: Api,
          useValue: {
            get: (path: string) => Promise.resolve(all[path]),
            send: (...args: unknown[]) => {
              sent.push(args);
              return Promise.resolve({});
            },
          },
        },
        { provide: CompanyProfile, useValue: { timeZone: () => 'Europe/Brussels' } },
      ],
    });
    const fixture = TestBed.createComponent(WorkRulesText);
    const settle = async () => {
      await fixture.whenStable();
      fixture.detectChanges();
    };
    await settle();
    await settle();
    return { page: fixture.nativeElement as HTMLElement, sent, settle };
  }

  it('shows since when a content is asked, and what Flie holds', async () => {
    const { page, sent, settle } = await show({});
    const row = page.querySelector('[data-item="sick-contact"]');
    expect(row?.textContent).toContain('asked since');
    expect(row?.textContent).toContain('2026');
    expect(page.querySelector('[data-item="first-aider"] [data-fact]')?.textContent).toContain(
      'Phone in the yard hut',
    );
    expect(page.textContent).toContain('Canteen');
    row?.querySelector<HTMLInputElement>('input[value="yes"]')?.click();
    await settle();
    expect(sent[0]).toEqual([
      'POST',
      '/work-rules-items',
      { id: expect.any(String) as string, item: 'sick-contact', answer: 'yes', checkedOn: today },
    ]);
  });

  it('shows the steps of a change, and names the site without a copy', async () => {
    const site = (id: string, label: string) => ({ id, label, state: 'active' });
    const { page } = await show({
      '/work-rules-changes': list([{ ...CHANGE, postedOn: shiftDays(today, -1) }]),
      '/worksites': { worksites: [site('a', 'Alpha'), site('b', 'Beta')] },
      '/work-rules-copies': list([{ id: 'x', version: 1, worksiteId: 'a', placedOn: today }]),
    });
    expect(page.querySelectorAll('[data-change] ol li')).toHaveLength(6);
    expect(page.querySelector('[data-sites]')?.textContent).toMatch(/: Beta\s*$/);
    expect(page.querySelector('[data-remarks-days]')?.textContent).toContain('Hours');
  });

  it('shows only a line about another procedure with a works council', async () => {
    const { page } = await show({
      '/work-rules-items': list([
        { id: 'i', version: 1, item: 'works-council', answer: 'yes', checkedOn: today },
      ]),
      '/work-rules-changes': list([CHANGE]),
    });
    expect(page.querySelector('[data-council]')).not.toBeNull();
    expect(page.querySelector('[data-change]')).toBeNull();
    expect(page.querySelector('#rules-remarks')).toBeNull();
  });
});
