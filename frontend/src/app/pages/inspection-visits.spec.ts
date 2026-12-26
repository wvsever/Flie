import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { PHOTO_UPLOADER, PhotoQueue } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import { shiftDays, localToday } from '../shared/today';
import { settle } from '../testing/settle';
import {
  confirmBy,
  dueState,
  openLetterDay,
  visitState,
  workingDaysAfter,
  type InspectionVisit,
  type SiteRepair,
  type StopOrder,
  type VisitLetter,
  type VisitLine,
} from './inspection-visit-rules';
import { letterLines, stopLines } from './inspection-visit-text';
import { InspectionVisitsPage } from './inspection-visits';
import { SiteInspectionRepairs } from './site-inspection-repairs';

const TODAY = localToday('Europe/Brussels');
const STOP: StopOrder = {
  orderedOn: '2027-01-12',
  oral: true,
  part: 'Scaffold (demo)',
  writtenOn: null,
  liftedOn: null,
};
const PROOFS: VisitLine = {
  id: 'l1',
  kind: 'papers',
  ordered: false,
  text: 'Training proofs (demo)',
  atOnce: false,
  dueOn: '2027-01-19',
  doneOn: null,
  place: 'dossier',
  itemId: null,
};
const FINE: VisitLetter = {
  id: 'b1',
  kind: 'proposal',
  presentedOn: '2027-02-01',
  remindedOn: '2027-02-20',
  dueOn: null,
  answeredOn: null,
  paidOn: null,
  defenceBy: '2027-03-02',
  payBy: null,
  appealBy: null,
};
const VISIT: InspectionVisit = {
  id: 'v1',
  worksiteId: 's1',
  siteLabel: 'Harbour (demo)',
  visitedOn: '2027-01-12',
  authority: 'labour',
  authorityName: null,
  reference: 'SYNTH-92',
  lines: [{ ...PROOFS, item: null }],
  letters: [],
  stop: null,
  stopAppealBy: null,
  closedOn: null,
  photos: [],
  version: 3,
};
const VISIT_PATH = '/inspection-visits/v1';
const words = (element: Element | null): string =>
  element?.textContent.replace(/\s+/g, ' ').trim() ?? '';

describe('inspection visit rules (BC92)', () => {
  it('expects the paper after five working days, holidays skipped, in Flanders only', () => {
    expect(confirmBy('flanders', STOP)).toBe('2027-01-19');
    // 25 December 2026 and 1 January 2027 are Fridays.
    expect(workingDaysAfter('2026-12-24', 5)).toBe('2027-01-04');
    expect(confirmBy('wallonia', STOP)).toBeNull();
    expect(confirmBy('labour', STOP)).toBeNull();
    expect(confirmBy('flanders', { ...STOP, oral: false })).toBeNull();
  });

  it('is overdue the day after the last one', () => {
    expect(dueState(PROOFS, '2027-01-19')).toBe('day');
    expect(dueState(PROOFS, '2027-01-20')).toBe('overdue');
    expect(dueState({ ...PROOFS, atOnce: true, dueOn: null }, '2027-01-20')).toBe('once');
    expect(visitState(VISIT, '2027-01-19')).toBe('open');
    expect(visitState(VISIT, '2027-01-20')).toBe('overdue');
    expect(visitState({ ...VISIT, lines: [], letters: [FINE] }, '2027-03-02')).toBe('open');
    expect(visitState({ ...VISIT, lines: [], letters: [FINE] }, '2027-03-03')).toBe('overdue');
    expect(visitState({ ...VISIT, stop: STOP }, '2027-01-12')).toBe('stopped');
    const fined = { ...VISIT, letters: [FINE] };
    expect(openLetterDay(fined, '2027-03-02')).toBe('2027-03-02');
    expect(openLetterDay(fined, '2027-03-03')).toBeNull();
    const sent = { ...FINE, answeredOn: '2027-02-10' };
    expect(openLetterDay({ ...VISIT, letters: [sent] }, '2027-02-11')).toBeNull();
    expect(visitState({ ...VISIT, lines: [] }, '2027-01-12')).toBe('done');
  });
});

