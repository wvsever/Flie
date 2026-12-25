import type { InvoiceDetail, InvoiceLine } from '../api/models';
import type { PremiumRecord, PremiumSheet, PremiumSite } from '../pages/premium-rules';

/** An issued invoice with one line per net amount given, for the premium sheet (BC17). */
export function premiumInvoice(...nets: readonly number[]): InvoiceDetail {
  const netCents = nets.reduce((sum, net) => sum + net, 0);
  const taxCents = Math.round(netCents * 0.06);
  return {
    invoice: {
      id: 'i1',
      kind: 'invoice',
      projectId: 'p1',
      creditsInvoiceId: null,
      billToName: 'Example Client (synthetic)',
      billToAddress: '2 Client Road',
      billToVatNumber: null,
      customerReference: null,
      note: null,
      paymentTermDays: 30,
      state: 'issued',
      number: '2026-0007',
      issuedOn: '2026-11-30',
      dueOn: '2026-12-30',
      issuedAt: '2026-11-30T09:00:00Z',
      netCents,
      taxCents,
      grossCents: netCents + taxCents,
      sellerName: 'Example Builders (synthetic)',
      sellerAddress: '1 Example Street',
      sellerVatNumber: 'BE0000000000',
      sellerBankAccount: null,
      archiveUntil: null,
      version: 3,
      createdAt: '2026-11-30T08:00:00Z',
      updatedAt: '2026-11-30T09:00:00Z',
    },
    lines: nets.map((net, index): InvoiceLine => ({
      id: `l${String(index + 1)}`,
      invoiceId: 'i1',
      position: index + 1,
      kind: 'other',
      description: `Work ${String(index + 1)}`,
      quantityThousandths: 1000,
      unit: 'lump-sum',
      unitPriceCents: net,
      netCents: net,
      taxCodeId: 't1',
      taxLabel: '6%',
      taxRateBasisPoints: 600,
      taxNote: null,
      sourceKind: null,
      sourceId: null,
      sourceKey: null,
      sourceQuantity: null,
      sourceRevision: null,
      creditsLineId: null,
      releasedByLineId: null,
      creditedBy: null,
      vat: null,
    })),
    project: {
      id: 'p1',
      label: 'House (synthetic)',
      contractValueCents: null,
      previousProgressCents: 0,
    },
    credited: null,
    creditNotes: [],
    earlierDocuments: [],
    vatBefore: null,
  };
}

/** What the server answers for that invoice: one site in the region given, one photo, no facts. */
export function premiumRecord(region: PremiumSite['region']): PremiumRecord {
  const sheet: PremiumSheet = {
    worksiteId: null,
    applied: null,
    applicantNamed: null,
    worksDoneOn: null,
    lines: {},
    version: 0,
  };
  return {
    sheet,
    sources: {
      sites: [{ id: 's1', label: 'House (synthetic)', address: '3 Site Lane', region }],
      declarations: [{ worksiteId: 's1', reference: '1TESTREF00001', startsOn: '2026-11-01' }],
      orders: [{ id: 'o1', worksiteId: 's1', title: 'Fit the windows', plannedOn: '2026-11-20' }],
      photos: [
        {
          id: 'f1',
          orderId: 'o1',
          worksiteId: 's1',
          orderTitle: 'Fit the windows',
          addedAt: '2026-11-20T14:00:00Z',
        },
      ],
      quoted: {},
    },
    statements: [],
  };
}
