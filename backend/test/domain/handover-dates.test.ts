import { describe, expect, it } from 'vitest';
import {
  nextDay,
  visitAdvice,
  type MaintenanceContract,
} from '../../../frontend/src/app/pages/contract-rules';
import {
  heldTasks,
  PARTS,
  type HeldAmount,
  type Release,
} from '../../../frontend/src/app/pages/held-rules';
import { contractDaysDue, heldNeedsLook } from '../../src/domain/handover-dates';
import { addDays } from '../../src/domain/timesheets';

// The weekly e-mail counts on the server what the Overview names from the browser's rules (BC68,
// BC76, ADR 0137): these compare the two, so a rule changed on one side only fails here.
const TODAY = '2027-06-14';
const HELD: HeldAmount = {
  id: 'h',
  version: 1,
  projectId: 'p',
  projectLabel: 'Synthetic project',
  side: 'ours',
  party: 'Synthetic buyer',
  form: 'deposit',
  amountCents: 1_000,
  rule: 'breyne',
  condition: null,
  reference: null,
  heldOn: null,
  endsOn: null,
  invoiceId: null,
  supplierInvoiceId: null,
  invoiceNumber: null,
  provisionalOn: null,
  finalOn: null,
  releases: [],
};
const CONTRACT: MaintenanceContract = {
  id: 'c',
  version: 1,
  worksiteId: 's',
  siteLabel: 'Synthetic site',
  siteAddress: null,
  label: 'Synthetic contract',
  reference: null,
  customer: null,
  customerKind: null,
  startsOn: '2026-01-31',
  endsOn: null,
  renewalMonths: null,
  objectBy: null,
  noticeMonths: null,
  remindedOn: null,
  endedOn: null,
  billingMonths: null,
  priceCents: null,
  visitMonths: null,
  invoices: [],
  visits: [],
};

describe('work handed over, in the weekly office e-mail', () => {
  it('counts an amount held back when the Overview has something to say about it', () => {
    const release = (
      part: Release['part'],
      amountCents: number,
      askedAgo: number,
      released: boolean,
    ): Release => ({
      id: `${part}-${String(amountCents)}`,
      heldId: 'h',
      part,
      amountCents,
      askedOn: addDays(TODAY, -askedAgo),
      releasedOn: released ? addDays(TODAY, -1) : null,
    });
    const lists: Release[][] = [[]];
    for (const part of PARTS)
      for (const cents of [500, 1_000])
        for (const ago of [14, 15, 16])
          for (const released of [true, false]) {
            const one = release(part, cents, ago, released);
            lists.push([one], [one, release('final', 500, 30, released)]);
          }
    const seen = new Set<boolean>();
    for (const rule of ['breyne', 'contract'] as const)
      for (const amountCents of [1, 1_000])
        for (const [provisionalOn, finalOn] of [
          [null, null],
          ['2026-06-01', null],
          ['2026-06-01', '2027-06-02'],
          [null, '2027-06-02'],
        ] as const)
          for (const endsOn of [null, -1, 60, 61])
            for (const releases of amountCents === 1 ? [[]] : lists) {
              const held: HeldAmount = {
                ...HELD,
                rule,
                amountCents,
                provisionalOn,
                finalOn,
                endsOn: endsOn === null ? null : addDays(TODAY, endsOn),
                releases,
              };
              const named = heldTasks(held, TODAY).length > 0;
              seen.add(named);
              if (heldNeedsLook(held, TODAY) !== named)
                expect.unreachable(`${JSON.stringify(held)} is ${named ? '' : 'not '}named`);
            }
    expect(seen.size).toBe(2);
  });

  it('counts the days of a maintenance contract the Overview names', () => {
    const until = addDays(TODAY, 45);
    const seen = new Set<number>();
    const day = (ahead: number | null) => (ahead === null ? null : addDays(TODAY, ahead));
    for (const customerKind of ['consumer', 'business', null] as const)
      for (const startsOn of ['2026-01-31', '2027-06-01', '2026-11-30'])
        for (const endsOn of [null, -1, 10, 45, 46, 90])
          for (const renewalMonths of endsOn === null ? [null] : [null, 12])
            for (const objectBy of renewalMonths === null ? [null] : [null, -5, 0, 10, 60, 61])
              for (const remindedOn of objectBy === null ? [null] : [null, -3])
                for (const visitMonths of [null, 6, 12])
                  for (const visits of [[], [-200], [-140], [-200, 5], [0]])
                    for (const endedOn of [null, -2]) {
                      const contract: MaintenanceContract = {
                        ...CONTRACT,
                        customerKind,
                        startsOn,
                        endsOn: day(endsOn),
                        renewalMonths,
                        objectBy: day(objectBy),
                        remindedOn: day(remindedOn),
                        visitMonths,
                        endedOn: day(endedOn),
                        visits: visits.map((ahead) => ({
                          shiftId: 'x',
                          date: addDays(TODAY, ahead),
                          startsAt: '08:00',
                          endsAt: '10:00',
                          workerId: 'w',
                          workerName: 'Synthetic',
                        })),
                      };
                      // As `handover-reminder.ts` names them.
                      const next = renewalMonths === null ? null : nextDay(contract, TODAY);
                      const visit = visitAdvice(contract, TODAY);
                      const named =
                        (next !== null && next.on <= until ? 1 : 0) +
                        (visit?.kind === 'due' && visit.on <= until ? 1 : 0);
                      seen.add(named);
                      const lastVisitOn = contract.visits.at(-1)?.date ?? null;
                      if (contractDaysDue({ ...contract, lastVisitOn }, TODAY) !== named)
                        expect.unreachable(`${JSON.stringify(contract)} is named ${String(named)}`);
                    }
    expect([...seen].sort()).toEqual([0, 1, 2]);
  });
});
