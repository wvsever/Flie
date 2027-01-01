import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { localToday, shiftDays } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { ProjectTermPage } from './project-term';
import type { TermRequest } from './project-term-requests';
import {
  delayCost,
  extraTimeText,
  privateTermLines,
  termLetterText,
  type ProjectTerm,
  type ProjectTermFacts,
} from './project-term-rules';
import { PublicTermReminder } from './public-term-reminder';
import type { TermWeather } from './public-term-rules';

const PATH = '/api/v1/projects/p1/term';
const REQUESTS = '/api/v1/term-requests';
const ASKED: TermRequest = {
  id: 'r1',
  version: 1,
  projectId: 'p1',
  askedOn: '2027-03-05',
  days: 4,
  reason: 'Late choice of tiles',
  agreedDays: null,
  answeredOn: null,
  extraId: null,
};
// Monday 1 March 2027, 40 working days: the example of BC97, without its decree.
const TERM: ProjectTerm = {
  projectId: 'p1',
  version: 2,
  termCount: 40,
  termUnit: 'working',
  saturdays: false,
  startOn: '2027-03-01',
  extraDays: 0,
  completedOn: null,
  acceptedDays: [],
  delayCents: null,
  delayUnit: null,
  delayMaxCents: null,
};
const stop = (day: string, resumedAt: string | null): TermWeather => ({
  day,
  siteLabel: 'Quay',
  kind: 'stopped',
  stoppedAt: '08:00',
  resumedAt,
  planned: [{ startsAt: '08:00', endsAt: '16:00' }],
});
const facts = (over: Partial<ProjectTerm> = {}, more: Partial<ProjectTermFacts> = {}) => ({
  projectLabel: 'House (demo)',
  publicContract: false,
  term: { ...TERM, ...over },
  weather: [],
  daysOff: [],
  extras: [],
  ...more,
});

