import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import type { PublicClaim, PublicContract } from './public-contract-rules';
import { TERM_LETTERS, termLetter } from './public-term-letter';
import { PublicTermPage } from './public-term';
import { PublicTermReminder } from './public-term-reminder';
import type { PublicTerm, PublicTermFacts } from './public-term-rules';

const TERM_PATH = '/api/v1/projects/p1/public-term';
const CONTRACT_PATH = '/api/v1/projects/p1/public-contract';
const today = localToday('Europe/Brussels');
const ago = (days: number): string => shiftDays(today, -days);

const CONTRACT: PublicContract = {
  projectId: 'p1',
  authority: 'Town (demo)',
  reference: 'SYNTH-97',
  guaranteeBasisPoints: 500,
  warrantyMonths: 12,
  processingDays: 30,
  estimatedValueCents: 30_000_000,
  orderedOn: null,
  completedOn: null,
  provisionalOn: null,
  finalOn: null,
  category: null,
  concludedOn: ago(100),
  guaranteePostedOn: null,
  verificationDays: null,
  buyer: 'authority',
  ownShareBasisPoints: null,
  version: 1,
};
/** Calendar days, so that no holiday moves what a test expects. */
const TERM: PublicTerm = {
  projectId: 'p1',
  version: 3,
  termCount: 100,
  termUnit: 'calendar',
  saturdays: false,
  startLetterOn: ago(60),
  startOn: ago(40),
  largeWorks: null,
  termCriterion: false,
  extraDays: 0,
  balancePaidOn: null,
  acceptedDays: [],
  stoppages: [],
};
const CLAIM: PublicClaim = {
  id: 'c1',
  projectId: 'p1',
  label: '1',
  amountCents: 4_000_000,
  receivedOn: ago(120),
  recordOn: null,
  invoiceOn: null,
  suspendedDays: 0,
  paidOn: null,
  slowNoticeOn: null,
  version: 2,
};
const FACTS: PublicTermFacts = {
  projectLabel: 'Quay (demo)',
  valueCents: 30_000_000,
  term: TERM,
  weather: [],
  daysOff: [],
};
const words = (element: Element | null): string =>
  element?.textContent.replace(/\s+/g, ' ').trim() ?? '';

