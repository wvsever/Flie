import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { AccountCache } from '../offline/account-cache';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { MySchedule } from './my-schedule';
import { localToday, shiftDays } from '../shared/today';

const SHIFT = {
  id: 's1',
  date: '2026-06-11',
  startsAt: '07:00',
  endsAt: '15:00',
  worksiteLabel: 'Harbour Lane 12',
};
const REVISION_1 = {
  revision: { number: 1, publishedAt: '2026-06-09T16:00:00.000Z' },
  shifts: [SHIFT],
  changes: [],
};
const REVISION_2 = {
  revision: { number: 2, publishedAt: '2026-06-10T16:00:00.000Z' },
  shifts: [{ ...SHIFT, startsAt: '08:00' }],
  changes: [
    { kind: 'changed', shift: { ...SHIFT, startsAt: '08:00' }, worksiteLabel: 'Harbour Lane 12' },
  ],
};

describe('MySchedule', () => {
  async function render(cached: unknown, answer: object | 'offline', compact = false) {
    const device = new MemoryDeviceStore(true);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(device) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    if (cached !== null) await TestBed.inject(AccountCache).put('schedule', cached);
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(MySchedule);
    fixture.componentRef.setInput('compact', compact);
    fixture.detectChanges();
    await settle(fixture);
    const request = http.expectOne('/api/v1/me/schedule');
    if (answer === 'offline') request.flush('', { status: 504, statusText: 'Gateway Timeout' });
    else request.flush(answer);
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }

  it('says the plan changed since the phone last saw it, and lists the change', async () => {
    const root = await render(REVISION_1, REVISION_2);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'changed since you last looked (revision 1)',
    );
    expect(root.textContent).toContain('Changed:');
    expect(root.textContent).toContain('08:00–15:00 · Harbour Lane 12');
    expect(root.textContent).toContain('Plan revision 2');
  });

  it('shows the last plan seen while offline and says so', async () => {
    const root = await render(REVISION_1, 'offline');
    expect(root.textContent).toContain('Plan revision 1');
    expect(root.textContent).toContain('offline, last plan seen');
    expect(root.textContent).toContain('07:00–15:00');
  });

  it('explains when nothing has been published', async () => {
    const root = await render(null, { revision: null, shifts: [], changes: [] });
    expect(root.textContent).toContain('No plan has been published yet.');
    expect(root.querySelector('[role="status"]')).toBeNull();
  });

  it('shows the next five shifts and the rest on request', async () => {
    const shifts = Array.from({ length: 8 }, (_, n) => ({
      ...SHIFT,
      id: `s${String(n)}`,
      date: `2026-06-${String(11 + n)}`,
    }));
    const root = await render(null, { ...REVISION_1, shifts });
    expect(root.querySelectorAll('li.shift')).toHaveLength(5);
    const more = [...root.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Show all 8 shifts'),
    );
    expect(more?.getAttribute('aria-expanded')).toBe('false');
    more?.click();
    await new Promise((resolve) => setTimeout(resolve));
    TestBed.tick();
    expect(root.querySelectorAll('li.shift')).toHaveLength(8);
    expect(more?.getAttribute('aria-expanded')).toBe('true');
  });

  it('names today and tomorrow, and later days by weekday', async () => {
    // The company profile is not loaded in this test, so the app uses its default time zone.
    const today = localToday('Europe/Brussels');
    const shifts = [0, 1, 2].map((n) => ({
      ...SHIFT,
      id: `d${String(n)}`,
      date: shiftDays(today, n),
    }));
    const root = await render(null, { ...REVISION_1, shifts });
    const days = [...root.querySelectorAll('.shift-day')].map((day) => day.textContent.trim());
    expect(days[0]).toBe('Today');
    expect(days[1]).toBe('Tomorrow');
    const weekday = new Intl.DateTimeFormat('en', { weekday: 'short', timeZone: 'UTC' }).format(
      new Date(`${shiftDays(today, 2)}T12:00:00Z`),
    );
    expect(days[2]).toContain(weekday);
  });

  it("marks only today's shift, and reads each as time, then site", async () => {
    const today = localToday('Europe/Brussels');
    const shifts = [0, 1].map((n) => ({
      ...SHIFT,
      id: `t${String(n)}`,
      date: shiftDays(today, n),
    }));
    const root = await render(null, { ...REVISION_1, shifts });
    const rows = [...root.querySelectorAll('li.shift')];
    expect(rows.map((row) => row.hasAttribute('data-today'))).toEqual([true, false]);
    // The separator is hidden on screen but keeps the line readable as one phrase.
    expect(rows[0]?.querySelector('.agenda-slot')?.textContent.replace(/\s+/g, ' ').trim()).toBe(
      '07:00–15:00 · Harbour Lane 12',
    );
  });

  it('shows the company days off, one day or a closure, and says what kind they are', async () => {
    const today = localToday('Europe/Brussels');
    const root = await render(null, {
      revision: null,
      shifts: [],
      changes: [],
      daysOff: [
        {
          id: 'd1',
          kind: 'rest-day',
          name: 'Rest day',
          startsOn: shiftDays(today, 1),
          endsOn: shiftDays(today, 1),
        },
        {
          id: 'd2',
          kind: 'building-holiday',
          name: 'Summer closure',
          startsOn: shiftDays(today, 20),
          endsOn: shiftDays(today, 33),
        },
      ],
    });
    expect(root.textContent).toContain('Company days off');
    const items = [...root.querySelectorAll('[aria-labelledby="days-off-heading"] li')];
    expect(items[0]?.textContent).toContain('Tomorrow');
    expect(items[0]?.textContent).toContain('Collective rest day');
    expect(items[1]?.textContent).toContain('Summer closure');
    expect(items[1]?.textContent).toContain('–');
  });

  it('shows a plan cached before days off existed without failing', async () => {
    const root = await render(REVISION_1, 'offline');
    expect(root.textContent).toContain('07:00–15:00');
    expect(root.textContent).not.toContain('Company days off');
  });

  it('on a worker’s Today: no revision line, the next three shifts, days off for six weeks', async () => {
    const today = localToday('Europe/Brussels');
    const shifts = Array.from({ length: 6 }, (_, n) => ({
      ...SHIFT,
      id: `s${String(n)}`,
      date: shiftDays(today, n + 1),
    }));
    const off = (id: string, days: number) => ({
      id,
      kind: 'public-holiday',
      name: `Day ${id}`,
      startsOn: shiftDays(today, days),
      endsOn: shiftDays(today, days),
    });
    const root = await render(
      REVISION_1,
      { ...REVISION_2, shifts, daysOff: [off('a', 10), off('b', 41), off('c', 50)] },
      true,
    );
    expect(root.textContent).not.toContain('Plan revision');
    // The change notice stays.
    expect(root.querySelector('[role="status"]')?.textContent).toContain('changed since');
    expect(root.querySelectorAll('li.shift')).toHaveLength(3);
    expect(root.textContent).toContain('Show all 6 shifts');
    expect(root.textContent).toContain('Day a');
    expect(root.textContent).toContain('Day b');
    expect(root.textContent).not.toContain('Day c');
  });

  it('names the days off of the worker’s own sites, also at a shift planned on one', async () => {
    const today = localToday('Europe/Brussels');
    const shift = { ...SHIFT, worksiteId: 'h', date: shiftDays(today, 1) };
    const off = {
      id: 'o1',
      kind: 'rest-day',
      name: 'Harbour feast',
      startsOn: shiftDays(today, 1),
      endsOn: shiftDays(today, 1),
      worksiteId: 'h',
      worksiteLabel: 'Harbour Lane 12',
    };
    const far = { ...off, id: 'o2', name: 'Far', startsOn: shiftDays(today, 50) };
    const root = await render(
      null,
      {
        ...REVISION_1,
        shifts: [shift, { ...shift, id: 's2', worksiteId: 'yard' }],
        siteDaysOff: [off, { ...far, endsOn: far.startsOn }],
      },
      true,
    );
    const notes = [...root.querySelectorAll('li.shift')].map(
      (row) => row.querySelector('[data-closed]')?.textContent,
    );
    expect(notes[0]).toContain('Day off at this site: Harbour feast');
    expect(notes[1]).toBeUndefined();
    const list = root.querySelector('[data-site-days-off]');
    expect(list?.querySelectorAll('li')).toHaveLength(1);
    expect(list?.textContent).toContain('Harbour Lane 12');
    expect(root.textContent).toContain('not a day off for you by itself');
  });
});