describe('what the page says about a letter and a stop (BC92)', () => {
  const text = (lines: readonly string[]): string => lines.join(' ');

  beforeEach(async () => {
    await TestBed.inject(I18n).loadPages();
  });

  it('no longer asks to pay a decision that was appealed in time', () => {
    const i18n = TestBed.inject(I18n);
    const decision: VisitLetter = {
      ...FINE,
      kind: 'decision',
      defenceBy: null,
      payBy: '2027-04-30',
      appealBy: '2027-04-30',
    };
    expect(text(letterLines(decision, i18n))).toContain('Pay at the latest');
    const appealed = text(
      letterLines({ ...decision, answeredOn: '2027-04-01', payBy: null }, i18n),
    );
    expect(appealed).toContain('it suspends the payment');
    expect(appealed).not.toMatch(/Pay at the latest|knows no last day/);
  });

  it('names the ratification of a Flemish order until it is lifted', () => {
    const i18n = TestBed.inject(I18n);
    const lines = (over: Partial<InspectionVisit>): string =>
      text(stopLines({ ...VISIT, authority: 'flanders', stop: STOP, ...over }, TODAY, i18n));
    expect(lines({})).toContain('ratification within 14 days');
    expect(lines({ authority: 'wallonia' })).not.toContain('ratification');
    expect(lines({ stop: { ...STOP, liftedOn: '2027-01-20' } })).not.toContain('ratification');
  });
});

