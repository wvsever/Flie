import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { CustomerHandoverPage } from '../api/models';
import type { DossierLine } from '../pages/handover-rules';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { CustomerHandover } from './customer-handover';

const PATH = '/api/v1/customer/projects/p1/handover';
const sand = (detail: string): DossierLine => ({
  section: 'materials',
  key: 'sand|tonne',
  name: 'Sand',
  state: 'tonne',
  detail,
});
const HANDOVER: NonNullable<CustomerHandoverPage['handover']> = {
  id: 'h2',
  number: 2,
  sharedAt: '2026-12-03T10:00:00Z',
  sections: ['materials'],
  lines: [sand('1.5')],
  receivedAt: null,
};

describe('CustomerHandover (BC40, BC18, ADR 0164)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<CustomerHandover>;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const open = async (page: CustomerHandoverPage): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CustomerHandover);
    fixture.componentRef.setInput('projectId', 'p1');
    await settle(fixture);
    http.expectOne(PATH).flush(page);
    await settle(fixture);
  };
  afterEach(() => {
    http.verify();
  });

  it('shows nothing until the office shares a file', async () => {
    await open({ handover: null, previous: null });
    expect(root().textContent.trim()).toBe('');
  });

  it('shows the parts and what changed, and records the receipt without accepting works', async () => {
    await open({ handover: HANDOVER, previous: { number: 1, lines: [sand('1')] } });
    const text = root().textContent.replace(/\s+/g, ' ');
    expect(text).toContain('Handover file, version 2 of 3 Dec 2026');
    expect(text).toContain('Changed since version 1: 1');
    expect(text).toContain('Before: 1 t. Now: 1.5 t');
    expect(text).toContain('You do not accept the works with it');
    must(
      [...root().querySelectorAll('button')].find((each) =>
        each.textContent.includes('I have received this file'),
      ),
    ).click();
    http.expectOne({ method: 'POST', url: '/api/v1/customer/handovers/h2/received' }).flush({});
    await settle(fixture);
    http
      .expectOne(PATH)
      .flush({ handover: { ...HANDOVER, receivedAt: '2026-12-04T08:00:00Z' }, previous: null });
    await settle(fixture);
    expect(must(root().querySelector('[data-received]')).textContent).toContain('4 Dec 2026');
    expect(root().textContent).not.toContain('I have received this file');
  });
});
