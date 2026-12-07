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
import { A1_POSTING_MONTHS, readyCheck, readyCounts, type ReadyInputs } from './ready-check-rules';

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

// BC28, ADR 0048: an own worker planned on a site outside Belgium without a Belgian A1.
describe('readyCheck for sites outside Belgium', () => {
  const own = (id: string, ownCompany = true): ReadyInputs['workers'][number] => ({
    id,
    active: true,
    engagements: [{ startsOn: '2026-01-01', endsOn: null, postingStatus: 'domestic', ownCompany }],
  });
  const abroad = (over: Partial<ReadyInputs> = {}): ReadyInputs =>
    inputs({
      shifts: [
        shift('w1', 'Ana (synthetic)', 's1', 'Breda works'),
        shift('w2', 'Ben (synthetic)', 's1', 'Breda works'),
      ],
      workers: [own('w1'), own('w2')],
      worksites: [worksite('s1', 'Breda works', { country: 'NL', region: null })],
      // No declaration recorded: a Belgian rule, so no gap for a site abroad.
      compliance: compliance([site('s1', 'Breda works', null)]),
      documents: [
        document({ workerId: 'w1', kind: 'a1', issuingCountry: 'BE', validUntil: '2027-06-30' }),
      ],
      ...over,
    });

  it('asks one question for the own worker without a Belgian A1 valid that day, and none for the site', () => {
    const check = readyCheck(abroad());
    expect(check.items).toEqual([
      expect.objectContaining({ id: 'w2', kind: 'unknown', code: 'a1-abroad', country: 'NL' }),
    ]);
    expect(readyCounts(check)).toEqual({ gaps: 0, unknowns: 1 });
    expect(check.readyWorkers).toEqual(['Ana (synthetic)']);
    expect(check.readySites).toEqual(['Breda works']);
    expect(check.abroadSites).toEqual(['Breda works']);
  });

  it('clears once a Belgian A1 valid that day is recorded', () => {
    const check = readyCheck(
      abroad({
        documents: [
          document({ workerId: 'w1', kind: 'a1', issuingCountry: 'BE' }),
          document({ workerId: 'w2', kind: 'a1', issuingCountry: 'BE', validFrom: DAY }),
        ],
      }),
    );
    expect(check.items).toEqual([]);
  });

  it('does not count an ended A1, one issued by another country, or one without an issuer', () => {
    const check = readyCheck(
      abroad({
        shifts: [shift('w1', 'Ana (synthetic)', 's1', 'Breda works')],
        documents: [
          document({ workerId: 'w1', kind: 'a1', issuingCountry: 'BE', validUntil: '2026-12-03' }),
          document({ workerId: 'w1', kind: 'a1', issuingCountry: 'NL' }),
          document({ workerId: 'w1', kind: 'a1', issuingCountry: null }),
        ],
      }),
    );
    expect(check.items.map((item) => item.code)).toEqual(['a1-abroad']);
  });

  it('asks nothing about other employers’ workers, sites in Belgium, or an issuer it cannot read', () => {
    expect(readyCheck(abroad({ workers: [own('w1'), own('w2', false)] })).items).toEqual([]);
    const home = readyCheck(
      abroad({
        worksites: [worksite('s1', 'Breda works')],
        compliance: compliance([site('s1', 'Breda works', 'd1')]),
      }),
    );
    expect(home.items).toEqual([]);
    expect(home.abroadSites).toEqual([]);
    // A supervisor's answer carries no issuer: a recorded A1 cannot be judged, so nothing is said.
    const supervisor = readyCheck(
      abroad({
        documents: [
          { workerId: 'w1', kind: 'a1', label: null, validFrom: '2026-01-01', validUntil: null },
          { workerId: 'w2', kind: 'a1', label: null, validFrom: '2026-01-01', validUntil: null },
        ],
      }),
    );
    expect(supervisor.items).toEqual([]);
  });

  // ADR 0048 amendment of 7 December 2026: the Limosa and posting questions are about work in
  // Belgium, so a worker planned that day only abroad raises none of them.
  it('raises no posting or Limosa question for a worker planned only abroad that day', () => {
    const posted: ReadyInputs['workers'][number] = {
      id: 'w2',
      active: true,
      engagements: [{ startsOn: '2026-01-01', endsOn: null, postingStatus: 'posted' }],
    };
    const unknown: ReadyInputs['workers'][number] = {
      id: 'w1',
      active: true,
      engagements: [{ startsOn: '2026-01-01', endsOn: null, postingStatus: 'unknown' }],
    };
    const away = readyCheck(abroad({ workers: [unknown, posted], documents: [] }));
    expect(away.items).toEqual([]);
    // The same people also planned on a site in Belgium that day are asked as before.
    const both = readyCheck(
      abroad({
        workers: [unknown, posted],
        documents: [],
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Breda works'),
          shift('w2', 'Ben (synthetic)', 's1', 'Breda works'),
          shift('w1', 'Ana (synthetic)', 's2', 'Harbour Lane'),
          shift('w2', 'Ben (synthetic)', 's2', 'Harbour Lane'),
        ],
        worksites: [
          worksite('s1', 'Breda works', { country: 'NL', region: null }),
          worksite('s2', 'Harbour Lane'),
        ],
        compliance: compliance([site('s1', 'Breda works', null), site('s2', 'Harbour Lane', 'd1')]),
      }),
    );
    expect(both.items.map((item) => [item.id, item.code])).toEqual([
      ['w1', 'posting-unknown'],
      ['w2', 'limosa-missing'],
      ['w2', 'posted-without'],
    ]);
  });

  it('counts per own worker and country the months with a day planned or worked there', () => {
    const check = readyCheck(
      abroad({
        abroad: {
          from: '2025-01-01',
          days: [
            { workerId: 'w1', country: 'NL', date: '2025-03-10', source: 'worked' },
            { workerId: 'w1', country: 'NL', date: '2025-03-11', source: 'planned' },
            { workerId: 'w1', country: 'NL', date: DAY, source: 'planned' },
            { workerId: 'w1', country: 'NL', date: '2027-02-01', source: 'planned' },
            // Another country, another worker and a day before the window are not counted here.
            { workerId: 'w1', country: 'DE', date: '2025-05-05', source: 'worked' },
            { workerId: 'w2', country: 'NL', date: '2025-06-02', source: 'worked' },
            { workerId: 'w1', country: 'NL', date: '2024-12-31', source: 'worked' },
          ],
        },
        workers: [own('w1'), own('w2'), own('w3', false)],
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Breda works'),
          shift('w2', 'Ben (synthetic)', 's1', 'Breda works'),
          shift('w3', 'Cas (synthetic)', 's1', 'Breda works'),
        ],
      }),
    );
    expect(check.abroadMonths).toEqual([
      {
        workerId: 'w1',
        name: 'Ana (synthetic)',
        country: 'NL',
        from: '2025-01-01',
        months: ['2025-03', DAY.slice(0, 7), '2027-02'],
        ahead: 1,
      },
      {
        workerId: 'w2',
        name: 'Ben (synthetic)',
        country: 'NL',
        from: '2025-01-01',
        months: ['2025-06'],
        ahead: 0,
      },
    ]);
    // The limit is the 24 months of art. 12, never the Limosa declaration's.
    expect(A1_POSTING_MONTHS).toBe(24);
    // Without the days (a supervisor's answer), nothing is counted.
    expect(readyCheck(abroad()).abroadMonths).toBeUndefined();
  });
});

