import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Session } from '../session/session.service';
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
    const year = new Date().getFullYear();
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
});
