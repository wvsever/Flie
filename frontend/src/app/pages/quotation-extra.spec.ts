import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { QuotationExtraCard } from './quotation-extra';

const PATH = '/api/v1/quotations/q1/extra';
const customers = [{ id: 'c1', displayName: 'Dana Homeowner (demo)' }];
const answer = {
  revisionId: 'r1',
  answer: 'approved',
  way: 'account',
  customerName: 'Dana Homeowner (demo)',
  answeredOn: '2026-12-03',
  reference: null,
};

describe('QuotationExtraCard (BC10, BC18, ADR 0163)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<QuotationExtraCard>;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => root().textContent.replace(/\s+/g, ' ');
  const button = (name: string): HTMLButtonElement =>
    must([...root().querySelectorAll('button')].find((each) => each.textContent.trim() === name));
  const type = (id: string, value: string): void => {
    const field = must(root().querySelector<HTMLInputElement>(`#field-${id}`));
    field.value = value;
    field.dispatchEvent(new Event('input'));
    field.dispatchEvent(new Event('change'));
  };
  const open = async (page: object, state = 'in-review'): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(QuotationExtraCard);
    fixture.componentRef.setInput('quotationId', 'q1');
    fixture.componentRef.setInput('shown', { id: 'r1', number: 2, state, version: 4 });
    fixture.componentRef.setInput('grossCents', 121_000);
    await settle(fixture);
    http.expectOne(PATH).flush(page);
    await settle(fixture);
  };
  afterEach(() => {
    http.verify();
  });

  it('marks a quotation as extra work and names the customer who may answer', async () => {
    await open({ extra: null, customers, answers: [] });
    button('This is extra work').click();
    const mark = http.expectOne({ method: 'PUT', url: PATH });
    expect(mark.request.body).toEqual({ customerId: null, version: 0 });
    mark.flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({ extra: { customerId: null, version: 1 }, customers, answers: [] });
    await settle(fixture);
    expect(text()).toContain('no customer sees it in Flie');
    type('extra-customer', 'c1');
    await settle(fixture);
    button('Save').click();
    const save = http.expectOne({ method: 'PUT', url: PATH });
    expect(save.request.body).toEqual({ customerId: 'c1', version: 1 });
    save.flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({ extra: { customerId: 'c1', version: 2 }, customers, answers: [] });
    await settle(fixture);
    expect(text()).toContain('Waiting for an answer from Dana Homeowner (demo).');
  });

  it('shows the customer’s own answer, which the office cannot overwrite or unmark', async () => {
    await open(
      { extra: { customerId: 'c1', version: 1 }, customers, answers: [answer] },
      'accepted',
    );
    expect(must(root().querySelector('[data-extra-answer]')).textContent).toContain(
      'approved version 2 for €1,210.00 including tax, in the customer area on 3 Dec 2026',
    );
    expect(root().querySelector('#field-extra-day')).toBeNull();
    expect(text()).not.toContain('This is not extra work');
  });

  it('records an approval on paper at the version shown and tells the page', async () => {
    await open({ extra: { customerId: null, version: 1 }, customers: [], answers: [] }, 'accepted');
    expect(root().querySelector('[data-extra-missing]')).not.toBeNull();
    let answered = 0;
    fixture.componentInstance.answered.subscribe(() => (answered += 1));
    type('extra-day', '2026-12-04');
    type('extra-reference', 'Binder 4 (demo)');
    button('Record the approval').click();
    const sent = http.expectOne({ method: 'PUT', url: '/api/v1/quotation-revisions/r1/approval' });
    expect(sent.request.body).toEqual({
      version: 4,
      answeredOn: '2026-12-04',
      reference: 'Binder 4 (demo)',
    });
    sent.flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({
      extra: { customerId: null, version: 1 },
      customers: [],
      answers: [
        {
          ...answer,
          way: 'paper',
          customerName: null,
          answeredOn: '2026-12-04',
          reference: 'Binder 4 (demo)',
        },
      ],
    });
    await settle(fixture);
    expect(answered).toBe(1);
    expect(text()).toContain('approved on paper on 4 Dec 2026');
    expect(text()).toContain('Binder 4 (demo)');
    expect(button('Correct the approval')).toBeDefined();
  });

  it('names the prevention measure it orders more of (BC59)', async () => {
    await open({
      extra: { customerId: null, measureLineId: 'l1', version: 1 },
      customers,
      answers: [],
      measure: {
        lineId: 'l1',
        description: 'Edge protection',
        quotationId: 'q0',
        title: 'Roof (synthetic)',
      },
      ordered: [],
    });
    const measure = must(root().querySelector('[data-extra-measure]'));
    expect(measure.textContent).toContain('“Edge protection”');
    expect(measure.querySelector('a')?.getAttribute('href')).toBe('/quotations/q0');
  });
});
