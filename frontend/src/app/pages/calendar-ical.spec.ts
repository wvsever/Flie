import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Session } from '../session/session.service';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import { CalendarPage } from './calendar';

// BC12, ADR 0033 amendment of 23 December 2026: an iCalendar file, and days off of one site or
// region. Invented names and dates.
const YEAR = Number(localToday('Europe/Brussels').slice(0, 4));
const SITE = { id: 's1', label: 'Harbour Lane 12', state: 'active', region: 'flanders' };
const ICS = [
  'BEGIN:VCALENDAR',
  'X-WR-CALNAME:Synthetic calendar',
  ...[
    [`${String(YEAR)}0502`, 'Rest day'],
    [`${String(YEAR)}0603`, 'Team outing'],
    [`${String(YEAR + 1)}0502`, 'Next year'],
  ].flatMap(([day, name]) => [
    'BEGIN:VEVENT',
    `DTSTART;VALUE=DATE:${day ?? ''}`,
    `SUMMARY:${name ?? ''}`,
    'END:VEVENT',
  ]),
  'END:VCALENDAR',
].join('\r\n');

describe('CalendarPage: an iCalendar file and days off of one site or region', () => {
  async function open(list: object) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'a', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(CalendarPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/worksites').flush({ worksites: [SITE] });
    http.expectOne((r) => r.url.startsWith('/api/v1/calendar?')).flush(list);
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  const choose = (root: HTMLElement, id: string, value: string) => {
    const select = root.querySelector<HTMLSelectElement>(id);
    if (select === null) throw new Error(id);
    select.value = value;
    select.dispatchEvent(new Event('change'));
  };

  it("adds the chosen events of the year shown, with the file's name as their source", async () => {
    const { http, fixture, root } = await open({ entries: [], siteEntries: [] });
    const input = root.querySelector<HTMLInputElement>('#calendar-ical-input');
    if (input === null) throw new Error('input');
    Object.defineProperty(input, 'files', { value: [new File([ICS], 'days.ics')] });
    input.dispatchEvent(new Event('change'));
    await settle(fixture);
    const section = root.querySelector('flie-calendar-ical');
    expect(section?.textContent).toContain(`Events in ${String(YEAR)}: 2.`);
    expect(section?.textContent).toContain('Events in other years: 1.');
    const boxes = section?.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    boxes?.[1]?.click();
    choose(root, '#calendar-ical-kind', 'rest-day');
    choose(root, '#calendar-ical-scope', 'site:s1');
    await settle(fixture);
    section?.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/calendar/entries');
    expect(request.request.body).toEqual({
      entries: [
        {
          id: expect.any(String) as string,
          kind: 'rest-day',
          name: 'Rest day',
          startsOn: `${String(YEAR)}-05-02`,
          endsOn: `${String(YEAR)}-05-02`,
          origin: 'Synthetic calendar',
          worksiteId: 's1',
        },
      ],
    });
    const { entries } = request.request.body as { entries: object[] };
    request.flush({ entries, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http
      .expectOne((r) => r.url.startsWith('/api/v1/calendar?'))
      .flush({ entries: [], siteEntries: entries });
    await settle(fixture);
    expect(section?.textContent).toContain('already in the calendar');
    expect(boxes?.[0]?.disabled).toBe(true);
    expect(root.querySelector('[data-site-entries]')?.textContent).toContain('Harbour Lane 12');
  });

  it('keeps a region day off out of the company list and still offers the public holidays', async () => {
    const { root } = await open({
      entries: [],
      siteEntries: [
        {
          id: 'c1',
          kind: 'public-holiday',
          name: 'Regional day',
          startsOn: `${String(YEAR)}-01-01`,
          endsOn: `${String(YEAR)}-01-01`,
          origin: null,
          region: 'wallonia',
        },
      ],
    });
    const list = root.querySelector('[data-site-entries]');
    expect(list?.textContent).toContain('Sites in Wallonia');
    expect(root.textContent).toContain(`Add the 10 public holidays of ${String(YEAR)}`);
  });
});
