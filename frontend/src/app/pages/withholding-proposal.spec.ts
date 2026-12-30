import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { PaymentDrafts } from '../shared/payment-draft';
import { InvoicePrefills, partOf } from '../shared/payment-prefill';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { WithholdingProposal } from './withholding-proposal';

describe('WithholdingProposal (BC34, ADR 0073)', () => {
  let fixture: ComponentFixture<WithholdingProposal>;
  let root: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    fixture = TestBed.createComponent(WithholdingProposal);
    fixture.componentRef.setInput('companyNumber', '0417497106');
    fixture.componentRef.setInput('companyName', 'Facades Example (synthetic)');
    fixture.componentRef.setInput('paymentDay', '2026-12-23');
    fixture.componentRef.setInput('checkedAt', '2026-12-23T08:00:00.000Z');
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  });

  const field = (id: string): HTMLInputElement => {
    const found = root.querySelector<HTMLInputElement>(`#${id}`);
    if (found === null) throw new Error(`no #${id}`);
    return found;
  };
  const fill = async (id: string, value: string): Promise<void> => {
    const target = field(id);
    target.value = value;
    target.dispatchEvent(new Event(id === 'proposal-kind' ? 'change' : 'input'));
    await settle(fixture);
  };
  const tick = async (index: number): Promise<void> => {
    root.querySelectorAll<HTMLInputElement>('input[type=checkbox]')[index]?.click();
    await settle(fixture);
  };
  const text = (selector: string): string =>
    root.querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';

  it('asks for what is missing, then proposes an amount with its rate and source', async () => {
    expect(text('[data-refusal]')).toContain('Fill in the invoice');
    await fill('proposal-invoice', '1000');
    await fill('proposal-payment', '1000');
    expect(text('[data-refusal]')).toBe('Tick what the service shows.');
    await tick(0);
    expect(field('confirm-rsz').value).toBe('350.00');
    expect(text('[data-line="rsz"]')).toContain('35% without VAT. Act of 27 June 1969, art. 30bis');
    // Below 7,143 euro no certificate is asked.
    expect(root.querySelector('#certificate-debt-rsz')).toBeNull();
  });

  it('ticks the debts RSZ’s service shows, only for a payment today', async () => {
    fixture.componentRef.setInput('service', 'mock');
    fixture.componentRef.setInput('paymentDay', shiftDays(localToday('Europe/Brussels'), -1));
    await settle(fixture);
    expect(root.querySelector('flie-withholding-consult')).toBeNull();
    fixture.componentRef.setInput('paymentDay', localToday('Europe/Brussels'));
    await settle(fixture);
    const press = async (label: string): Promise<void> => {
      [...root.querySelectorAll('button')]
        .find((button) => button.textContent.trim() === label)
        ?.click();
      await settle(fixture);
    };
    await press('Ask the service');
    TestBed.inject(HttpTestingController)
      .expectOne('/api/v1/withholding-consultations')
      .flush({
        mode: 'mock',
        companyNumber: '0417497106',
        consultedAt: new Date().toISOString(),
        outcome: 'read',
        status: {
          reference: null,
          social: { situation: 'obligation', percentage: 50, validUntil: null },
          tax: { situation: 'no-obligation', percentage: 0, validUntil: null },
        },
      });
    await settle(fixture);
    const ticked = (): boolean[] =>
      [...root.querySelectorAll<HTMLInputElement>('input[type=checkbox]')].map(
        (box) => box.checked,
      );
    expect(ticked()).toEqual([false, false, false]);
    await press('Tick these debts');
    expect(ticked()).toEqual([true, false, true]);
  });

  it('starts with the amounts of the supplier’s document the office came from', async () => {
    TestBed.inject(InvoicePrefills).put({
      companyNumber: '0417497106',
      kind: 'invoice',
      number: 'SYNTH-9',
      netCents: 100_000,
      vatCents: 21_000,
    });
    const opened = TestBed.createComponent(WithholdingProposal);
    opened.componentRef.setInput('companyNumber', '0417497106');
    opened.componentRef.setInput('companyName', 'Facades Example (synthetic)');
    opened.componentRef.setInput('paymentDay', '2026-12-23');
    opened.componentRef.setInput('checkedAt', '2026-12-23T08:00:00.000Z');
    await settle(opened);
    const page = opened.nativeElement as HTMLElement;
    expect(
      ['reference', 'invoice', 'payment', 'vat'].map(
        (id) => page.querySelector<HTMLInputElement>(`#proposal-${id}`)?.value,
      ),
    ).toEqual(['SYNTH-9', '1000.00', '1000.00', '210.00']);
    expect(page.querySelector('[data-start]')).toBeNull();
    opened.destroy();
  });

  it('starts with what is still to pay of a partly settled invoice', async () => {
    const start = async (payCents: number | null, vatCents = 0) => {
      TestBed.inject(InvoicePrefills).put({
        companyNumber: '0417497106',
        kind: 'invoice',
        number: 'SYNTH-9',
        netCents: 100_000,
        vatCents,
        payCents,
      });
      const opened = TestBed.createComponent(WithholdingProposal);
      opened.componentRef.setInput('companyNumber', '0417497106');
      opened.componentRef.setInput('companyName', 'Facades Example (synthetic)');
      opened.componentRef.setInput('paymentDay', '2026-12-23');
      opened.componentRef.setInput('checkedAt', '2026-12-23T08:00:00.000Z');
      await settle(opened);
      const page = opened.nativeElement as HTMLElement;
      const found = [
        ...['invoice', 'payment', 'vat'].map(
          (id) => page.querySelector<HTMLInputElement>(`#proposal-${id}`)?.value,
        ),
        page.querySelector('[data-start]')?.textContent.trim(),
      ];
      opened.destroy();
      return found;
    };
    expect(await start(100_000)).toEqual(['1000.00', '1000.00', '0.00', undefined]);
    // The whole invoice still decides about the certificate; only the payment is smaller.
    expect(await start(40_000)).toEqual([
      '1000.00',
      '400.00',
      '0.00',
      expect.stringContaining('Only €400.00 with VAT is to be paid now'),
    ]);
    expect(await start(60_500, 21_000)).toEqual([
      '1000.00',
      '500.00',
      '105.00',
      expect.stringContaining('same proportion'),
    ]);
    expect(await start(0)).toEqual([
      '1000.00',
      '0.00',
      '0.00',
      'Nothing is open on this invoice any more.',
    ]);
    expect(await start(null)).toEqual([
      '1000.00',
      '1000.00',
      '0.00',
      expect.stringContaining('could not read'),
    ]);
  });

  it('divides an odd amount without losing a cent', () => {
    const document = { companyNumber: '', kind: 'invoice', number: '' } as const;
    const part = partOf({ ...document, netCents: 33_333, vatCents: 7_000, payCents: 10_001 });
    expect(part.netCents + part.vatCents).toBe(10_001);
    expect(part.netCents).toBe(8_265);
  });

  it('takes the confirmed amounts to the payments page, but not for a later day', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    await fill('proposal-invoice', '1000');
    await fill('proposal-payment', '1000');
    await tick(0);
    const button = (): HTMLButtonElement | undefined =>
      [...root.querySelectorAll('button')].find((b) =>
        b.textContent.includes('Record this payment'),
      );
    button()?.click();
    expect(navigate).toHaveBeenCalledWith(['/withholding-checks/payments'], {
      queryParams: { number: '0417497106' },
    });
    expect(TestBed.inject(PaymentDrafts).take()).toMatchObject({
      companyNumber: '0417497106',
      paidOn: '2026-12-23',
      amountCents: 65_000,
      withheld: { rszCents: 35_000, taxCents: 0, rsvzCents: 0 },
    });
    fixture.componentRef.setInput('paymentDay', '2999-01-01');
    await settle(fixture);
    expect(button()).toBeUndefined();
  });

  it('keeps a changed amount until the payment changes, and refuses more than the payment', async () => {
    await fill('proposal-invoice', '1000');
    await fill('proposal-payment', '1000');
    await fill('proposal-vat', '210');
    await tick(0);
    await fill('confirm-rsz', '300');
    expect(text('[data-rest]')).toContain('Withheld: €300.00. Left for the company: €910.00');
    await fill('confirm-rsz', '1000.01');
    expect(root.querySelector('[data-rest]')).toBeNull();
    expect(root.querySelector('button')).toBeNull();
    await fill('proposal-payment', '500');
    expect(field('confirm-rsz').value).toBe('175.00');
  });

  it('names what was already withheld since the certificate, and subtracts nothing', async () => {
    const paid = (
      paymentId: string,
      revision: number,
      paidOn: string,
      taxCents: number | null,
    ) => ({
      id: `${paymentId}-${String(revision)}`,
      paymentId,
      revision,
      companyNumber: '0417497106',
      paidOn,
      amountCents: 100_000,
      invoiceReference: null,
      withheld: taxCents === null ? null : { rszCents: 0, taxCents, rsvzCents: 0 },
      check: null,
      recordedBy: 'u1',
      recordedByName: 'Alex (synthetic)',
      recordedAt: `${paidOn}T09:00:00.000Z`,
    });
    const http = TestBed.inject(HttpTestingController);
    const url = '/api/v1/counterparty-payments?companyNumber=0417497106';
    http.expectNone(url);
    await fill('proposal-invoice', '8000');
    await fill('proposal-payment', '4000');
    await tick(1);
    http.expectOne(url).flush({
      companies: [],
      entries: [
        // Before the certificate, corrected, without a record of withholding, and after this payment.
        paid('a', 1, '2026-12-19', 5_000),
        paid('b', 1, '2026-12-21', 9_000),
        paid('b', 2, '2026-12-21', 7_000),
        paid('c', 1, '2026-12-22', null),
        paid('d', 1, '2026-12-23', 1_000),
        paid('e', 1, '2026-12-24', 2_000),
      ],
      truncated: false,
      years: 7,
    });
    await settle(fixture);
    await fill('certificate-debt-tax', '120');
    expect(root.querySelector('[data-already]')).toBeNull();
    await fill('certificate-day-tax', '2026-12-20');
    expect(text('[data-already="tax"]')).toContain('has €80.00 recorded as withheld');
    expect(field('confirm-tax').value).toBe('120.00');
    // Another company starts again, without the first one's payments.
    fixture.componentRef.setInput('companyNumber', '0403170701');
    await settle(fixture);
    expect(root.querySelector('[data-already]')).toBeNull();
    http.verify();
  });

  it('says when it could not read the earlier payments, and still proposes', async () => {
    await fill('proposal-invoice', '8000');
    await fill('proposal-payment', '8000');
    await tick(1);
    TestBed.inject(HttpTestingController)
      .expectOne((request) => request.url.startsWith('/api/v1/counterparty-payments'))
      .flush(null, { status: 503, statusText: 'Unavailable' });
    await settle(fixture);
    expect(root.textContent).toContain('could not read what was withheld');
    expect(field('confirm-tax').value).toBe('1200.00');
  });

  it('limits the amount to a valid certificate from 7,143 euro', async () => {
    await fill('proposal-invoice', '10000');
    await fill('proposal-payment', '10000');
    await tick(1);
    await fill('certificate-debt-tax', '120');
    await fill('certificate-day-tax', '2026-12-20');
    expect(field('confirm-tax').value).toBe('120.00');
    expect(text('[data-line="tax"]')).toContain('Limited to the debt on the certificate.');
  });

  it('proposes nothing for an advance, and starts empty for another company', async () => {
    await fill('proposal-invoice', '1000');
    await fill('proposal-payment', '1000');
    await tick(0);
    await fill('proposal-kind', 'advance');
    expect(text('[data-refusal]')).toContain('an advance appears to fall under that');
    expect(root.querySelector('[data-line]')).toBeNull();
    fixture.componentRef.setInput('companyNumber', '0876543270');
    await settle(fixture);
    expect(field('proposal-payment').value).toBe('');
    expect(root.querySelector<HTMLInputElement>('input[type=checkbox]')?.checked).toBe(false);
  });
});
