import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { WeekCorrections } from './week-corrections';

const STOP = {
  id: '00000000-0000-4000-8000-000000000002',
  type: 'stop',
  occurredAt: '2026-06-05T19:47:00.000Z',
  worksiteId: null,
  origin: 'recorded',
};
const START = {
  id: '00000000-0000-4000-8000-000000000001',
  type: 'start',
  occurredAt: '2026-06-03T05:00:00.000Z',
  worksiteId: null,
  origin: 'recorded',
};
const ADDED = { ...STOP, id: '00000000-0000-4000-8000-000000000003', origin: 'added' };
const SITES = [
  { id: 's-harbour', label: 'Harbour Lane 12' },
  { id: 's-yard', label: 'Harbour Lane yard' },
];

/** A datetime-local value in the browser's time zone. */
function local(iso: string): string {
  const date = new Date(iso);
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${String(date.getFullYear())}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

describe('WeekCorrections: changing an entry (T4)', () => {
  let fixture: ComponentFixture<WeekCorrections>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(entries: readonly object[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WeekCorrections);
    fixture.componentRef.setInput('workerId', 'w-robin');
    fixture.componentRef.setInput('week', '2026-06-01');
    fixture.detectChanges();
    await settle(fixture);
    http
      .expectOne('/api/v1/timesheets/entries?workerId=w-robin&week=2026-06-01')
      .flush({ entries, voided: [] });
    http.expectOne('/api/v1/site-labels').flush({ sites: SITES });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function buttons(text: string): HTMLButtonElement[] {
    return [...root.querySelectorAll('button')].filter((b) => b.textContent.trim() === text);
  }

  async function type(selector: string, value: string): Promise<void> {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
    await settle(fixture);
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('offers Change time on recorded entries only', async () => {
    await render([STOP, ADDED]);
    expect(buttons('Change time')).toHaveLength(1);
    expect(buttons('Void')).toHaveLength(2);
  });

  it('sends one replace correction with the new time and the reason', async () => {
    await render([STOP]);
    buttons('Change time')[0]?.click();
    await settle(fixture);
    const when = root.querySelector<HTMLInputElement>(
      'input[type="datetime-local"][id$="-change-when"]',
    );
    expect(new Date(when?.value ?? '').toISOString()).toBe(STOP.occurredAt);
    const save = buttons('Save change')[0];
    // Nothing changed yet, and no reason: nothing to send.
    expect(save?.disabled).toBe(true);
    await type('[id$="-change-when"]', local('2026-06-05T12:04:00.000Z'));
    await type('[id$="-change-reason"]', 'Stop tapped late');
    expect(save?.disabled).toBe(false);
    save?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: '/api/v1/timesheets/corrections' });
    expect(request.request.body).toMatchObject({
      workerId: 'w-robin',
      kind: 'replace',
      targetEventId: STOP.id,
      occurredAt: '2026-06-05T12:04:00.000Z',
      reason: 'Stop tapped late',
    });
    expect(request.request.body).not.toHaveProperty('worksiteId');
    request.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/timesheets/entries?workerId=w-robin&week=2026-06-01').flush({
      entries: [{ ...STOP, id: 'new', occurredAt: '2026-06-05T12:04:00.000Z', origin: 'added' }],
      voided: [STOP],
    });
    await settle(fixture);
    expect(buttons('Save change')).toHaveLength(0);
    // The recorded stop stays visible, marked as no longer counting.
    const voided = root.querySelector('ul.voided');
    expect(voided?.textContent).toContain('no longer counts');
    expect(voided?.querySelectorAll('button')).toHaveLength(0);
  });

  it('sets the site of a start without a site, without moving its time', async () => {
    await render([START]);
    buttons('Change time')[0]?.click();
    await settle(fixture);
    await type('[id$="-change-site"]', 's-harbour');
    await type('[id$="-change-reason"]', 'Planned at Harbour Lane');
    buttons('Save change')[0]?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/timesheets/corrections');
    expect(request.request.body).toMatchObject({
      kind: 'replace',
      targetEventId: START.id,
      worksiteId: 's-harbour',
    });
    expect(request.request.body).not.toHaveProperty('occurredAt');
  });

  it('keeps the form open and shows the refusal when the server refuses', async () => {
    await render([STOP]);
    buttons('Change time')[0]?.click();
    await settle(fixture);
    await type('[id$="-change-when"]', local('2026-06-08T06:00:00.000Z'));
    await type('[id$="-change-reason"]', 'Wrong day');
    buttons('Save change')[0]?.click();
    await settle(fixture);
    http
      .expectOne('/api/v1/timesheets/corrections')
      .flush(
        { status: 409, reason: 'inconsistent-timeline' },
        { status: 409, statusText: 'Conflict' },
      );
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(buttons('Save change')).toHaveLength(1);
  });
});
