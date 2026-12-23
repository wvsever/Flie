/**
 * A stand-in for RSZ's BillRetainment, for tests and local development only (BC34, ADR 0081). It
 * answers with invented statuses in the published contract's shape and sends nothing anywhere.
 * The company number's last digit chooses the status, so each can be shown.
 */
import { BillRetainmentProvider } from '../billretainment/billretainment-provider';

const VALID_UNTIL = { nonRetainmentExpirationDate: '2027-01-28T00:00:00.000Z' };
const NONE = { situation: 'noObligation', ...VALID_UNTIL };
const GREY = { situation: 'notInDomain', ...VALID_UNTIL };

function item(companyNumber: string): unknown {
  const last = Number(companyNumber.slice(-1));
  const [social, tax] =
    last >= 7
      ? [
          { situation: 'obligation', socialWithholdingPercentage: 35 },
          { situation: 'obligation', fiscalWithholdingPercentage: 15, attestId: 1 },
        ]
      : last >= 5
        ? [
            { ...GREY, socialWithholdingPercentage: 0 },
            { ...GREY, fiscalWithholdingPercentage: 0 },
          ]
        : [
            { ...NONE, socialWithholdingPercentage: 0 },
            { ...NONE, fiscalWithholdingPercentage: 0 },
          ];
  return {
    enterpriseIdentifiers: { enterpriseNumber: companyNumber },
    retainmentCheckReference: 'SYNTHCHECK001',
    socialSection: social,
    fiscalSection: tax,
  };
}

export function mockBillRetainment(): BillRetainmentProvider {
  return new BillRetainmentProvider({
    environment: 'simulation',
    mode: 'mock',
    accessToken: () => Promise.resolve('mock'),
    fetch: (_input, init) => {
      const body = JSON.parse(typeof init?.body === 'string' ? init.body : '{}') as {
        enterpriseIdentifiers?: string[];
      };
      const items = (body.enterpriseIdentifiers ?? []).map(item);
      return Promise.resolve(Response.json({ total: items.length, items }));
    },
  });
}