describe('the days of a private contract’s term', () => {
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => {
    http.verify();
  });
  const lines = (given: ProjectTermFacts, today: string): string[] =>
    privateTermLines(given, today, TestBed.inject(I18n));

  it('counts, names the end, and says what the bad weather would change', () => {
    expect(lines({ ...facts(), term: null }, '2027-03-09')).toEqual([]);
    expect(lines(facts(), '2027-02-20')[0]).toContain('The term starts on');
    const weather = [stop('2027-03-09', '13:00'), stop('2027-03-11', '11:00')];
    const found = lines(facts({}, { weather }), '2027-03-12');
    expect(found).toHaveLength(3);
    expect(found[0]).toBe('Day 10 of 40 working days.');
    expect(found[1]).toContain('26 Apr 2027');
    // Five hours count as a proposal, three hours do not.
    expect(found[2]).toContain('27 Apr 2027');
    expect(found[2]).toContain('if the customer also accepts the bad weather of 9 Mar 2027.');
    const accepted = lines(facts({ acceptedDays: ['2027-03-09'] }, { weather }), '2027-03-12');
    expect(accepted).toHaveLength(2);
    expect(accepted[1]).toContain('27 Apr 2027');
  });

  it('counts the delay up to today, or to the day the works were completed', () => {
    expect(lines(facts(), '2027-04-26')).toHaveLength(2);
    // Saturday 1 May is a holiday and no working day.
    expect(lines(facts(), '2027-05-03')[2]).toBe(
      'Late so far: 5 working days, or 7 calendar days.',
    );
    const done = lines(facts({ completedOn: '2027-04-28' }), '2027-06-01');
    expect(done[0]).toContain('The works were completed on 28 Apr 2027');
    expect(done[2]).toBe('Completed late: 2 working days, or 2 calendar days.');
    expect(lines(facts({ completedOn: '2027-04-20' }), '2027-06-01')).toHaveLength(2);
  });

  it('works out what the delay costs, up to the maximum in the contract', () => {
    const cost = (over: Partial<ProjectTerm>, today = '2027-05-03') =>
      delayCost(facts({ delayCents: 5000, delayUnit: 'working', ...over }), today);
    // Five working days or seven calendar days late.
    expect(cost({})).toEqual({ days: 5, cents: 25_000, capped: false });
    expect(cost({ delayUnit: 'calendar' })).toEqual({ days: 7, cents: 35_000, capped: false });
    expect(cost({ delayMaxCents: 20_000 })).toEqual({ days: 5, cents: 20_000, capped: true });
    expect(cost({ delayMaxCents: 25_000 })?.capped).toBe(false);
    expect(cost({ completedOn: '2027-04-28' })?.cents).toBe(10_000);
    expect(cost({}, '2027-04-26')).toBeNull();
    expect(cost({ delayCents: null, delayUnit: null })).toBeNull();
  });

  it('writes a letter that asks for the open days, or confirms the accepted ones', () => {
    const write = (given: ProjectTermFacts) =>
      termLetterText(given, '2027-03-12', 'Example Build', TestBed.inject(I18n));
    const weather = [stop('2027-03-09', '13:00'), stop('2027-03-10', null)];
    const asks = must(write(facts({ acceptedDays: ['2027-03-10'] }, { weather })));
    expect(asks.asks).toBe(true);
    expect(asks.subject).toBe('Contract term of House (demo): bad-weather days');
    expect(asks.text[2]).toBe('- 9 Mar 2027');
    expect(asks.text[3]).toContain('ends on 28 Apr 2027 instead of 27 Apr 2027');
    expect(asks.text.at(-1)).toBe('Example Build');
    const done = must(write(facts({ acceptedDays: ['2027-03-09', '2027-03-10'] }, { weather })));
    expect(done.asks).toBe(false);
    expect(done.text[2]).toBe('- 9 Mar 2027\n- 10 Mar 2027');
    expect(done.text[3]).toContain('28 Apr 2027');
    expect(write(facts())).toBeNull();
    expect(write(facts({ termUnit: 'calendar' }, { weather }))).toBeNull();
    expect(write({ ...facts(), term: null })).toBeNull();
  });

  it('asks for extra days for another reason, in the days of the term', () => {
    const write = (given: ProjectTermFacts, reason: string, days: string) =>
      extraTimeText(given, '2027-03-12', { reason, days }, 'Example Build', TestBed.inject(I18n));
    const asks = must(write(facts(), ' An extra dormer ', '2'));
    expect(asks.subject).toBe('Contract term of House (demo): request for extra days');
    expect(asks.text[2]).toBe('An extra dormer');
    expect(asks.text[3]).toBe('Extra working days we ask for: 2.');
    expect(asks.text[4]).toContain('ends on 28 Apr 2027 instead of 26 Apr 2027');
    // Forty calendar days from 1 March end on 9 April; five were agreed earlier.
    const calendar = facts({ termUnit: 'calendar', extraDays: 5 });
    const later = must(write(calendar, 'Late choice of tiles', '3'));
    expect(later.text[3]).toBe('Extra calendar days we ask for: 3.');
    expect(later.text[4]).toContain('ends on 17 Apr 2027 instead of 14 Apr 2027');
    for (const days of ['', '0', '-1', '1.5', '3646']) {
      expect(write(calendar, 'Late choice', days)).toBeNull();
    }
    expect(write(facts(), ' ', '2')).toBeNull();
    expect(write({ ...facts(), term: null }, 'Late choice', '2')).toBeNull();
  });

  const open = async (
    given: ProjectTermFacts,
    asked: readonly TermRequest[] = [],
  ): Promise<ComponentFixture<ProjectTermPage>> => {
    const fixture = TestBed.createComponent(ProjectTermPage);
    fixture.componentRef.setInput('id', 'p1');
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(PATH).flush(given);
    await settle(fixture);
    // The list of requests stands only on the page of a private term that is filled in.
    for (const list of http.match(REQUESTS)) list.flush({ enabled: true, records: asked });
    await settle(fixture);
    return fixture;
  };
  const root = (fixture: ComponentFixture<unknown>): HTMLElement =>
    fixture.nativeElement as HTMLElement;
  const type = (page: HTMLElement, field: string, value: string): void => {
    const input = must(page.querySelector<HTMLInputElement>(`#field-${field}`));
    input.value = value;
    input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
  };
  const submit = (page: HTMLElement, section: string): void => {
    must(page.querySelector(`[aria-labelledby="${section}"] form`)).dispatchEvent(
      new Event('submit'),
    );
  };

  it('records the term, and refuses a length that is no number', async () => {
    const fixture = await open({ ...facts(), term: null });
    const page = root(fixture);
    expect(page.textContent).toContain('Fill in the start day and the length of the term.');
    expect(page.querySelector('#term-weather')).toBeNull();
    type(page, 'count', 'forty');
    submit(page, 'term-facts');
    await settle(fixture);
    expect(page.querySelector('[role=alert]')?.textContent).toContain('whole days');
    type(page, 'count', '40');
    submit(page, 'term-facts');
    await settle(fixture);
    expect(page.querySelector('[role=alert]')?.textContent).toContain('kind of days');
    type(page, 'unit', 'working');
    type(page, 'start-on', '2027-03-01');
    submit(page, 'term-facts');
    await settle(fixture);
    const sent = http.expectOne({ method: 'PUT', url: PATH });
    const { projectId, ...stored } = TERM;
    expect(projectId).toBe('p1');
    expect(sent.request.body).toEqual({ ...stored, version: 0 });
    sent.flush({ term: TERM });
    await settle(fixture);
    http.expectOne(PATH).flush(facts());
    await settle(fixture);
    http.expectOne(REQUESTS).flush({ enabled: true, records: [] });
    expect(page.querySelector('[data-term]')).not.toBeNull();
    expect(page.querySelector('#term-weather')).not.toBeNull();
  });

  it('accepts a weather day without losing what is typed', async () => {
    const today = localToday('Europe/Brussels');
    // The latest weekday at least a week ago that is no holiday: one of three days always is.
    const stops = [-7, -8, -9, -10].map((days) => stop(shiftDays(today, days), null));
    const given = facts({ startOn: shiftDays(today, -20) }, { weather: stops });
    const fixture = await open(given);
    const page = root(fixture);
    type(page, 'extra-days', '3');
    const box = must(page.querySelector<HTMLInputElement>('[data-weather] input'));
    expect(page.querySelector('[data-weather]')?.textContent).toContain('Quay');
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    await settle(fixture);
    const sent = http.expectOne({ method: 'PUT', url: PATH });
    const body = sent.request.body as ProjectTerm;
    expect(body).toMatchObject({ version: 2, extraDays: 0, termCount: 40 });
    expect(body.acceptedDays).toHaveLength(1);
    sent.flush({ term: TERM });
    await settle(fixture);
    http.expectOne(PATH).flush(given);
    await settle(fixture);
    expect(page.querySelector<HTMLInputElement>('#field-extra-days')?.value).toBe('3');
  });

  it('shows and stores the cost of a delay, and refuses what is no amount', async () => {
    const late = { completedOn: '2027-04-28', delayCents: 6250, delayUnit: 'calendar' } as const;
    const fixture = await open(facts(late));
    const page = root(fixture);
    expect(page.querySelector('[data-delay-cost]')?.textContent).toBe(
      'At €62.50 per calendar day, this delay comes to €125.00.',
    );
    for (const [euro, max] of [
      ['fifty', ''],
      ['0', ''],
      ['', '900'],
      ['50', 'much'],
    ] as const) {
      type(page, 'delay-euro', euro);
      type(page, 'delay-max', max);
      submit(page, 'term-facts');
      await settle(fixture);
      expect(page.querySelector('[role=alert]')?.textContent).toContain('amounts in euros');
    }
    type(page, 'delay-euro', '50');
    type(page, 'delay-max', '75');
    submit(page, 'term-facts');
    await settle(fixture);
    const sent = http.expectOne({ method: 'PUT', url: PATH });
    const stored = { delayCents: 5000, delayUnit: 'calendar', delayMaxCents: 7500 } as const;
    expect(sent.request.body).toMatchObject(stored);
    sent.flush({ term: TERM });
    await settle(fixture);
    http.expectOne(PATH).flush(facts({ ...late, ...stored }));
    await settle(fixture);
    expect(page.querySelector('[data-delay-cost]')?.textContent).toBe(
      'At €50.00 per day, this delay reaches the maximum in your contract: €75.00.',
    );
  });

  it('shows one letter at a time, and the typed reason only in the letter', async () => {
    const weather = [stop('2027-03-09', null)];
    const fixture = await open(facts({ acceptedDays: ['2027-03-09'] }, { weather }));
    const page = root(fixture);
    const parts = [...page.querySelectorAll<HTMLDetailsElement>('section details')];
    expect(parts).toHaveLength(2);
    const show = async (part: HTMLDetailsElement): Promise<void> => {
      part.open = true;
      part.dispatchEvent(new Event('toggle'));
      await settle(fixture);
    };
    const mails = '/api/v1/letter-mails?kind=contract-term&subjectId=p1';
    await show(must(parts[0]));
    http.expectOne(mails).flush({ enabled: false, suggested: null, mails: [] });
    expect(page.querySelectorAll('flie-office-paper')).toHaveLength(1);
    await show(must(parts[1]));
    expect(parts.map((part) => part.open)).toEqual([false, true]);
    expect(page.querySelector('flie-office-paper')).toBeNull();
    type(page, 'extra-reason', 'An extra dormer');
    type(page, 'extra-asked', '4');
    await settle(fixture);
    http.expectOne(mails).flush({ enabled: false, suggested: null, mails: [] });
    expect(page.querySelector('flie-office-paper')?.textContent).toContain('An extra dormer');
  });

  it('puts approved extra work in the reason, once and under what was typed', async () => {
    const extras = [{ id: 'q1', title: 'Dormer', approvedOn: '2027-03-08' }];
    const fixture = await open(facts({}, { extras }));
    const page = root(fixture);
    const part = must(page.querySelector<HTMLDetailsElement>('section details'));
    part.open = true;
    part.dispatchEvent(new Event('toggle'));
    await settle(fixture);
    type(page, 'extra-reason', 'A late choice of tiles.');
    const take = must(part.querySelector('button'));
    take.click();
    take.click();
    type(page, 'extra-asked', '4');
    await settle(fixture);
    http
      .expectOne('/api/v1/letter-mails?kind=contract-term&subjectId=p1')
      .flush({ enabled: false, suggested: null, mails: [] });
    const typed = must(page.querySelector<HTMLTextAreaElement>('#field-extra-reason')).value;
    expect(typed).toBe(
      'A late choice of tiles.\nYou approved the extra work “Dormer” on 8 Mar 2027.',
    );
    expect(page.querySelector('flie-office-paper')?.textContent).toContain('“Dormer”');
  });

  it('links a request to the extra work in its reason, and says what was asked before', async () => {
    const extras = [
      { id: 'q1', title: 'Dormer', approvedOn: '2027-03-08' },
      { id: 'q2', title: 'Gutter', approvedOn: '2027-03-07' },
    ];
    const fixture = await open(facts({}, { extras }), [
      { ...ASKED, extraId: 'q2' },
      { ...ASKED, id: 'r2', extraId: 'gone' },
    ]);
    const page = root(fixture);
    const rows = [...page.querySelectorAll('[data-request]')].map(({ textContent }) => textContent);
    expect(rows[0]).toContain('About the extra work “Gutter”.');
    expect(rows[1]).not.toContain('About the extra work');
    const part = must(page.querySelector<HTMLDetailsElement>('section details'));
    part.open = true;
    part.dispatchEvent(new Event('toggle'));
    await settle(fixture);
    const before = page.querySelectorAll('[data-asked-before]');
    expect(before).toHaveLength(1);
    expect(must(before[0]).closest('li')?.textContent).toContain('“Gutter”');
    expect(must(before[0]).textContent).toContain('Extra days asked on 5 Mar 2027: 4');
    const takes = [...part.querySelectorAll('button')];
    must(takes[0]).click();
    type(page, 'extra-asked', '3');
    await settle(fixture);
    http
      .expectOne('/api/v1/letter-mails?kind=contract-term&subjectId=p1')
      .flush({ enabled: false, suggested: null, mails: [] });
    const button = (text: string): HTMLButtonElement =>
      must(
        [...page.querySelectorAll('button')].find(({ textContent }) => textContent.includes(text)),
      );
    const chosen = (): string =>
      must(page.querySelector<HTMLSelectElement>('#term-request-extraId')).value;
    button('Note this in the list').click();
    await settle(fixture);
    expect(chosen()).toBe('q1');
    // With two extras in the reason the office chooses.
    must(takes[1]).click();
    await settle(fixture);
    button('Note this in the list').click();
    await settle(fixture);
    expect(chosen()).toBe('');
    // A link to work that is no longer listed is kept.
    must(page.querySelectorAll<HTMLButtonElement>('[data-request] button')[2]).click();
    await settle(fixture);
    expect(chosen()).toBe('gone');
  });

  it('lists the requests of this project, and says when more was agreed than counted', async () => {
    const fixture = await open(facts({ extraDays: 1 }), [
      { ...ASKED, id: 'r2', agreedDays: 3, answeredOn: '2027-03-08' },
      { ...ASKED, id: 'r3', agreedDays: 0, answeredOn: '2027-03-09' },
      ASKED,
      { ...ASKED, id: 'r4', projectId: 'p2', agreedDays: 50, answeredOn: '2027-03-09' },
    ]);
    const page = root(fixture);
    const rows = [...page.querySelectorAll('[data-request]')].map(({ textContent }) => textContent);
    expect(rows).toHaveLength(3);
    expect(rows[0]).toContain('No answer noted yet.');
    expect(rows[1]).toContain('Days agreed to on 8 Mar 2027: 3');
    expect(rows[2]).toContain('Refused on 9 Mar 2027.');
    expect(page.querySelector('[data-more-agreed]')?.textContent).toContain(
      'agreed to 3 extra days in this list, and the term above counts 1.',
    );
  });

  it('takes a request over from the letter, and keeps both answer fields together', async () => {
    const fixture = await open(facts());
    const page = root(fixture);
    const field = (name: string): HTMLInputElement =>
      must(page.querySelector<HTMLInputElement>(`#term-request-${name}`));
    const store = (): void => {
      must(page.querySelector('flie-register-form form')).dispatchEvent(new Event('submit'));
    };
    const part = must(page.querySelector<HTMLDetailsElement>('section details'));
    part.open = true;
    part.dispatchEvent(new Event('toggle'));
    await settle(fixture);
    type(page, 'extra-reason', 'An extra dormer');
    type(page, 'extra-asked', '4');
    await settle(fixture);
    http
      .expectOne('/api/v1/letter-mails?kind=contract-term&subjectId=p1')
      .flush({ enabled: false, suggested: null, mails: [] });
    const note = [...page.querySelectorAll('button')].find(({ textContent }) =>
      textContent.includes('Note this in the list'),
    );
    must(note).click();
    await settle(fixture);
    const today = localToday('Europe/Brussels');
    expect([field('askedOn').value, field('days').value, field('reason').value]).toEqual([
      today,
      '4',
      'An extra dormer',
    ]);
    field('agreedDays').value = '2';
    field('agreedDays').dispatchEvent(new Event('input'));
    await settle(fixture);
    store();
    await settle(fixture);
    expect(page.querySelector('[role=alert]')?.textContent).toContain('or neither');
    field('answeredOn').value = today;
    field('answeredOn').dispatchEvent(new Event('input'));
    await settle(fixture);
    store();
    await settle(fixture);
    const sent = http.expectOne({ method: 'POST', url: REQUESTS });
    expect(sent.request.body).toMatchObject({
      projectId: 'p1',
      askedOn: today,
      days: 4,
      reason: 'An extra dormer',
      agreedDays: 2,
      answeredOn: today,
    });
    sent.flush({ record: ASKED, replayed: false });
    await settle(fixture);
    http.expectOne(REQUESTS).flush({ enabled: true, records: [ASKED] });
    await settle(fixture);
    expect(page.querySelectorAll('[data-request]')).toHaveLength(1);
    expect(field('days').value).toBe('');
  });

  it('points to the other page for a public works contract', async () => {
    const page = root(await open(facts({}, { publicContract: true })));
    expect(page.querySelector('form')).toBeNull();
    expect(page.querySelector('[role=note] a')?.getAttribute('href')).toBe(
      '/projects/p1/public-term',
    );
  });

  it('is named on the Overview with its own page', async () => {
    const today = localToday('Europe/Brussels');
    const fixture = TestBed.createComponent(PublicTermReminder);
    fixture.detectChanges();
    const term = (startOn: string) => ({
      ...{ termCount: 10, termUnit: 'calendar', saturdays: false, startOn, extraDays: 0 },
      ...{ acceptedDays: [], stoppages: [] },
    });
    http.expectOne('/api/v1/public-terms').flush({
      waiting: [],
      unanswered: [
        { id: 'r1', projectId: 'p3', projectLabel: 'Barn', askedOn: '2027-03-05' },
        {
          id: 'r2',
          projectId: 'p4',
          projectLabel: 'Quay',
          askedOn: '2027-03-05',
          page: 'public-term',
        },
      ],
      terms: [
        {
          projectId: 'p1',
          projectLabel: 'House',
          contract: 'private',
          term: term(shiftDays(today, -2)),
          daysOff: [],
        },
        {
          projectId: 'p2',
          projectLabel: 'Shop',
          contract: 'private',
          term: term(shiftDays(today, -40)),
          daysOff: [],
        },
      ],
    });
    await settle(fixture);
    const unanswered = must(root(fixture).querySelector('[data-request-reminder] li'));
    expect(unanswered.querySelector('a')?.getAttribute('href')).toBe('/projects/p3/term');
    expect(unanswered.textContent).toContain('asked on 5 Mar 2027');
    const other = must(root(fixture).querySelector('[data-request-reminder] li:last-child a'));
    expect(other.getAttribute('href')).toBe('/projects/p4/public-term');
    const items = [...root(fixture).querySelectorAll('[data-term-reminder] li')];
    expect(items.map((item) => item.querySelector('a')?.getAttribute('href'))).toEqual([
      '/projects/p2/term',
      '/projects/p1/term',
    ]);
    expect(items[0]?.textContent).toContain('note the day on that page');
    expect(items[1]?.textContent).toContain('The term ends on');
  });
});
