import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import AsbestosCheckPage from './asbestos-check';
import {
  textOf,
  withQueuedFinds,
  type AsbestosFind,
  type AsbestosPage,
} from './asbestos-check-rules';
import { QuotationAsbestos } from './quotation-asbestos';

const FIND: AsbestosFind = {
  id: 'f1',
  damaged: true,
  note: 'Grey board behind the boiler',
  recordedByName: 'Robin',
  recordedAt: '2026-01-19T09:00:00.000Z',
  toldWhom: null,
  toldAt: null,
  toldByName: null,
  version: 1,
  photos: [],
  outcome: null,
};

const page = (fields: Partial<AsbestosPage> = {}): AsbestosPage => ({
  enabled: true,
  workOrder: {
    id: 'w1',
    title: 'Replace a flat roof',
    description: 'Strip the old layers',
    worksiteId: 's1',
    worksiteLabel: 'Harbour Lane 12',
    plannedOn: '2026-01-18',
    address: 'Harbour Lane 12, 9000 Example',
    region: 'flanders',
  },
  record: null,
  finds: [],
  canEdit: true,
  canReport: true,
  ...fields,
});

describe('asbestos check rules', () => {
  it('shows a waiting find once, and not when the server has it', () => {
    const action = {
      id: 'a1',
      path: '/work-orders/w1/asbestos-finds',
      body: { id: 'f2', damaged: false, note: null },
      state: 'pending' as const,
      capturedAt: '2026-01-19T09:05:00.000Z',
    };
    const queued = [action, { ...action, id: 'a2', body: { id: 'f1' } }] as never;
    expect(withQueuedFinds([FIND], queued, 'Kim').map((f) => [f.id, f.waiting])).toEqual([
      ['f1', false],
      ['f2', true],
    ]);
  });

  it('leaves empty lines out of a text', () => {
    expect(textOf(['One', null, ' ', 'Two'])).toBe('One\nTwo');
  });
});

describe('AsbestosCheckPage', () => {
  let fixture: ComponentFixture<AsbestosCheckPage>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => root().textContent.replace(/\s+/g, ' ');

  async function open(data: AsbestosPage): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: DEVICE_STORE, useValue: new MemoryDeviceStore() },
      ],
    });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(AsbestosCheckPage);
    fixture.componentRef.setInput('id', 'w1');
    await settle(fixture);
    http.expectOne('/api/v1/work-orders/w1/asbestos').flush(data);
    await settle(fixture);
  }

  const button = (label: string): HTMLButtonElement =>
    must([...root().querySelectorAll('button')].find((b) => b.textContent.trim() === label));

  it('saves the answer with its day and prepares the request to the customer', async () => {
    await open(page());
    expect(root().querySelector('pre')?.textContent).toContain('Harbour Lane 12, 9000 Example');
    expect(root().querySelector('pre')?.textContent).toContain('Strip the old layers');
    must(root().querySelector<HTMLInputElement>('input[value="identified"]')).click();
    await settle(fixture);
    const reference = must(root().querySelector<HTMLInputElement>('#as-reference'));
    reference.value = 'LAB-42';
    reference.dispatchEvent(new Event('input'));
    button('Save').click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/work-orders/w1/asbestos' });
    expect(request.request.body).toMatchObject({
      version: 0,
      answer: 'identified',
      reference: 'LAB-42',
    });
    request.flush({});
  });

  it('gives the crew the answer and the steps, without the office’s forms', async () => {
    await open(page({ canEdit: false, canReport: false, finds: [FIND] }));
    expect(text()).toContain('Not looked at yet');
    expect(text()).toContain('Tell the customer at once.');
    expect(text()).toContain('Grey board behind the boiler');
    expect(root().querySelector('flie-asbestos-follow-up')).toBeNull();
    expect(root().querySelector('flie-asbestos-text')).toBeNull();
    expect(text().toLowerCase()).not.toContain('asbestos-free');
  });

  it('records the analysis and who decided to resume', async () => {
    await open(page({ finds: [FIND] }));
    const field = (id: string, value: string, type = 'input'): void => {
      const element = must(root().querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`));
      element.value = value;
      element.dispatchEvent(new Event(type));
    };
    field('as-result-f1', 'not-in-sample', 'change');
    await settle(fixture);
    expect(button('Save analysis and restart').disabled).toBe(true);
    field('as-result-on-f1', '2026-01-20');
    field('as-restart-f1', '2026-01-21');
    await settle(fixture);
    expect(button('Save analysis and restart').disabled).toBe(true);
    field('as-restart-by-f1', 'Site management');
    await settle(fixture);
    button('Save analysis and restart').click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/ground-findings/f1/asbestos-outcome');
    expect(request.request.body).toEqual({
      version: 0,
      result: 'not-in-sample',
      resultOn: '2026-01-20',
      resultReference: null,
      restartOn: '2026-01-21',
      restartBy: 'Site management',
    });
    request.flush({});
  });

  it('says only that the question is off when the company switched it off', async () => {
    await open(page({ enabled: false }));
    expect(text()).toContain('The asbestos question is off.');
    expect(root().querySelector('form')).toBeNull();
  });
});

describe('QuotationAsbestos', () => {
  async function shown(region: string, asbestosCheck: boolean): Promise<string> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    await TestBed.inject(I18n).loadPages();
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(QuotationAsbestos);
    fixture.componentRef.setInput('projectId', 'p1');
    await settle(fixture);
    http.expectOne('/api/v1/company-choices').flush({ asbestosCheck });
    if (asbestosCheck) {
      await settle(fixture);
      http.expectOne('/api/v1/worksites').flush({ worksites: [{ projectId: 'p1', region }] });
    }
    await settle(fixture);
    return (fixture.nativeElement as HTMLElement).textContent;
  }

  it('shows the two bans for a Flemish site', async () => {
    expect(await shown('flanders', true)).toContain('art. 33/1');
  });
  it('shows nothing in Wallonia', async () => {
    expect(await shown('wallonia', true)).not.toContain('art.');
  });
  it('shows nothing while the choice is off', async () => {
    expect(await shown('flanders', false)).not.toContain('art.');
  });
});