describe('PublicTermPage (BC97 and BC117)', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });
  async function open(
    facts: PublicTermFacts,
    claims: PublicClaim[] = [],
    contract: Partial<PublicContract> = {},
  ) {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(PublicTermPage);
    fixture.componentRef.setInput('id', 'p1');
    fixture.detectChanges();
    const answer = async (now: PublicTermFacts): Promise<void> => {
      await settle(fixture);
      http.expectOne({ method: 'GET', url: TERM_PATH }).flush(now);
      http
        .expectOne({ method: 'GET', url: CONTRACT_PATH })
        .flush({ contract: { ...CONTRACT, ...contract }, claims });
      await settle(fixture);
    };
    await answer(facts);
    const root = fixture.nativeElement as HTMLElement;
    const type = (id: string, value: string, event = 'input'): void => {
      const field = root.querySelector<HTMLInputElement>(id);
      if (field === null) throw new Error(id);
      field.value = value;
      field.dispatchEvent(new Event(event));
    };
    const submit = async (of: string): Promise<void> => {
      root.querySelector(`[aria-labelledby="${of}"] form`)?.dispatchEvent(new Event('submit'));
      await settle(fixture);
    };
    const letters = (): string[] =>
      [...root.querySelectorAll<HTMLOptionElement>('#field-letter option')].map(
        ({ value }) => value,
      );
    return { http, fixture, root, type, submit, answer, letters };
  }

  it('counts the days and offers the letter that asks for more time', async () => {
    const { root, letters } = await open(FACTS);
    const status = words(root.querySelector('[data-term]'));
    expect(status).toContain('Day 41 of 100 calendar days.');
    expect(status).toContain('Ask for more time in writing');
    expect(root.querySelector('[data-rights]')).toBeNull();
    expect(letters()).toEqual(['more-time']);
    expect(words(root.querySelector('article'))).toContain('Town (demo)');
  });

  it('lists the days asked of the authority, once a term is recorded', async () => {
    const { http, fixture, root } = await open(FACTS);
    const request = {
      id: 'r1',
      version: 1,
      projectId: 'p1',
      askedOn: ago(20),
      days: 5,
      reason: 'Cables in the way (demo)',
      agreedDays: 3,
      answeredOn: ago(2),
    };
    http.expectOne('/api/v1/term-requests').flush({ enabled: true, records: [request] });
    await settle(fixture);
    const list = root.querySelector('[aria-labelledby="term-requests"]');
    expect(words(list)).toContain('Cables in the way (demo)');
    expect(words(list?.querySelector('[data-more-agreed]') ?? null)).toContain(
      'The authority agreed to 3 extra days in this list, and the term above counts 0.',
    );
    expect(words(list)).toContain('Days the authority agreed to');
    expect(words(list)).not.toContain('customer');
    fixture.destroy();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const none = await open({ ...FACTS, term: null });
    none.http.expectNone('/api/v1/term-requests');
  });

  it('asks for the facts first, and sends none that cannot be read', async () => {
    const { http, root, type, submit } = await open({ ...FACTS, term: null });
    expect(words(root)).toContain('Fill in the start day and the length of the term.');
    type('#field-count', '40 days');
    await submit('term-facts');
    expect(words(root.querySelector('[role="alert"]'))).toContain('whole days');
    type('#field-count', '40');
    await submit('term-facts');
    expect(words(root.querySelector('[role="alert"]'))).toContain('together');
    http.expectNone({ method: 'PUT', url: TERM_PATH });
    type('#field-unit', 'working', 'change');
    type('#field-start-on', ago(10));
    type('#field-large', 'no', 'change');
    await submit('term-facts');
    const sent = http.expectOne({ method: 'PUT', url: TERM_PATH }).request.body as object;
    expect(sent).toEqual({
      termCount: 40,
      termUnit: 'working',
      saturdays: false,
      startLetterOn: null,
      startOn: ago(10),
      largeWorks: false,
      termCriterion: false,
      extraDays: 0,
      balancePaidOn: null,
      acceptedDays: [],
      stoppages: [],
      version: 0,
    });
  });

  it('ticks an accepted weather day at once and keeps what is typed in the form', async () => {
    // A day that counts, whatever the date of the test: every day of this month could be a holiday
    // or weekend, so the start lies before the first of two weeks of candidates.
    const days = Array.from({ length: 14 }, (_, index) => ago(index + 1));
    const weather = days.map((day) => ({
      day,
      siteLabel: 'Lock (demo)',
      kind: 'told-not-to-come' as const,
      stoppedAt: '07:00',
      resumedAt: null,
      planned: [{ startsAt: '07:00', endsAt: '15:30' }],
    }));
    const facts = { ...FACTS, weather, term: { ...TERM, termUnit: 'working' as const } };
    const { http, root, type, answer, letters } = await open(facts);
    const rows = [...root.querySelectorAll('[data-weather]')];
    expect(rows.length).toBeGreaterThan(5);
    expect(words(rows[0] ?? null)).toContain('Lock (demo) · whole day');
    expect(letters()[0]).toBe('weather');
    type('#field-extra-days', '7');
    const box = rows[0]?.querySelector('input');
    box?.click();
    await Promise.resolve();
    const put = http.expectOne({ method: 'PUT', url: TERM_PATH });
    const { acceptedDays, version } = put.request.body as PublicTerm;
    expect(acceptedDays).toHaveLength(1);
    expect(version).toBe(3);
    put.flush({});
    await answer({ ...facts, term: { ...facts.term, acceptedDays, version: 4 } });
    expect(root.querySelector<HTMLInputElement>('#field-extra-days')?.value).toBe('7');
    expect(root.querySelector<HTMLInputElement>('[data-weather] input')?.checked).toBe(true);
  });

  it('shows what a late payment gives and keeps the day of the notice with the claim', async () => {
    const { http, root, type, letters } = await open(FACTS, [CLAIM]);
    const rights = words(root.querySelector('[data-rights]'));
    expect(rights).toContain('Claim 1 should have been paid by');
    expect(rights).toContain('Extra time to ask for late payment');
    expect(words(root)).toContain('Speak with a lawyer first.');
    expect(letters()).toEqual(['more-time', 'slow', 'late-time']);
    type('#field-letter', 'slow', 'change');
    type('#field-notice-c1', ago(3));
    root.querySelector<HTMLElement>('[aria-label="Save the notice for claim 1"]')?.click();
    const { id, ...facts } = CLAIM;
    const sent = http.expectOne({ method: 'PUT', url: `/api/v1/public-claims/${id}` });
    expect(sent.request.body).toEqual({ ...facts, slowNoticeOn: ago(3) });
  });

  it('names in the notice only the claims past the thirty days without a notice', async () => {
    const claims = [
      { ...CLAIM, label: 'long-late' },
      { ...CLAIM, id: 'c2', label: 'just-late', receivedOn: ago(40) },
      { ...CLAIM, id: 'c3', label: 'told', slowNoticeOn: ago(20) },
    ];
    const { root, type, fixture } = await open(FACTS, claims);
    type('#field-letter', 'slow', 'change');
    await settle(fixture);
    const letter = words(root.querySelector('article'));
    expect(letter).toContain('long-late');
    expect(letter).not.toContain('just-late');
    expect(letter).not.toContain('told (');
    type('#field-letter', 'late-time', 'change');
    await settle(fixture);
    expect(words(root.querySelector('article'))).toContain('told (');
    expect(words(root.querySelector('article'))).not.toContain('just-late');
  });

  it('names every stop that can still be reported', async () => {
    const stoppages = [
      { from: ago(12), restartedOn: ago(8) },
      { from: ago(3), restartedOn: null },
    ];
    const { root } = await open({ ...FACTS, term: { ...TERM, stoppages } });
    expect(words(root.querySelector('[data-rights]')).match(/Report the stop of/g)).toHaveLength(2);
  });

  it('has no payment period for a public undertaking', async () => {
    const { root, letters } = await open(FACTS, [CLAIM], { buyer: 'undertaking' });
    expect(root.querySelector('[data-rights]')).toBeNull();
    expect(letters()).toEqual(['more-time']);
  });

  it('adds a stop, and shows the damages and the part payment of a long one', async () => {
    const stop = { from: ago(35), restartedOn: ago(2) };
    const { http, root, type, submit, letters } = await open({
      ...FACTS,
      term: { ...TERM, stoppages: [stop] },
    });
    const rights = words(root.querySelector('[data-rights]'));
    expect(rights).toContain('33 calendar days within a term of 100');
    expect(rights).toContain('long enough to ask for damages');
    expect(rights).toContain('part payment');
    expect(letters()).toEqual(['more-time', 'stop', 'part-payment']);
    type('#field-stop-from', ago(1));
    await submit('term-stops');
    const { stoppages } = http.expectOne({ method: 'PUT', url: TERM_PATH }).request
      .body as PublicTerm;
    expect(stoppages).toEqual([stop, { from: ago(1), restartedOn: null }]);
  });

  it('offers the end of the contract when no start day came', async () => {
    // Well past day 120, which moves to the next working day after a weekend or a holiday.
    const { root, letters } = await open({ ...FACTS, term: null }, [], { concludedOn: ago(140) });
    expect(words(root.querySelector('[data-rights]'))).toContain('no start day by day 120');
    expect(letters()).toEqual(['end']);
  });

  it('estimates the fine once the term is over and says when a fine can be asked back', async () => {
    const term = { ...TERM, termCount: 30, balancePaidOn: ago(5) };
    const { root, letters } = await open({ ...FACTS, term }, [], {
      estimatedValueCents: 2_900_000,
    });
    const status = words(root.querySelector('[data-term]'));
    expect(status).toContain('Estimated fine:');
    expect(status).toContain('Ask for a fine back in writing by');
    expect(status).toContain('only if your documents say so');
    expect(letters()).toEqual(['fine-back']);
  });
});

