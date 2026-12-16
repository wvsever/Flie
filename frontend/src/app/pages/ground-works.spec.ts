import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import type { GroundFinding, GroundWorksPage } from '../shared/ground-works';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import GroundWorksPageComponent from './ground-works';

function finding(id: string, fields: Partial<GroundFinding> = {}): GroundFinding {
  return {
    id,
    workOrderId: 'w1',
    installation: 'water',
    situation: 'elsewhere',
    offsetCm: 40,
    damaged: false,
    note: null,
    recordedByName: 'Robin',
    recordedAt: '2026-12-07T08:00:00.000Z',
    toldWhom: null,
    toldAt: null,
    toldByName: null,
    version: 1,
    photos: [],
    ...fields,
  };
}

const PAGE = (fields: Partial<GroundWorksPage> = {}): GroundWorksPage => ({
  workOrder: {
    id: 'w1',
    title: 'Trench for a drain',
    worksiteId: 's1',
    worksiteLabel: 'Harbour Lane 12',
    plannedOn: '2026-12-07',
    state: 'in-progress',
  },
  record: {
    workOrderId: 'w1',
    flagged: true,
    klipReference: '2026-000123',
    requestedOn: '2026-11-20',
    plansReceivedOn: null,
    version: 1,
    updatedByName: 'Alex',
    updatedAt: '2026-11-20T09:00:00.000Z',
  },
  findings: [],
  canEdit: false,
  canReport: false,
  ...fields,
});

describe('GroundWorksPage', () => {
  let fixture: ComponentFixture<GroundWorksPageComponent>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(data: GroundWorksPage | 'offline'): Promise<void> {
    TestBed.configureTestingModule({
      imports: [GroundWorksPageComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(GroundWorksPageComponent);
    fixture.componentRef.setInput('id', 'w1');
    fixture.detectChanges();
    await settle(fixture);
    answer(data);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function answer(data: GroundWorksPage | 'offline'): void {
    const request = http.expectOne('/api/v1/work-orders/w1/ground-works');
    if (data === 'offline') request.error(new ProgressEvent('error'), { status: 0 });
    else request.flush(data);
  }

  it("shows a worker the office's record read-only, with what is not recorded", async () => {
    await render(PAGE({ findings: [finding('a')] }));
    expect(root.querySelector('#gw-reference')).toBeNull();
    expect(root.textContent).toContain('2026-000123');
    expect(root.textContent).toContain('Plans received on');
    expect(root.textContent).toContain('Not recorded');
    expect(root.textContent).toContain('40 cm from where the plans showed it');
    expect(root.textContent).toContain('Nobody recorded as told yet');
    expect(root.textContent).not.toContain('Record whom we told');
  });

  it('offers the office the record form and the report', async () => {
    await render(PAGE({ canEdit: true, canReport: true, findings: [finding('a')] }));
    expect(must(root.querySelector<HTMLInputElement>('#gw-reference')).value).toBe('2026-000123');
    expect(root.textContent).toContain('Record whom we told');
  });

  it('records a finding offline in the outbox and shows it as waiting', async () => {
    await render('offline');
    expect(root.textContent).toContain('No connection');
    const select = must(root.querySelector<HTMLSelectElement>('#gw-installation'));
    select.value = 'gas';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    const forms = root.querySelectorAll<HTMLFormElement>('form');
    must(forms[forms.length - 1]).dispatchEvent(new Event('submit'));
    await settle(fixture);
    // The outbox tries to send once and finds no connection; the page is read again.
    http
      .expectOne((request) => request.method === 'POST')
      .error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    answer('offline');
    await settle(fixture);

    const pending = TestBed.inject(Outbox).pending();
    expect(pending).toHaveLength(1);
    expect(pending[0]?.path).toBe('/work-orders/w1/ground-findings');
    expect(pending[0]?.body).toMatchObject({ installation: 'gas', situation: 'not-on-plan' });
    expect(root.textContent).toContain('Gas pipe');
    expect(root.textContent).toContain('Waiting to send');
  });
});
