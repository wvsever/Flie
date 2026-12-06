import type { Worker } from '../api/models';
import {
  compliance,
  DAY,
  document,
  evaluation,
  shift,
  site,
  worker,
  worksite,
} from '../testing/ready-check';
import { readyCheck, readyCounts, type ReadyInputs } from './ready-check-rules';

const inputs = (over: Partial<ReadyInputs> = {}): ReadyInputs => ({
  date: DAY,
  shifts: [shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane')],
  workers: [worker('w1', 'Ana (synthetic)', 'domestic')],
  documents: [],
  worksites: [worksite('s1', 'Harbour Lane')],
  compliance: compliance([site('s1', 'Harbour Lane', 'd1')]),
  ...over,
});

describe('readyCheck', () => {
  it('lists a planned worker and site with nothing to report as ready', () => {
    const check = readyCheck(inputs());
    expect(check.items).toEqual([]);
    expect(check.readyWorkers).toEqual(['Ana (synthetic)']);
    expect(check.readySites).toEqual(['Harbour Lane']);
  });

  it('reads only the chosen day and names each worker and site once', () => {
    const check = readyCheck(
      inputs({
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w2', 'Ben (synthetic)', 's2', 'Mill Road', '2026-12-05'),
        ],
      }),
    );
    expect(check.readyWorkers).toEqual(['Ana (synthetic)']);
    expect(check.readySites).toEqual(['Harbour Lane']);
  });

  it('reports a worker with no engagement that day, or deactivated, as a gap and nothing else', () => {
    const ended: Worker = worker('w1', 'Ana (synthetic)', 'unknown');
    const check = readyCheck(
      inputs({
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w2', 'Ben (synthetic)', 's1', 'Harbour Lane'),
        ],
        workers: [
          {
            ...ended,
            engagements: ended.engagements.map((engagement) => ({
              ...engagement,
              endsOn: '2026-12-03',
            })),
          },
          worker('w2', 'Ben (synthetic)', 'domestic', { active: false }),
        ],
      }),
    );
    expect(check.items.map((item) => [item.id, item.kind, item.code])).toEqual([
      ['w1', 'gap', 'no-engagement'],
      ['w2', 'gap', 'no-engagement'],
    ]);
  });

  it('treats an unknown posting as unknown, and a posted worker without Limosa or A1 as a question', () => {
    const check = readyCheck(
      inputs({
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w2', 'Piotr (synthetic)', 's1', 'Harbour Lane'),
        ],
        workers: [
          worker('w1', 'Ana (synthetic)', 'unknown'),
          worker('w2', 'Piotr (synthetic)', 'posted'),
        ],
        documents: [document({ workerId: 'w2', kind: 'a1', validUntil: '2027-03-01' })],
      }),
    );
    expect(check.items).toEqual([
      {
        subject: 'worker',
        id: 'w1',
        name: 'Ana (synthetic)',
        kind: 'unknown',
        code: 'posting-unknown',
      },
      {
        subject: 'worker',
        id: 'w2',
        name: 'Piotr (synthetic)',
        kind: 'unknown',
        code: 'limosa-missing',
        ownCompany: false,
      },
    ]);
    expect(check.readyWorkers).toEqual([]);
  });

  it('lists a missing Limosa and a missing A1 as two questions, and marks the company as employer', () => {
    const own: Worker = worker('w2', 'Piotr (synthetic)', 'posted');
    const check = readyCheck(
      inputs({
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w2', 'Piotr (synthetic)', 's1', 'Harbour Lane'),
        ],
        workers: [
          worker('w1', 'Ana (synthetic)', 'posted'),
          {
            ...own,
            engagements: own.engagements.map((engagement) => ({
              ...engagement,
              ownCompany: true,
            })),
          },
        ],
        // A Limosa reference that ended the day before does not count; an A1 never clears Limosa.
        documents: [
          document({ workerId: 'w1', kind: 'limosa', validUntil: '2026-12-03' }),
          document({ workerId: 'w2', kind: 'a1' }),
        ],
      }),
    );
    expect(check.items.map((item) => [item.id, item.code, item.ownCompany, item.kinds])).toEqual([
      ['w1', 'limosa-missing', false, undefined],
      ['w1', 'posted-without', undefined, ['a1']],
      ['w2', 'limosa-missing', true, undefined],
    ]);
    expect(check.items.every((item) => item.kind === 'unknown')).toBe(true);
    expect(readyCounts(check)).toEqual({ gaps: 0, unknowns: 3 });
  });

  it('asks nothing about Limosa once a current reference is recorded, or when exempt', () => {
    const check = readyCheck(
      inputs({
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w2', 'Piotr (synthetic)', 's1', 'Harbour Lane'),
        ],
        workers: [
          worker('w1', 'Ana (synthetic)', 'posted'),
          worker('w2', 'Piotr (synthetic)', 'exempt'),
        ],
        documents: [
          document({ workerId: 'w1', kind: 'limosa', validFrom: '2026-12-01' }),
          document({ workerId: 'w1', kind: 'a1' }),
        ],
      }),
    );
    expect(check.items).toEqual([]);
    expect(check.readyWorkers).toEqual(['Ana (synthetic)', 'Piotr (synthetic)']);
  });

  it('asks nothing about the posting of the company’s own employees, even when recorded as unknown', () => {
    const own: Worker = worker('w1', 'Ana (synthetic)', 'unknown');
    const check = readyCheck(
      inputs({
        workers: [
          {
            ...own,
            engagements: own.engagements.map((engagement) => ({
              ...engagement,
              ownCompany: true,
            })),
          },
        ],
      }),
    );
    expect(check.items).toEqual([]);
    expect(check.readyWorkers).toEqual(['Ana (synthetic)']);
  });

  it('leaves an unknown that comes from the installation to the Obligations page', () => {
    const check = readyCheck(
      inputs({
        compliance: compliance([
          site('s1', 'Harbour Lane', 'd1', [
            evaluation({
              state: 'unknown',
              reason: 'rule-not-validated',
              nextAction: 'ask-adviser',
            }),
            evaluation({
              obligation: 'attendance-ciao-construction',
              state: 'unknown',
              reason: 'start-date-unknown',
              nextAction: 'configure-ciao-start',
            }),
          ]),
        ]),
      }),
    );
    expect(check.items).toEqual([]);
    expect(check.readySites).toEqual(['Harbour Lane']);
  });

  it('reports a qualification that ended before the day, unless a later one of the same name is current', () => {
    const check = readyCheck(
      inputs({
        documents: [
          document({
            workerId: 'w1',
            kind: 'qualification',
            label: 'VCA',
            validUntil: '2026-11-30',
          }),
          document({
            workerId: 'w1',
            kind: 'qualification',
            label: 'Scaffold',
            validUntil: '2026-06-30',
          }),
          document({
            workerId: 'w1',
            kind: 'qualification',
            label: 'scaffold',
            validFrom: '2026-07-01',
          }),
        ],
      }),
    );
    expect(check.items).toEqual([
      {
        subject: 'worker',
        id: 'w1',
        name: 'Ana (synthetic)',
        kind: 'gap',
        code: 'qualification-ended',
        label: 'VCA',
        endedOn: '2026-11-30',
      },
    ]);
  });

  it('reports a site without a declaration, or closed, as a gap', () => {
    const check = readyCheck(
      inputs({
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w1', 'Ana (synthetic)', 's2', 'Mill Road'),
        ],
        compliance: compliance([
          site('s1', 'Harbour Lane', null, [
            evaluation({
              state: 'unknown',
              reason: 'declaration-unknown',
              nextAction: 'record-declaration',
            }),
          ]),
        ]),
      }),
    );
    expect(check.items.map((item) => [item.id, item.kind, item.code])).toEqual([
      ['s1', 'gap', 'no-declaration'],
      ['s2', 'gap', 'site-closed'],
    ]);
    expect(check.readySites).toEqual([]);
  });

  it('expects no declaration where the declaration of works is not applicable (ADR 0042)', () => {
    const below = (attendance: 'not-applicable' | 'unknown') =>
      readyCheck(
        inputs({
          compliance: compliance([
            site('s1', 'Harbour Lane', null, [
              evaluation({
                obligation: 'declaration-of-works',
                ruleVersion: 2,
                state: 'not-applicable',
                reason: 'below-threshold',
              }),
              attendance === 'unknown'
                ? evaluation({
                    state: 'unknown',
                    reason: 'declaration-unknown',
                    nextAction: 'record-declaration',
                  })
                : evaluation({}),
            ]),
          ]),
        }),
      );
    expect(below('not-applicable').items).toEqual([]);
    expect(below('not-applicable').readySites).toEqual(['Harbour Lane']);
    // An attendance rule that still needs the declaration is passed on, not hidden.
    expect(below('unknown').items.map((item) => [item.kind, item.code])).toEqual([
      ['unknown', 'obligation-unknown'],
    ]);
    // A required or unknown declaration of works without a recorded declaration stays a gap.
    for (const state of ['required', 'unknown'] as const) {
      const check = readyCheck(
        inputs({
          compliance: compliance([
            site('s1', 'Harbour Lane', null, [
              evaluation({
                obligation: 'declaration-of-works',
                ruleVersion: 2,
                state,
                reason: state === 'required' ? 'threshold-reached' : 'contract-value-unknown',
              }),
            ]),
          ]),
        }),
      );
      expect(check.items.map((item) => item.code)).toEqual(['no-declaration']);
    }
  });

  it('reports a required CIaO registration on a site without its official link as a gap', () => {
    const ciao = [
      evaluation({
        obligation: 'attendance-ciao-construction',
        state: 'required',
        reason: 'threshold-reached',
        nextAction: 'register-arrival-departure',
      }),
    ];
    const without = readyCheck(
      inputs({ compliance: compliance([site('s1', 'Harbour Lane', 'd1', ciao)]) }),
    );
    expect(without.items.map((item) => item.code)).toEqual(['no-ciao-link']);
    const linked = readyCheck(
      inputs({
        worksites: [
          worksite('s1', 'Harbour Lane', {
            officialAttendanceUrl: 'https://ciao.example.invalid/s1',
          }),
        ],
        compliance: compliance([site('s1', 'Harbour Lane', 'd1', ciao)]),
      }),
    );
    expect(linked.items).toEqual([]);
  });

  it('passes the catalogue’s own unknowns on once per reason, except the declaration of works', () => {
    const check = readyCheck(
      inputs({
        compliance: compliance([
          site('s1', 'Harbour Lane', 'd1', [
            evaluation({ state: 'unknown', reason: 'region-unknown', nextAction: 'record-region' }),
            evaluation({
              obligation: 'attendance-ciao-construction',
              state: 'unknown',
              reason: 'region-unknown',
              nextAction: 'record-region',
            }),
            evaluation({
              obligation: 'declaration-of-works',
              state: 'unknown',
              reason: 'rule-not-validated',
            }),
            evaluation({ state: 'unknown', reason: 'activity-unknown' }),
            evaluation({ party: 'person-on-site', state: 'unknown', reason: 'start-date-unknown' }),
          ]),
        ]),
      }),
    );
    expect(check.items).toEqual([
      {
        subject: 'site',
        id: 's1',
        name: 'Harbour Lane',
        kind: 'unknown',
        code: 'obligation-unknown',
        reason: 'region-unknown',
        action: 'record-region',
      },
    ]);
  });

  it('puts gaps before unknowns', () => {
    const check = readyCheck(
      inputs({
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w2', 'Ben (synthetic)', 's2', 'Mill Road'),
        ],
        workers: [
          worker('w1', 'Ana (synthetic)', 'unknown'),
          worker('w2', 'Ben (synthetic)', 'domestic'),
        ],
        worksites: [worksite('s1', 'Harbour Lane'), worksite('s2', 'Mill Road')],
        compliance: compliance([site('s1', 'Harbour Lane', 'd1'), site('s2', 'Mill Road', null)]),
      }),
    );
    expect(check.items.map((item) => [item.kind, item.code])).toEqual([
      ['gap', 'no-declaration'],
      ['unknown', 'posting-unknown'],
    ]);
    expect(check.readyWorkers).toEqual(['Ben (synthetic)']);
    expect(check.readySites).toEqual(['Harbour Lane']);
  });
});

// ADR 0039, amendment of 5 December 2026: basic safety training in a worker's first month on a
// construction site is due, not a gap; after it, the company's own requirement is a gap again.
describe('readyCheck and the first month', () => {
  const safety = (firstDay: string): ReadyInputs['safety'] => ({
    qualifications: [],
    requirements: [{ worksiteId: 's1', kinds: ['basic-safety'], version: 1 }],
    temporaryMobile: [{ worksiteId: 's1', answer: 'yes' }],
    firstSiteDays: [{ workerId: 'w1', firstDay }],
  });

  it('lists no gap within the month and a gap after it', () => {
    const within = readyCheck(inputs({ safety: safety(DAY) }));
    expect(within.items).toEqual([]);
    expect(within.readyWorkers).toEqual(['Ana (synthetic)']);
    const after = readyCheck(inputs({ safety: safety('2026-01-02') }));
    expect(after.items.map((item) => [item.code, item.lacks])).toEqual([
      ['safety-missing', [{ kind: 'basic-safety', why: 'none', on: null }]],
    ]);
  });
});