describe('the letters about the term', () => {
  it('exist in three languages, each with a subject, the law and nothing left out', () => {
    for (const kind of TERM_LETTERS)
      for (const language of ['nl', 'fr', 'en'] as const) {
        const paper = termLetter(
          {
            kind,
            company: 'Flie Demo Works',
            authority: 'Town (demo)',
            reference: null,
            project: 'Quay (demo)',
            day: 'today',
            items: [],
            on: null,
            count: null,
          },
          language,
        );
        expect(paper.join('\n')).toContain('art');
        expect(paper.join('\n')).not.toMatch(/undefined|null/);
        // The office sees what it still has to fill in.
        expect(paper.join('\n')).toMatch(/\[(aan te vullen|à compléter|to complete)\]/);
      }
  });
});

describe('PublicTermReminder (BC97)', () => {
  it('names a term that ends soon and one that ended, and stays away when it cannot read', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const running = (projectId: string, startOn: string) => ({
      projectId,
      projectLabel: `Works ${projectId}`,
      daysOff: [],
      term: {
        termCount: 10,
        termUnit: 'calendar',
        saturdays: false,
        startOn,
        extraDays: 0,
        acceptedDays: [],
        stoppages: [],
      },
    });
    const fixture = TestBed.createComponent(PublicTermReminder);
    fixture.detectChanges();
    http.expectOne('/api/v1/public-terms').flush({
      terms: [
        running('p1', shiftDays(today, -9)),
        running('p2', shiftDays(today, -10)),
        running('p3', shiftDays(today, 60)),
      ],
      waiting: [
        {
          projectId: 'p4',
          projectLabel: 'Works p4',
          valueCents: null,
          processingDays: 30,
          verificationDays: null,
          concludedOn: null,
          term: null,
          claims: [CLAIM],
        },
      ],
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const authority = root.querySelector('[data-authority-reminder]');
    expect(authority?.textContent).toContain('a claim had to be paid by');
    expect(authority?.querySelector('a')?.getAttribute('href')).toBe('/projects/p4/public-term');
    const lines = [...root.querySelectorAll('[data-term-reminder] li')].map(
      (line) => line.textContent,
    );
    expect(lines).toHaveLength(2);
    // The last day itself still counts.
    expect(lines[0]).toContain('Works p2');
    expect(lines[0]).toContain('the term ended on');
    expect(lines[1]).toContain('More time must be asked for before that day is over');
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/projects/p2/public-term');
    fixture.destroy();
    const empty = TestBed.createComponent(PublicTermReminder);
    empty.detectChanges();
    http.expectOne('/api/v1/public-terms').flush(null, { status: 500, statusText: 'x' });
    await settle(empty);
    expect((empty.nativeElement as HTMLElement).querySelector('.notice')).toBeNull();
    http.verify();
  });
});
