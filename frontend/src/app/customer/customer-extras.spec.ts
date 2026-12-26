import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { CustomerExtra } from '../api/models';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { CustomerExtras } from './customer-extras';

const PATH = '/api/v1/customer/projects/p1/extras';
const EXTRA: CustomerExtra = {
  id: 'r1',
  number: 2,
  title: 'Extra garden wall (demo)',
  state: 'in-review',
  version: 3,
  sentAt: '2026-12-01T09:00:00Z',
  lines: [
    {
      description: 'Lay bricks',
      quantityThousandths: 8000,
      unit: 'hour',
      unitPriceCents: 5000,
      taxLabel: 'Normal',
      taxRateBasisPoints: 2100,
      netCents: 40_000,
    },
  ],
  totals: {
    netCents: 40_000,
    taxCents: 8400,
    grossCents: 48_400,
    byRate: [{ label: 'Normal', rateBasisPoints: 2100, baseCents: 40_000, taxCents: 8400 }],
  },
  answer: null,
  digest: 'd'.repeat(64),
};

describe('CustomerExtras (BC10, BC18, ADR 0163)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<CustomerExtras>;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const click = async (name: string): Promise<void> => {
    must(
      [...root().querySelectorAll('button')].find((each) => each.textContent.trim() === name),
    ).click();
    await settle(fixture);
  };
  const open = async (extras: CustomerExtra[]): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CustomerExtras);
    fixture.componentRef.setInput('projectId', 'p1');
    await settle(fixture);
    http.expectOne(PATH).flush({ extras });
    await settle(fixture);
  };
  afterEach(() => {
    http.verify();
  });

  it('shows nothing without extra work', async () => {
    await open([]);
    expect(root().textContent.trim()).toBe('');
  });

  it('asks twice, then sends the answer with what was shown', async () => {
    await open([EXTRA]);
    expect(root().textContent).toContain('Lay bricks');
    expect(root().textContent).toContain('€484.00');
    await click('Approve…');
    expect(root().textContent).toContain('version 2, for €484.00 including tax');
    await click('Cancel');
    await click('Approve…');
    await click('Yes, I approve');
    const sent = http.expectOne({ method: 'POST', url: '/api/v1/customer/extras/r1/answer' });
    expect(sent.request.body).toEqual({ answer: 'approved', version: 3, digest: EXTRA.digest });
    sent.flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({
      extras: [
        { ...EXTRA, state: 'accepted', answer: { answer: 'approved', answeredOn: '2026-12-03' } },
      ],
    });
    await settle(fixture);
    expect(must(root().querySelector('[data-answer]')).textContent).toContain(
      'You approved this on 3 Dec 2026',
    );
    expect(root().querySelectorAll('button')).toHaveLength(0);
  });

  it('reads the price again when the office changed it meanwhile', async () => {
    await open([EXTRA]);
    await click('Refuse…');
    await click('Yes, I refuse');
    http
      .expectOne('/api/v1/customer/extras/r1/answer')
      .flush(
        { status: 409, reason: 'changed-since-shown' },
        { status: 409, statusText: 'Conflict' },
      );
    await settle(fixture);
    http.expectOne(PATH).flush({ extras: [{ ...EXTRA, version: 4 }] });
    await settle(fixture);
    expect(must(root().querySelector('[role="alert"]')).textContent).toContain(
      'This changed since it was shown',
    );
  });
});
