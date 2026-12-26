import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { SiteSafetyRecords, type SiteSafetyRecord } from './site-safety-records';

const TODAY = localToday('Europe/Brussels');
const PATH = '/api/v1/worksites/s1/safety-records';
const ROOF: SiteSafetyRecord = {
  id: 'r1',
  kind: 'risk-assessment',
  subject: 'Work on the flat roof',
  reference: 'SYNTH-RA-1',
  doneOn: '2026-01-12',
  reviewOn: '2026-02-01',
  recordedAt: '2026-01-14T09:00:00.000Z',
};
const TALK: SiteSafetyRecord = {
  id: 't1',
  kind: 'toolbox-talk',
  subject: 'Ladders',
  reference: null,
  doneOn: '2026-01-13',
  reviewOn: null,
  recordedAt: '2026-01-13T07:00:00.000Z',
};

describe('SiteSafetyRecords', () => {
  let fixture: ComponentFixture<SiteSafetyRecords>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(canManage: boolean, records: SiteSafetyRecord[], active = true) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    TestBed.inject(Session).user.set({
      id: 'u1',
      displayName: 'Sam (demo)',
      role: canManage ? 'admin' : 'supervisor',
    });
    fixture = TestBed.createComponent(SiteSafetyRecords);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('canManage', canManage);
    fixture.componentRef.setInput('siteActive', active);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(PATH).flush({ records });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }
  function type(selector: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }
  const submit = () => root.querySelector('form')?.dispatchEvent(new Event('submit'));
  const text = (): string => root.textContent.replace(/\s+/g, ' ');

  afterEach(() => {
    fixture.destroy();
  });

  it('shows the lines, a review day that has come and when a late line was recorded', async () => {
    await render(false, [TALK, ROOF], false);
    expect(text()).toContain('Work on the flat roof Due for review');
    expect(text()).toContain(
      'made on 12 Jan 2026 · look at it again on 1 Feb 2026 · reference SYNTH-RA-1 · recorded on 14 Jan 2026',
    );
    const talk = [...root.querySelectorAll('li')].find((li) => li.textContent.includes('Ladders'));
    expect(talk?.textContent).toContain('held on 13 Jan 2026');
    expect(talk?.textContent).not.toContain('recorded on');
    // Archived: nothing to add, and a supervisor removes nothing.
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelectorAll('button')).toHaveLength(0);
  });

  it('no longer asks to review an assessment that a later one of its subject replaced', async () => {
    const later = { ...ROOF, id: 'r2', subject: ' work on the flat ROOF', doneOn: '2026-02-02' };
    await render(false, [ROOF, { ...later, reviewOn: null }], false);
    expect(text()).not.toContain('Due for review');
  });

  it('lets a supervisor record a talk of the last days, and sends the same id on a retry', async () => {
    await render(false, []);
    expect(text()).toContain('None recorded for this site.');
    expect(root.querySelector('#safety-record-kind')).toBeNull();
    expect(root.querySelector('#safety-record-review')).toBeNull();
    const day = root.querySelector<HTMLInputElement>('#safety-record-day');
    expect([day?.min, day?.max]).toEqual([shiftDays(TODAY, -6), TODAY]);
    type('#safety-record-subject', ' Ladders ');
    await settle(fixture);
    submit();
    await settle(fixture);
    const first = http.expectOne({ method: 'POST', url: PATH });
    const { id } = first.request.body as { id: string };
    expect(first.request.body).toEqual({
      id,
      kind: 'toolbox-talk',
      subject: 'Ladders',
      reference: null,
      doneOn: TODAY,
      reviewOn: null,
    });
    first.flush(
      { status: 422, field: 'doneOn', reason: 'not-supervised' },
      { status: 422, statusText: 'x' },
    );
    await settle(fixture);
    expect(text()).toContain('You did not supervise this site on that day.');
    submit();
    await settle(fixture);
    const again = http.expectOne({ method: 'POST', url: PATH });
    expect((again.request.body as { id: string }).id).toBe(id);
    again.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(PATH).flush({ records: [TALK] });
    await settle(fixture);
    expect(text()).toContain('Recorded.');
    expect(text()).toContain('Ladders');
  });

  it('keeps a talk on the phone without a signal, and sends it once there is one', async () => {
    await render(false, [TALK]);
    type('#safety-record-subject', 'Trenches');
    await settle(fixture);
    submit();
    await settle(fixture);
    const lost = http.expectOne({ method: 'POST', url: PATH });
    const { id } = lost.request.body as { id: string };
    lost.error(new ProgressEvent('error'));
    await settle(fixture);
    http.expectOne({ method: 'GET', url: PATH }).error(new ProgressEvent('error'));
    await settle(fixture);
    const line = () =>
      [...root.querySelectorAll('li')].find((li) => li.textContent.includes('Trenches'))
        ?.textContent;
    expect(text()).toContain('Kept on this phone.');
    expect(line()).toContain('waiting to be sent');
    expect(line()).not.toContain('recorded on');
    expect(text()).toContain('Ladders');

    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    const again = http.expectOne({ method: 'POST', url: PATH });
    expect((again.request.body as { id: string }).id).toBe(id);
    // The seven days have passed meanwhile: it stays visible with the reason until thrown away.
    again.flush(
      { status: 422, field: 'doneOn', reason: 'diary-window' },
      { status: 422, statusText: 'x' },
    );
    await settle(fixture);
    http.expectOne({ method: 'GET', url: PATH }).flush({ records: [TALK] });
    await settle(fixture);
    expect(root.querySelector('[data-refused]')?.textContent).toContain(
      'Trenches was not recorded',
    );
    root.querySelector<HTMLButtonElement>('[data-refused] button')?.click();
    await settle(fixture);
    expect(root.querySelector('[data-refused]')).toBeNull();
    expect(TestBed.inject(Outbox).actions()).toEqual([]);
  });

  it('lets an administrator record an assessment with a review day, and remove one', async () => {
    await render(true, [ROOF]);
    type('#safety-record-subject', 'Stairs');
    type('#safety-record-day', '2026-03-02');
    type('#safety-record-review', '2026-09-01');
    type('#safety-record-reference', 'SYNTH-RA-2');
    await settle(fixture);
    submit();
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: PATH });
    expect(request.request.body).toMatchObject({
      kind: 'risk-assessment',
      doneOn: '2026-03-02',
      reviewOn: '2026-09-01',
      reference: 'SYNTH-RA-2',
    });
    request.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(PATH).flush({ records: [ROOF] });
    await settle(fixture);
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    root.querySelector<HTMLButtonElement>('button[aria-label^="Remove"]')?.click();
    http.expectOne({ method: 'DELETE', url: '/api/v1/site-safety-records/r1' }).flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({ records: [] });
    await settle(fixture);
    expect(text()).toContain('Removed.');
  });
});
