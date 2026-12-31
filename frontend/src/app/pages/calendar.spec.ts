import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { pagesEn as en } from '../i18n/messages.pages.en';
import { pagesFr as fr } from '../i18n/messages.pages.fr';
import { pagesNl as nl } from '../i18n/messages.pages.nl';
import { Session } from '../session/session.service';
import { MAX_NAME, MAX_ORIGIN } from '../shared/calendar';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import { CalendarPage } from './calendar';

// BC12, ADR 0033: the administrator's days off. Invented names, dates and sources.
const ENTRY = {
  id: 'c1',
  kind: 'rest-day',
  name: 'Rest day',
  startsOn: '2031-05-02',
  endsOn: '2031-05-02',
  origin: 'Synthetic sector calendar',
};

describe('CalendarPage', () => {
  async function open(entries: object[] = []) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(CalendarPage);
    fixture.detectChanges();
    await settle(fixture);
    const first = http.expectOne((r) => r.url.startsWith('/api/v1/calendar?'));
    const from = new URL(first.request.url, 'http://x').searchParams.get('from') ?? '';
    expect(from).toMatch(/^\d{4}-01-01$/);
    first.flush({ entries });
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  const type = (root: HTMLElement, id: string, value: string) => {
    const input = root.querySelector<HTMLInputElement | HTMLSelectElement>(id);
    if (input === null) throw new Error(id);
    input.value = value;
    input.dispatchEvent(new Event(input instanceof HTMLSelectElement ? 'change' : 'input'));
  };

  it('lists the days off with their kind and source, and removes one', async () => {
    const { http, fixture, root } = await open([ENTRY]);
    expect(root.textContent).toContain('Rest day');
    expect(root.textContent).toContain('Collective rest day');
    expect(root.textContent).toContain('Source: Synthetic sector calendar');
    root.querySelector<HTMLButtonElement>('button[aria-label^="Remove Rest day"]')?.click();
    await settle(fixture);
    http
      .expectOne({ method: 'DELETE', url: '/api/v1/calendar/entries/c1' })
      .flush({ removed: true });
    await settle(fixture);
    http.expectOne((r) => r.url.startsWith('/api/v1/calendar?')).flush({ entries: [] });
    await settle(fixture);
    expect(root.textContent).toContain('Rest day removed.');
  });

  it('adds a closure by hand, where its dates come from being optional, then shows its year', async () => {
    const { http, fixture, root } = await open();
    type(root, '#calendar-kind', 'building-holiday');
    type(root, '#calendar-name', 'Summer closure');
    type(root, '#calendar-from', '2031-07-14');
    type(root, '#calendar-until', '2031-08-01');
    await settle(fixture);
    const add = root.querySelector<HTMLButtonElement>('#calendar-add ~ form button[type="submit"]');
    expect(add?.disabled).toBe(false);
    expect(root.querySelector<HTMLInputElement>('#calendar-origin')?.required).toBe(false);
    type(root, '#calendar-origin', 'Company decision (synthetic)');
    await settle(fixture);
    add?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/calendar/entries');
    expect(request.request.body).toEqual({
      entries: [
        {
          id: expect.any(String) as string,
          kind: 'building-holiday',
          name: 'Summer closure',
          startsOn: '2031-07-14',
          endsOn: '2031-08-01',
          origin: 'Company decision (synthetic)',
        },
      ],
    });
    request.flush({ entries: [], replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/calendar?from=2031-01-01&to=2031-12-31').flush({ entries: [] });
    await settle(fixture);
    expect(root.textContent).toContain('Day off added.');
  });

  it("offers Belgium's ten public holidays of the year in one tap, with their legal source", async () => {
    const { http, fixture, root } = await open();
    const year = Number(localToday('Europe/Brussels').slice(0, 4));
    expect(root.textContent).toContain(`Add the 10 public holidays of ${String(year)}`);
    const add = [...root.querySelectorAll<HTMLButtonElement>('button')].find((b) =>
      b.textContent.includes('public holidays of'),
    );
    add?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/calendar/entries');
    const { entries } = request.request.body as {
      entries: { kind: string; name: string; startsOn: string; endsOn: string; origin: string }[];
    };
    expect(entries).toHaveLength(10);
    expect(entries.every((entry) => entry.kind === 'public-holiday')).toBe(true);
    expect(entries.map((entry) => entry.startsOn)).toContain(`${String(year)}-12-25`);
    expect(entries.find((entry) => entry.name === 'National Day')?.startsOn).toBe(
      `${String(year)}-07-21`,
    );
    expect(entries[0]?.origin).toContain('Royal decree of 18 April 1974, art. 1');
    request.flush({ entries: [], replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    const y = String(year);
    http.expectOne(`/api/v1/calendar?from=${y}-01-01&to=${y}-12-31`).flush({
      entries: [{ ...ENTRY, kind: 'public-holiday', startsOn: `${y}-01-01`, endsOn: `${y}-12-31` }],
    });
    await settle(fixture);
    expect(root.textContent).toContain('Public holidays added: 10.');
    // Every holiday is now covered: no offer left.
    expect(root.textContent).not.toContain('public holidays of');
  });

  it('shows no source line for an entry without one', async () => {
    const { root } = await open([{ ...ENTRY, origin: null }]);
    expect(root.textContent).not.toContain('Source:');
  });

  it('refuses an end before the start before anything is sent', async () => {
    const { fixture, root } = await open();
    type(root, '#calendar-from', '2031-07-14');
    type(root, '#calendar-until', '2031-07-01');
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(
      'The end is before the start.',
    );
  });

  it('reads a file in the browser, lists bad lines, and sends a long file in parts', async () => {
    const { http, fixture, root } = await open();
    const input = root.querySelector<HTMLInputElement>('#calendar-file-input');
    if (input === null) throw new Error('no file input');
    const choose = async (text: string) => {
      Object.defineProperty(input, 'files', {
        configurable: true,
        value: [new File([text], 'calendar.csv', { type: 'text/csv' })],
      });
      input.dispatchEvent(new Event('change'));
      await new Promise((resolve) => setTimeout(resolve, 0));
      await settle(fixture);
    };
    await choose('start;kind;name\n2031-02-30;rest-day;Bad\n2031-05-02;rest-day;Good');
    expect(root.textContent).toContain('Line 2: A date cannot be read.');
    const submit = root.querySelector<HTMLButtonElement>(
      '#calendar-file ~ form button[type="submit"]',
    );
    type(root, '#calendar-file-origin', 'Synthetic sector calendar');
    await settle(fixture);
    expect(submit?.disabled).toBe(true);

    const lines = Array.from(
      { length: 31 },
      (_, n) => `2031-03-${String(n + 1).padStart(2, '0')};rest-day;Day ${String(n + 1)}`,
    );
    await choose(['start;kind;name', ...lines].join('\n'));
    expect(root.textContent).toContain('Days or periods read from the file: 31.');
    expect(submit?.disabled).toBe(false);
    submit?.click();
    await settle(fixture);
    const firstPart = http.expectOne('/api/v1/calendar/entries');
    expect((firstPart.request.body as { entries: unknown[] }).entries).toHaveLength(30);
    firstPart.flush({ entries: [], replayed: false });
    await settle(fixture);
    const secondPart = http.expectOne('/api/v1/calendar/entries');
    expect((secondPart.request.body as { entries: { origin: string }[] }).entries).toEqual([
      expect.objectContaining({ name: 'Day 31', origin: 'Synthetic sector calendar' }),
    ]);
    secondPart.flush({ entries: [], replayed: false });
    await settle(fixture);
    http.expectOne('/api/v1/calendar?from=2031-01-01&to=2031-12-31').flush({ entries: [] });
    await settle(fixture);
    expect(root.textContent).toContain('Added from the file: 31.');
  });

  /** Moves the page to `target` with the year buttons, answering each read with `entries`. */
  async function goTo(
    http: HttpTestingController,
    fixture: { detectChanges(): void },
    root: HTMLElement,
    target: number,
    entries: object[] = [],
  ) {
    // The page may open on the target year: then an answer given just before is still to be shown.
    await settle(fixture as never);
    for (;;) {
      const shown = Number(/Days off in (\d{4})/.exec(root.textContent)?.[1]);
      if (shown === target) return;
      const label = String(shown < target ? shown + 1 : shown - 1);
      [...root.querySelectorAll<HTMLButtonElement>('.year-head button')]
        .find((b) => b.textContent.includes(label))
        ?.click();
      await settle(fixture as never);
      const y = label;
      http
        .expectOne(`/api/v1/calendar?from=${y}-01-01&to=${y}-12-31`)
        .flush({ entries: Number(y) === target ? entries : [] });
      await settle(fixture as never);
    }
  }

  // BC12 extension, ADR 0033 update of 5 December 2026: Act of 4 January 1974, arts. 6 to 9, 13.
  it('lists the 2027 holidays needing a replacement and adds the suggested day in one tap', async () => {
    const { http, fixture, root } = await open();
    await goTo(http, fixture, root, 2027);
    const section = root.querySelector<HTMLElement>('.replacement-days');
    expect(section?.textContent).toContain('Holidays that need a replacement day in 2027');
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-05-01')?.value).toBe(
      '2027-05-03',
    );
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-08-15')?.value).toBe(
      '2027-08-16',
    );
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-12-25')?.value).toBe(
      '2027-12-27',
    );
    // The notice shows the deadline before 15 December of the year before.
    expect(section?.textContent).toContain('by Monday, 14 December 2026');
    expect(section?.textContent).toContain('Public holidays and replacement days 2027');
    expect(section?.textContent).toContain('Holidays without a replacement day yet: 3.');

    // The administrator picks another day for 1 May: allowed, with a neutral note.
    type(root, '#replacement-2027-05-01', '2027-05-04');
    await settle(fixture);
    expect(section?.textContent).toContain('Another day than the first usual working day');
    const add = root
      .querySelector('#replacement-2027-05-01')
      ?.closest('.pick')
      ?.querySelector<HTMLButtonElement>('button');
    add?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/calendar/entries');
    const body = request.request.body as { entries: Record<string, unknown>[] };
    expect(body.entries).toEqual([
      {
        id: expect.any(String) as string,
        kind: 'public-holiday',
        name: 'Replacement day for Labour Day',
        startsOn: '2027-05-04',
        endsOn: '2027-05-04',
        origin: expect.stringContaining('2027-05-01') as string,
      },
    ]);
    request.flush({ entries: body.entries, replayed: false });
    await settle(fixture);
    http
      .expectOne('/api/v1/calendar?from=2027-01-01&to=2027-12-31')
      .flush({ entries: [{ ...body.entries[0] }] });
    await settle(fixture);
    expect(root.textContent).toContain('Replacement day for Labour Day added on 4 May 2027.');
    expect(root.querySelector('#replacement-2027-05-01')).toBeNull();
    expect(section?.textContent).toContain('Replaced by Tuesday, 4 May 2027');
    expect(section?.textContent).toContain('Holidays without a replacement day yet: 2.');
  });

  it('counts Saturday as a working day when it is unticked, and prints only the notice', async () => {
    const { http, fixture, root } = await open();
    await goTo(http, fixture, root, 2027);
    const saturday = [...root.querySelectorAll<HTMLLabelElement>('.replacement-days label')]
      .find((label) => label.textContent.includes('Saturday'))
      ?.querySelector('input');
    expect(saturday?.checked).toBe(true);
    saturday?.click();
    await settle(fixture);
    expect(root.querySelector('#replacement-2027-05-01')).toBeNull();
    expect(root.querySelector('#replacement-2027-08-15')).not.toBeNull();
    expect(localStorage.getItem('flie.calendar.usualDaysOff')).toBe('[]');

    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    [...root.querySelectorAll<HTMLButtonElement>('button')]
      .find((b) => b.textContent.includes('Print the notice'))
      ?.click();
    expect(print).toHaveBeenCalled();
    expect(document.body.classList.contains('printing-notice')).toBe(true);
    window.dispatchEvent(new Event('afterprint'));
    expect(document.body.classList.contains('printing-notice')).toBe(false);
    print.mockRestore();
  });

  it('offers the 2028 rest days of the royal decree and, apart, those of the agreement', async () => {
    const { http, fixture, root } = await open();
    await goTo(http, fixture, root, 2028);
    const decree = root.querySelector<HTMLElement>('[data-rest-days="decree"]');
    const agreement = root.querySelector<HTMLElement>('[data-rest-days="agreement"]');
    expect(decree?.textContent).toContain('royal decree of 4 October 2026');
    expect(agreement?.textContent).toContain(
      'binds the other PC 124 employers fifteen days after its notice',
    );
    const send = async (block: HTMLElement | null) => {
      block?.querySelector<HTMLButtonElement>('button')?.click();
      await settle(fixture);
      const request = http.expectOne('/api/v1/calendar/entries');
      const { entries } = request.request.body as {
        entries: { kind: string; name: string; startsOn: string; origin: string }[];
      };
      request.flush({ entries: [], replayed: false });
      await settle(fixture);
      http.expectOne('/api/v1/calendar?from=2028-01-01&to=2028-12-31').flush({ entries: [] });
      await settle(fixture);
      return entries;
    };
    const fromDecree = await send(decree);
    expect(fromDecree.map((e) => e.startsOn)).toEqual([
      '2028-01-04',
      '2028-01-05',
      '2028-01-06',
      '2028-01-07',
      '2028-05-26',
      '2028-10-30',
    ]);
    expect(fromDecree.every((e) => e.kind === 'rest-day')).toBe(true);
    expect(fromDecree[0]?.origin).toContain('Royal decree of 4 October 2026');
    expect(fromDecree[0]?.name).toBe('Rest day (royal decree no. 213)');
    expect(root.textContent).toContain('Rest days added: 6.');

    const fromAgreement = await send(
      root.querySelector<HTMLElement>('[data-rest-days="agreement"]'),
    );
    expect(fromAgreement.map((e) => e.startsOn)).toEqual([
      '2028-10-31',
      '2028-11-02',
      '2028-11-03',
      '2028-12-27',
      '2028-12-28',
      '2028-12-29',
    ]);
    expect(fromAgreement[0]?.origin).toContain('Collective agreement of 2 July 2026');
    expect(fromAgreement[0]?.origin).toContain(
      'Gazette notice of 17 August 2026, in force 1 November 2026',
    );
  });

  it('offers the binding PC 124 days of 2027 beside the default suggestion', async () => {
    const { http, fixture, root } = await open();
    await goTo(http, fixture, root, 2027);
    const section = root.querySelector<HTMLElement>('.replacement-days');
    expect(section?.textContent).toContain('the royal decree of 7 September 2026 sets the days');
    expect(section?.textContent).toContain('Construction (PC 124): Friday, 7 May 2027');
    // The suggestion stays the first usual working day after the holiday: the company recorded no
    // joint committee (ADR 0050), so Flie does not know whether it falls under PC 124.
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-05-01')?.value).toBe(
      '2027-05-03',
    );
    const use = [...(section?.querySelectorAll<HTMLButtonElement>('button') ?? [])].find((b) =>
      b.getAttribute('aria-label')?.startsWith('Use the PC 124 day: Labour Day'),
    );
    use?.click();
    fixture.detectChanges();
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-05-01')?.value).toBe(
      '2027-05-07',
    );
    expect(section?.textContent).toContain('The day the royal decree sets for PC 124.');
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-08-15')?.value).toBe(
      '2027-08-16',
    );
    // The binding day for 15 August 2027 comes before the holiday: it is named as the PC 124 day,
    // not warned about as "not after the holiday" (Fable review, 7 December 2026).
    [...(section?.querySelectorAll<HTMLButtonElement>('button') ?? [])]
      .find((b) => b.getAttribute('aria-label')?.startsWith('Use the PC 124 day: Assumption Day'))
      ?.click();
    fixture.detectChanges();
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-08-15')?.value).toBe(
      '2027-08-13',
    );
    expect(root.querySelector('#replacement-hint-2027-08-15')?.textContent).toContain(
      'The day the royal decree sets for PC 124.',
    );
    expect(root.querySelector('[data-rest-days="decree"]')?.textContent).toContain('2 Nov 2027');
    const agreement = root.querySelector('[data-rest-days="agreement"]');
    expect(agreement?.textContent).toContain('28 Dec 2027');
    expect(agreement?.textContent).not.toContain('30 Mar 2027');
  });

  it('names the texts of 2026 and keeps their sources short enough to save', async () => {
    const { http, fixture, root } = await open();
    await goTo(http, fixture, root, 2026);
    expect(root.querySelector('[data-rest-days="decree"]')?.textContent).toContain(
      'as replaced by the royal decree of 19 December 2025',
    );
    const agreement = root.querySelector<HTMLElement>('[data-rest-days="agreement"]');
    expect(agreement?.textContent).toContain('28 Dec 2026');
    expect(agreement?.textContent).toContain('The royal decree of 5 March 2026');
    expect(root.querySelector('[data-rest-days="work"]')?.textContent).toContain(
      'may not work on these days',
    );
    agreement?.querySelector<HTMLButtonElement>('button')?.click();
    await settle(fixture);
    const { entries } = http.expectOne('/api/v1/calendar/entries').request.body as {
      entries: { name: string; startsOn: string; origin: string }[];
    };
    expect(entries.map((e) => e.startsOn)).toEqual([
      '2026-12-28',
      '2026-12-29',
      '2026-12-30',
      '2026-12-31',
    ]);
    expect(entries[0]?.name).toBe('Rest day (agreement of 28 October 2025)');
    expect(entries[0]?.origin).toContain('no. 196413/CO/124');
  });

  it('lets the administrator pick regime A or B for the two spring days of 2027', async () => {
    const { http, fixture, root } = await open();
    await goTo(http, fixture, root, 2027);
    const regime = root.querySelector<HTMLElement>('[data-rest-days="regime"]');
    expect(regime?.textContent).toContain('before 1 December 2026');
    regime?.querySelector<HTMLButtonElement>('[data-regime="B"]')?.click();
    await settle(fixture);
    const { entries } = http.expectOne('/api/v1/calendar/entries').request.body as {
      entries: { startsOn: string; origin: string }[];
    };
    expect(entries.map((e) => e.startsOn)).toEqual(['2027-05-04', '2027-05-05']);
    expect(entries[0]?.origin).toContain('arts. 3 and 6');
  });

  it('keeps every rest-day source and name within what a calendar entry can hold', () => {
    const keys = [
      'calendar.restDays.decree.source',
      'calendar.restDays.decree.source2026',
      'calendar.restDays.agreement.source',
      'calendar.restDays.agreement.source2026',
    ] as const;
    const names = [
      'calendar.restDays.decree.name',
      'calendar.restDays.agreement.name',
      'calendar.restDays.agreement.name2026',
    ] as const;
    for (const messages of [en, fr, nl]) {
      for (const key of keys) expect(messages[key].length).toBeLessThanOrEqual(MAX_ORIGIN);
      for (const key of names) expect(messages[key].length).toBeLessThanOrEqual(MAX_NAME);
    }
  });

  it('suggests the PC 124 day first for a company that recorded joint committee 124', async () => {
    // Owner decision, 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4), ADR 0050.
    const { http, fixture, root } = await open();
    http.expectOne('/api/v1/joint-committees').flush({
      committees: [{ id: 'j1', staffGroup: 'manual', committee: '124', startsOn: '2001-01-01' }],
    });
    await goTo(http, fixture, root, 2027);
    const section = root.querySelector<HTMLElement>('.replacement-days');
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-05-01')?.value).toBe(
      '2027-05-07',
    );
    expect(section?.textContent).toContain(
      'Suggested first because your company recorded joint committee 124',
    );
    expect(root.querySelector('#replacement-hint-2027-05-01')?.textContent).toContain(
      'the joint committee your company recorded for its manual workers',
    );
    // Still changeable: back to the art. 9 day in one tap.
    [...(section?.querySelectorAll<HTMLButtonElement>('button') ?? [])]
      .find((b) =>
        b
          .getAttribute('aria-label')
          ?.startsWith('Use the first usual working day after: Labour Day'),
      )
      ?.click();
    fixture.detectChanges();
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-05-01')?.value).toBe(
      '2027-05-03',
    );
    expect(root.querySelector('#replacement-hint-2027-05-01')?.textContent).toContain(
      'The first usual working day after the holiday.',
    );
  });

  it('keeps the art. 9 day first for a company under another joint committee', async () => {
    const { http, fixture, root } = await open();
    http.expectOne('/api/v1/joint-committees').flush({
      committees: [{ id: 'j1', staffGroup: 'manual', committee: '111', startsOn: '2001-01-01' }],
    });
    await goTo(http, fixture, root, 2027);
    expect(root.querySelector<HTMLInputElement>('#replacement-2027-05-01')?.value).toBe(
      '2027-05-03',
    );
    expect(root.textContent).toContain('Applies if your company falls under PC 124.');
  });
});