// BC23, ADR 0046 amendment of 7 December 2026: the site page's advice, as gaps on the day.
describe('readyCheck and prior notice and coordination', () => {
  /** The ticket's roof site: a fall risk for 8 days, two contractors, below 500 m². */
  const roof = {
    worksiteId: 's1',
    startsOn: DAY,
    surface: 'under-500',
    annexV: false,
    riskActivities: ['burial-sinking-falling'],
    workingDays: 8,
    peakWorkers: 4,
    manDays: null,
    contractors: 2,
    noticeSentOn: null,
    coordinatorAppointedOn: null,
  } as const;

  it('reports a prior notice and a coordinator that appear needed and are not recorded', () => {
    // Started earlier, or with no start recorded: the site is planned, so works are under way.
    for (const startsOn of ['2026-11-20', null])
      expect(
        readyCheck(inputs({ coordination: [{ ...roof, startsOn }] })).items.map((i) => i.code),
      ).toEqual(['prior-notice-missing', 'coordinator-missing']);
    const check = readyCheck(inputs({ coordination: [roof] }));
    expect(check.items).toEqual([
      {
        subject: 'site',
        id: 's1',
        name: 'Harbour Lane',
        kind: 'gap',
        code: 'prior-notice-missing',
      },
      {
        subject: 'site',
        id: 's1',
        name: 'Harbour Lane',
        kind: 'gap',
        code: 'coordinator-missing',
        appointer: 'execution-management',
      },
    ]);
    expect(check.readySites).toEqual([]);
  });

  it('clears each once it is recorded', () => {
    const check = readyCheck(
      inputs({
        coordination: [
          { ...roof, noticeSentOn: '2026-11-18', coordinatorAppointedOn: '2026-11-30' },
        ],
      }),
    );
    expect(check.items).toEqual([]);
    expect(check.readySites).toEqual(['Harbour Lane']);
  });

  it('gives nothing where the advice is unknown or not indicated, or nothing was recorded', () => {
    for (const coordination of [
      [],
      [{ ...roof, riskActivities: null, contractors: null }],
      [{ ...roof, riskActivities: [], contractors: 1 }],
      [{ ...roof, worksiteId: 's2' }],
      // A recorded start after the day: the site page shows the days still ahead.
      [{ ...roof, startsOn: '2026-12-05' }],
    ])
      expect(readyCheck(inputs({ coordination })).items).toEqual([]);
  });

  it('says nothing for a site outside Belgium', () => {
    const check = readyCheck(
      inputs({
        worksites: [worksite('s1', 'Breda works', { country: 'NL', region: null })],
        compliance: compliance([site('s1', 'Breda works', null)]),
        coordination: [roof],
      }),
    );
    expect(check.items.filter((item) => item.subject === 'site')).toEqual([]);
  });
});
