import { describe, expect, it } from 'vitest';
import {
  readPayment,
  samePayment,
  type PaymentEntry,
} from '../../src/domain/counterparty-payments';

// BC3, ADR 0053 amendment: payments to counterparties recorded by hand. Synthetic values only.
const TODAY = '2026-12-23';
const PAYMENT_ID = '6f1c1d52-0c3e-4a53-9a63-0d6f7d3f1a01';
const body = {
  companyNumber: 'BE 0876.543.270',
  paidOn: '2026-12-22',
  amountCents: 125_050,
  invoiceReference: '  INV   2026-14 ',
};

describe('reading a payment', () => {
  it('normalises the company number and the reference', () => {
    expect(readPayment(body, TODAY)).toEqual({
      ok: true,
      fields: {
        companyNumber: '0876543270',
        paidOn: '2026-12-22',
        amountCents: 125_050,
        invoiceReference: 'INV 2026-14',
        corrects: null,
      },
    });
    expect(readPayment({ ...body, invoiceReference: ' ' }, TODAY)).toMatchObject({
      fields: { invoiceReference: null },
    });
  });

  it.each([
    [{ companyNumber: '' }, 'companyNumber', 'required'],
    [{ companyNumber: '0876543271' }, 'companyNumber', 'company-number'],
    [{ paidOn: '2026-02-30' }, 'paidOn', 'date'],
    [{ paidOn: '2026-12-24' }, 'paidOn', 'future'],
    [{ paidOn: '1999-12-31' }, 'paidOn', 'range'],
    [{ amountCents: 0 }, 'amountCents', 'range'],
    [{ amountCents: 10.5 }, 'amountCents', 'range'],
    [{ amountCents: '100' }, 'amountCents', 'range'],
    [{ amountCents: 10_000_000_001 }, 'amountCents', 'range'],
    [{ invoiceReference: 'x'.repeat(101) }, 'invoiceReference', 'length'],
    [{ corrects: 'x' }, 'corrects', 'payment-id'],
    [{ corrects: { paymentId: PAYMENT_ID, revision: 0 } }, 'corrects', 'revision'],
  ])('refuses %o', (change, field, reason) => {
    expect(readPayment({ ...body, ...change }, TODAY)).toEqual({ ok: false, field, reason });
  });

  it('accepts 0 only in a correction: the payment was not made', () => {
    expect(
      readPayment(
        { ...body, amountCents: 0, corrects: { paymentId: PAYMENT_ID, revision: 1 } },
        TODAY,
      ),
    ).toMatchObject({ ok: true, fields: { amountCents: 0, corrects: { revision: 1 } } });
  });
});

it('recognises a repeated request, and tells a payment from its correction', () => {
  const read = readPayment(body, TODAY);
  if (!read.ok) throw new Error('unreadable');
  const stored: PaymentEntry = {
    id: PAYMENT_ID,
    paymentId: PAYMENT_ID,
    revision: 1,
    companyNumber: '0876543270',
    paidOn: '2026-12-22',
    amountCents: 125_050,
    invoiceReference: 'INV 2026-14',
    check: null,
    recordedBy: 'u',
    recordedByName: 'Alex Admin (demo)',
    recordedAt: '2026-12-23T09:00:00.000Z',
  };
  expect(samePayment(stored, read.fields)).toBe(true);
  expect(samePayment(stored, { ...read.fields, amountCents: 1 })).toBe(false);
  const corrects = { paymentId: PAYMENT_ID, revision: 1 };
  expect(samePayment(stored, { ...read.fields, corrects })).toBe(false);
  expect(samePayment({ ...stored, revision: 2 }, { ...read.fields, corrects })).toBe(true);
});