describe('the pages about inspections (BC92)', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });

  async function open(visits: readonly InspectionVisit[], enabled = true) {
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(InspectionVisitsPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/worksites').flush({
      worksites: [
        { id: 's1', label: 'Harbour (demo)', state: 'active' },
        { id: 's2', label: 'Old depot (demo)', state: 'archived' },
      ],
    });
    await settle(fixture);
    http.expectOne('/api/v1/inspection-visits').flush({ enabled, years: 5, visits });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const press = async (name: string): Promise<void> => {
      const button = [...root.querySelectorAll('button')].find(
        (item) => (item.getAttribute('aria-label') ?? words(item)) === name,
      );
      if (button === undefined) throw new Error(name);
      button.click();
      await settle(fixture);
    };
    const type = async (id: string, value: string, event = 'input'): Promise<void> => {
      const field = root.querySelector<HTMLInputElement>(`#field-${id}`);
      if (field === null) throw new Error(id);
      field.value = value;
      field.dispatchEvent(new Event(event));
      await settle(fixture);
    };
    return { http, fixture, root, press, type };
  }

  it('shows the last day for a defence, which a second letter does not move', async () => {
    const { root } = await open([{ ...VISIT, letters: [FINE] }]);
    const letter = words(root.querySelector('[data-letter]'));
    expect(letter).toMatch(/Defence at the latest .*2.*Mar.*2027.*estimate/);
    expect(letter).toContain('A second letter gives no new period.');
  });

  it('says when nothing came after a spoken order, and lists the shifts still planned', async () => {
    const old = {
      ...VISIT,
      authority: 'flanders' as const,
      stop: { ...STOP, orderedOn: '2026-01-12' },
    };
    const { http, fixture, root, press } = await open([old]);
    const stop = words(root.querySelector('[data-stop]'));
    expect(stop).toMatch(/Nothing recorded by .*ask your adviser/);
    expect(words(root)).not.toMatch(/order (has )?(lapsed|ended)/i);
    const button = [...root.querySelectorAll('button')].find((item) =>
      (item.getAttribute('aria-label') ?? '').startsWith('Shifts still planned there'),
    );
    await press(button?.getAttribute('aria-label') ?? '');
    http.expectOne('/api/v1/inspection-visits/v1/shifts').flush({
      shifts: [1, 2, 3].map((days) => ({
        date: shiftDays(TODAY, days),
        startsAt: '07:30',
        endsAt: '16:00',
        workerName: 'Worker (demo)',
      })),
    });
    await settle(fixture);
    http.expectOne('/api/v1/inspection-visits').flush({ enabled: true, years: 5, visits: [old] });
    await settle(fixture);
    const shifts = root.querySelector('[data-shifts]');
    expect(shifts?.querySelectorAll('li').length).toBe(3);
    expect(words(shifts)).toContain('Flie removes none of them.');
  });

  it('sends a new visit with a point due at once', async () => {
    const { http, fixture, root, press, type } = await open([]);
    const sites = [...root.querySelectorAll('#field-visit-site option')].map(words);
    expect(sites).toEqual(['Choose a site', 'Harbour (demo)']);
    await type('visit-site', 's1', 'change');
    await type('visit-day', '2026-01-12');
    await press('Add a point');
    await type('line-kind-0', 'repair', 'change');
    await type('line-text-0', 'Guard rail (demo)');
    await type('line-when-0', 'once', 'change');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const { request } = http.expectOne('/api/v1/inspection-visits');
    expect(request.method).toBe('POST');
    expect(request.body).toEqual({
      id: expect.any(String) as string,
      worksiteId: 's1',
      visitedOn: '2026-01-12',
      authority: 'labour',
      authorityName: null,
      reference: null,
      lines: [
        {
          id: expect.any(String) as string,
          kind: 'repair',
          ordered: false,
          text: 'Guard rail (demo)',
          atOnce: true,
          dueOn: null,
          doneOn: null,
          place: null,
          itemId: null,
        },
      ],
      letters: [],
      stop: null,
      closedOn: null,
    });
  });

  it('links a point to one snag, and lets the office pick another of the site', async () => {
    const line = { ...PROOFS, place: 'snags' as const, itemId: 'n1' };
    const listed = { ...VISIT, lines: [{ ...line, item: { label: 'Stairs: loose', day: null } }] };
    const { http, fixture, root, press, type } = await open([listed]);
    const link = root.querySelector('[data-lines] a');
    expect(words(link)).toBe('Stairs: loose');
    expect(link?.getAttribute('href')).toBe('/sites/s1#snag-n1');
    const edit = [...root.querySelectorAll('button')].find((item) => words(item) === 'Change');
    await press(edit?.getAttribute('aria-label') ?? '');
    http.expectOne('/api/v1/worksites/s1/snags').flush({
      snags: [{ id: 'n2', location: 'Roof', description: 'Open edge' }],
    });
    await settle(fixture);
    const options = [...root.querySelectorAll('#field-line-item-0 option')].map(words);
    expect(options).toEqual(['Not one in particular', 'Stairs: loose', 'Roof: Open edge']);
    await type('line-item-0', 'n2', 'change');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    const saved = http.expectOne('/api/v1/inspection-visits/v1').request.body as InspectionVisit;
    expect(saved.lines).toEqual([{ ...line, itemId: 'n2' }]);
    // Another kind of proof starts without one.
    await type('line-place-0', 'dossier', 'change');
    expect(root.querySelector('#field-line-item-0')).toBeNull();
  });

  it('keeps what was typed after a refusal, and says why', async () => {
    const { http, fixture, root, press, type } = await open([{ ...VISIT, stop: STOP }]);
    const edit = [...root.querySelectorAll('button')].find((item) => words(item) === 'Change');
    await press(edit?.getAttribute('aria-label') ?? '');
    await type('visit-closed', '2027-01-20');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
    http
      .expectOne('/api/v1/inspection-visits/v1')
      .flush(
        { field: 'closedOn', reason: 'stop-not-lifted' },
        { status: 422, statusText: 'Unprocessable Content' },
      );
    await settle(fixture);
    http
      .expectOne('/api/v1/inspection-visits')
      .flush({ enabled: true, years: 5, visits: [{ ...VISIT, stop: STOP }] });
    await settle(fixture);
    expect(words(root.querySelector('[role="alert"]'))).toContain('First note when the order');
    expect(root.querySelector<HTMLInputElement>('#field-visit-closed')?.value).toBe('2027-01-20');
  });

  it('offers only removing while the choice is off', async () => {
    const { root } = await open([VISIT], false);
    expect(root.querySelector('form')).toBeNull();
    expect([...root.querySelectorAll('[data-visit] button')].map(words)).toEqual(['Remove']);
  });

  it('lets a supervisor say that a repair is done, and shows no card without one', async () => {
    const repair: SiteRepair = {
      visitId: 'v1',
      lineId: 'l2',
      text: 'Guard rail (demo)',
      ordered: true,
      atOnce: true,
      dueOn: null,
      doneOn: null,
      photoIds: ['p1'],
    };
    const path = '/api/v1/worksites/s1/inspection-repairs';
    const uploads: string[] = [];
    let status = 0;
    TestBed.overrideProvider(DEVICE_STORE, {
      useValue: Promise.resolve(new MemoryDeviceStore(true)),
    });
    TestBed.overrideProvider(PHOTO_UPLOADER, {
      useValue: (url: string) => {
        uploads.push(url);
        return Promise.resolve({ status, body: null });
      },
    });
    TestBed.overrideProvider(Session, { useValue: { user: () => ({ id: 'u1' }) } });
    const http = TestBed.inject(HttpTestingController);
    const queue = TestBed.inject(PhotoQueue);
    const image = new Blob(['x'], { type: 'image/jpeg' });
    const waiting = await queue.add(
      '',
      image,
      undefined,
      undefined,
      undefined,
      `${VISIT_PATH}?line=l2`,
    );
    // Another visit's photo stays where it is.
    await queue.add('', image, undefined, undefined, undefined, '/inspection-visits/v2?line=l2');
    if (waiting === 'full') throw new Error('full');
    const fixture = TestBed.createComponent(SiteInspectionRepairs);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('section')).toBeNull();
    await settle(fixture);
    http.expectOne(path).flush({ repairs: [repair] });
    await settle(fixture);
    expect(words(root.querySelector('[data-repair]'))).toContain('Ordered, at once');
    // A photo that found no signal waits, and goes when the phone is online again.
    const sent = `/api/v1${VISIT_PATH}/photos/${waiting.id}?line=l2`;
    expect(uploads).toEqual([sent]);
    expect(root.querySelectorAll('[data-waiting-photo]')).toHaveLength(1);
    status = 201;
    window.dispatchEvent(new Event('online'));
    http.expectOne(path).flush({ repairs: [repair] });
    await settle(fixture);
    http.expectOne(path).flush({ repairs: [{ ...repair, photoIds: ['p1', waiting.id] }] });
    await settle(fixture);
    expect(uploads).toEqual([sent, sent]);
    expect(root.querySelector('[data-waiting-photo]')).toBeNull();
    expect([...root.querySelectorAll('img')].map((one) => one.getAttribute('src'))).toEqual([
      `/api/v1${VISIT_PATH}/photos/p1?line=l2`,
      `/api/v1${VISIT_PATH}/photos/${waiting.id}?line=l2`,
    ]);
    expect(queue.mine().map(({ owner }) => owner)).toEqual(['/inspection-visits/v2?line=l2']);
    root.querySelector<HTMLButtonElement>('.btn-primary')?.click();
    await settle(fixture);
    http.expectOne('/api/v1/inspection-visits/v1/repairs/l2/finish').flush({ doneOn: TODAY });
    await settle(fixture);
    http.expectOne(path).flush({ repairs: [{ ...repair, doneOn: TODAY }] });
    await settle(fixture);
    expect(words(root.querySelector('[data-repair]'))).toContain('done on');
    expect(root.querySelector('[data-repair] button')).toBeNull();
    expect(root.querySelector('[data-repair] input')).toBeNull();
    fixture.destroy();
  });
});
