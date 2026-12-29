import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { QuotationLine, RevisionView } from '../shared/quotations';
import { NOTHING_RECORDED } from '../testing/contract-checks';
import { settle } from '../testing/settle';
import type { ContractRecord } from './contract-check-rules';
import type { HeldPrice } from './quotation-holds';
import { QuotationMail } from './quotation-mail';

// BC69, ADR 0190: the quotation itself by e-mail; synthetic values.
const REVISION = '66666666-6666-4666-8666-666666666666';
const line = {
  id: '99999999-9999-4999-8999-999999999999',
  kind: 'labour',
  description: 'Tiling (synthetic)',
  quantityThousandths: 2500,
  unit: 'hour',
  unitPriceCents: 4000,
  unitCostCents: 3111,
  netCents: 10000,
  taxLabel: 'Company rate',
  taxRateBasisPoints: 2100,
} as unknown as QuotationLine;
const revision = (patch: Partial<RevisionView> = {}): RevisionView =>
  ({
    id: REVISION,
    title: 'Bathroom (synthetic)',
    state: 'in-review',
    lines: [line],
    computed: {
      netCents: 10000,
      taxCents: 2100,
      grossCents: 12100,
      costCents: 7778,
      marginCents: 2222,
    },
    ...patch,
  }) as unknown as RevisionView;
const contract: ContractRecord = { checks: NOTHING_RECORDED, insurance: null, seller: null };

describe('QuotationMail (BC69)', () => {
  let fixture: ComponentFixture<QuotationMail>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const button = (name: string): HTMLButtonElement | undefined =>
    [...root().querySelectorAll('button')].find((each) => each.textContent.trim() === name);

  const show = async (shown: RevisionView, held: HeldPrice | null): Promise<void> => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(QuotationMail);
    fixture.componentRef.setInput('revision', shown);
    fixture.componentRef.setInput('project', 'Harbour Lane (synthetic)');
    fixture.componentRef.setInput('held', held);
    fixture.componentRef.setInput('contract', contract);
    await settle(fixture);
  };
  const open = async (enabled = true): Promise<void> => {
    button('E-mail to the customer')?.click();
    await settle(fixture);
    http.expectOne(`/api/v1/letter-mails?kind=quotation&subjectId=${REVISION}`).flush({
      enabled,
      from: 'office@example.invalid',
      suggested: 'ann@example.invalid',
      mails: [],
    });
    await settle(fixture);
  };
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('writes the lines, totals and last day, never the cost, and asks nothing before a press', async () => {
    await show(revision(), { revisionId: REVISION, validUntil: '2099-01-31' });
    await open();
    button('Send by e-mail')?.click();
    await settle(fixture);
    const text = (
      root().querySelector<HTMLTextAreaElement>('#quotation-text')?.value ?? ''
    ).replace(/\u00a0/g, ' ');
    expect(text).toContain(
      '- Tiling (synthetic): 2.5 hours × €40.00 = €100.00, Company rate (21%)',
    );
    expect(text).toContain('Total including tax: €121.00');
    expect(text).toContain('The price holds up to and including');
    expect(text).not.toMatch(/31\.11|77\.78|22\.22/);
  });

  it('waits for the day of the shown version', async () => {
    await show(revision(), { revisionId: 'another', validUntil: null });
    expect(button('E-mail to the customer')).toBeUndefined();
  });

  it('offers no letter once the price no longer holds, or when it does not fit whole', async () => {
    await show(revision(), { revisionId: REVISION, validUntil: '2020-01-31' });
    await open();
    expect(root().querySelector('[data-mail-stop]')?.textContent).toContain('has passed');
    expect(button('Send by e-mail')).toBeUndefined();
    fixture.componentRef.setInput('held', { revisionId: REVISION, validUntil: null });
    await settle(fixture);
    expect(button('Send by e-mail')).toBeDefined();
    fixture.componentRef.setInput(
      'revision',
      revision({ lines: Array.from({ length: 200 }, () => line) }),
    );
    await settle(fixture);
    expect(root().querySelector('[data-mail-stop]')?.textContent).toContain('too long');
    expect(button('Send by e-mail')).toBeUndefined();
  });

  it('only lists earlier e-mails of an accepted version, and says how to switch it on', async () => {
    await show(revision({ state: 'accepted' }), { revisionId: REVISION, validUntil: null });
    await open();
    expect(button('Send by e-mail')).toBeUndefined();
    button('E-mail to the customer')?.click();
    await settle(fixture);
    await open(false);
    expect(root().textContent).toContain('an administrator first switches on');
  });
});
