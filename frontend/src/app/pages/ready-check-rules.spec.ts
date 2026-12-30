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
import { shiftDays } from '../shared/today';
import { confirmStartBy } from './ground-works-notes';
import { addYears } from './safety-rules';
import {
  A1_POSTING_MONTHS,
  NEW_ENGAGEMENT_DAYS,
  readyCheck,
  readyCounts,
  type PipelineWorks,
  type PlannedFireWork,
  type ReadyChainCheck,
  type ReadyGroundWorks,
  type ReadyInputs,
  type ReadyWelcome,
} from './ready-check-rules';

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
                reason: 'below-declaration-threshold',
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

  it('asks about a replacement only after an own colleague left the same site abroad', () => {
    const stay = (workerId: string, firstOn: string, lastOn: string, worksiteId = 's1') => ({
      worksiteId,
      workerId,
      workerName: workerId,
      firstOn,
      lastOn,
    });
    const found = (stays: NonNullable<ReadyInputs['abroad']>['stays']) =>
      readyCheck(
        abroad({
          abroad: { from: '2025-01-01', days: [], stays },
          workers: [own('w1')],
          shifts: [shift('w1', 'Ana (synthetic)', 's1', 'Breda works')],
        }),
      ).replacements;
    const ana = stay('w1', DAY, DAY);
    // After 20 months: those who left last, not who left earlier or was at another site.
    expect(
      found([
        ana,
        stay('w2', '2025-01-10', '2026-08-28'),
        stay('w3', '2025-01-10', '2025-06-27'),
        stay('w4', '2025-01-10', '2026-09-30', 's2'),
      ]),
    ).toEqual([
      {
        workerId: 'w1',
        name: 'w1',
        site: 'Breda works',
        firstOn: DAY,
        earlier: ['w2'],
        lastOn: '2026-08-28',
      },
    ]);
    // Side by side, or nobody before: nothing to ask.
    expect(found([ana, stay('w2', '2025-01-10', DAY)])).toEqual([]);
    expect(found([ana])).toEqual([]);
    expect(found(undefined)).toEqual([]);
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
      // Too far ahead for either; the site page shows the days still ahead.
      [{ ...roof, startsOn: shiftDays(DAY, 31) }],
    ])
      expect(readyCheck(inputs({ coordination })).items).toEqual([]);
  });

  // Royal decree of 25 January 2001, art. 46: the notice is due 15 calendar days before the start.
  it('lists the missing prior notice before the start, and the coordinator only from it', () => {
    const codes = (startsOn: string): string[] =>
      readyCheck(inputs({ coordination: [{ ...roof, startsOn }] })).items.map(({ code }) => code);
    expect(codes(shiftDays(DAY, 30))).toEqual(['prior-notice-missing']);
    expect(codes(shiftDays(DAY, 1))).toEqual(['prior-notice-missing']);
    expect(codes(DAY)).toEqual(['prior-notice-missing', 'coordinator-missing']);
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

describe('the welcome of a new worker (BC44, ADR 0065)', () => {
  const entry = (over: Partial<ReadyWelcome> = {}): ReadyWelcome => ({
    workerId: 'w1',
    engagementId: 'g-w1',
    startsOn: DAY,
    agency: false,
    record: null,
    ...over,
  });
  const codes = (welcome: readonly ReadyWelcome[]) =>
    readyCheck(inputs({ welcome })).items.map((item) => [item.kind, item.code]);

  it('shows "welcome not recorded" as a gap for an engagement that started in the last 30 days', () => {
    expect(codes([entry()])).toEqual([['gap', 'welcome-missing']]);
    expect(codes([entry({ startsOn: shiftDays(DAY, -NEW_ENGAGEMENT_DAYS) })])).toEqual([
      ['gap', 'welcome-missing'],
    ]);
    // An older engagement raises nothing: the worker is not a newcomer.
    expect(codes([entry({ startsOn: shiftDays(DAY, -NEW_ENGAGEMENT_DAYS - 1) })])).toEqual([]);
    expect(readyCheck(inputs({ welcome: [] })).readyWorkers).toEqual(['Ana (synthetic)']);
  });

  it('clears the line once a welcome is recorded', () => {
    const record = {
      id: 'r1',
      welcomedOn: DAY,
      accompaniedById: 'w2',
      accompaniedByName: 'Ben (synthetic)',
      organiserName: 'Sam (synthetic)',
      recordedAt: `${DAY}T07:00:00Z`,
      version: 1,
    };
    const check = readyCheck(inputs({ welcome: [entry({ record })] }));
    expect(check.items).toEqual([]);
    expect(check.readyWorkers).toEqual(['Ana (synthetic)']);
  });

  it('asks an administrator for an agency worker’s sheet and keeps health surveillance unknown', () => {
    // No sheet and no answer on health surveillance: a question, not a gap (Codex art. X.2-3,
    // § 2: a sheet for a post with compulsory health surveillance).
    expect(codes([entry({ agency: true, sheet: null })])).toEqual([
      ['gap', 'welcome-missing'],
      ['unknown', 'sheet-unknown'],
    ]);
    const sheet = {
      sheetNumber: 'SYNTH-WS-1',
      sheetDate: null,
      healthSurveillance: 'unknown' as const,
      version: 1,
    };
    expect(codes([entry({ agency: true, sheet })])).toEqual([
      ['gap', 'welcome-missing'],
      ['unknown', 'health-surveillance-unknown'],
    ]);
    expect(codes([entry({ agency: true, sheet: { ...sheet, healthSurveillance: 'no' } })])).toEqual(
      [['gap', 'welcome-missing']],
    );
    expect(
      codes([entry({ agency: true, sheet: { ...sheet, healthSurveillance: 'yes' } })]),
    ).toEqual([['gap', 'welcome-missing']]);
    // Yes with no number: the sheet is due, a gap; no with no number raises nothing (migration
    // 0097 made the number optional).
    const unnumbered = { ...sheet, sheetNumber: null };
    expect(
      codes([entry({ agency: true, sheet: { ...unnumbered, healthSurveillance: 'yes' } })]),
    ).toEqual([
      ['gap', 'welcome-missing'],
      ['gap', 'sheet-due'],
    ]);
    expect(
      codes([entry({ agency: true, sheet: { ...unnumbered, healthSurveillance: 'no' } })]),
    ).toEqual([['gap', 'welcome-missing']]);
    // With a number, never a gap about the sheet, whatever is recorded.
    for (const health of ['yes', 'no', 'unknown'] as const)
      expect(
        codes([entry({ agency: true, sheet: { ...sheet, healthSurveillance: health } })]).some(
          ([kind, code]) => kind === 'gap' && code !== 'welcome-missing',
        ),
      ).toBe(false);
    // A supervisor's answer has no sheet: nothing about it is shown.
    expect(codes([entry({ agency: true })])).toEqual([['gap', 'welcome-missing']]);
  });
});

// BC27, ADR 0069: "ground works planned, no plans recorded as received", read from the day's
// marked work orders the server gives in the caller's scope.
describe('readyCheck, ground works without plans', () => {
  const order = (over: Partial<ReadyGroundWorks> = {}): ReadyGroundWorks => ({
    workOrderId: 'o1',
    title: 'Trench (synthetic)',
    worksiteId: 's1',
    worksiteLabel: 'Harbour Lane',
    region: 'flanders',
    country: 'BE',
    plansReceived: false,
    ...over,
  });

  it('gives a gap for a Flemish site with no plans day, linked to the order', () => {
    const check = readyCheck(inputs({ groundWorks: [order()] }));
    expect(check.items).toEqual([
      {
        subject: 'order',
        id: 'o1',
        name: 'Trench (synthetic)',
        site: 'Harbour Lane',
        kind: 'gap',
        code: 'ground-plans-missing',
      },
    ]);
    // The site holding the order is no longer listed as ready.
    expect(check.readySites).toEqual([]);
    expect(readyCounts(check)).toEqual({ gaps: 1, unknowns: 0 });
  });

  it('clears once a plans-received day is recorded', () => {
    const check = readyCheck(inputs({ groundWorks: [order({ plansReceived: true })] }));
    expect(check.items).toEqual([]);
    expect(check.readySites).toEqual(['Harbour Lane']);
  });

  it('says nothing where the company switched the note off', () => {
    const check = readyCheck(inputs({ groundWorks: [order()], groundPlansNote: false }));
    expect(check.items).toEqual([]);
    expect(check.readySites).toEqual(['Harbour Lane']);
  });

  it('gives nothing for a Walloon or Brussels site, or a site abroad', () => {
    const check = readyCheck(
      inputs({
        groundWorks: [
          order({ workOrderId: 'o1', region: 'wallonia' }),
          order({ workOrderId: 'o2', region: 'brussels' }),
          order({ workOrderId: 'o3', region: null, country: 'FR' }),
        ],
      }),
    );
    expect(check.items).toEqual([]);
  });

  it('gives an unknown, not a guess, where the site has no region recorded', () => {
    const check = readyCheck(inputs({ groundWorks: [order({ region: null })] }));
    expect(check.items.map((item) => [item.kind, item.code])).toEqual([
      ['unknown', 'ground-region-unknown'],
    ]);
  });

  it('reads an order on a site with no shift that day, and lists gaps before unknowns', () => {
    const check = readyCheck(
      inputs({
        groundWorks: [
          order({ workOrderId: 'o1', worksiteId: 's9', worksiteLabel: 'Mill Road', region: null }),
          order({ workOrderId: 'o2', worksiteId: 's9', worksiteLabel: 'Mill Road' }),
        ],
      }),
    );
    expect(check.items.map((item) => item.id)).toEqual(['o2', 'o1']);
    expect(check.readySites).toEqual(['Harbour Lane']);
  });

  it("checks only what a supervisor's answer holds: no orders, no items", () => {
    // The server gives a supervisor the orders at their own sites only; another site's order is
    // absent from the answer and so from the check.
    const check = readyCheck(inputs({ groundWorks: [] }));
    expect(check.items).toEqual([]);
    expect(readyCheck(inputs()).items).toEqual([]);
  });
});

// BC27, ADR 0090: royal decree of 21 September 1988, arts. 4 and 5, in every region.
// BC61, ADR 0121: the acceptance example, a flue in a bakery that stays open on 9 February 2027.
describe('readyCheck, fire permission in a customer’s business', () => {
  const flue = (over: Partial<PlannedFireWork> = {}): PlannedFireWork => ({
    workOrderId: 'o1',
    title: 'Replace a flue',
    worksiteId: 's1',
    worksiteLabel: 'Bakery',
    country: 'BE',
    customerEmploys: 'yes',
    signed: false,
    validFrom: null,
    validUntil: null,
    ...over,
  });
  const found = (over: Partial<PlannedFireWork> = {}) => {
    const { items } = readyCheck(inputs({ fireWorks: [flue(over)] }));
    return items.filter((item) => item.id === 'o1').map((item) => [item.kind, item.code]);
  };
  const day = inputs({}).date;

  it('asks while no signed copy is recorded, and stops once it is', () => {
    expect(found()).toEqual([['unknown', 'fire-permission-missing']]);
    expect(found({ signed: true })).toEqual([]);
    expect(found({ signed: true, validFrom: day, validUntil: day })).toEqual([]);
  });
  it('asks again when the paper ended the day before or starts later', () => {
    expect(found({ signed: true, validUntil: '2020-01-01' })).toEqual([
      ['unknown', 'fire-permission-ended'],
    ]);
    expect(found({ signed: true, validFrom: '2099-01-01' })).toEqual([
      ['unknown', 'fire-permission-early'],
    ]);
  });
  it('asks first whether the customer employs people, and leaves the rest alone', () => {
    expect(found({ customerEmploys: 'unknown' })).toEqual([['unknown', 'fire-employer-unknown']]);
    expect(found({ customerEmploys: 'no' })).toEqual([]);
    expect(found({ country: 'NL' })).toEqual([]);
  });
});

describe('readyCheck, near a transport pipeline', () => {
  const works = (over: Partial<PipelineWorks> = {}): PipelineWorks => ({
    workOrderId: 'p1',
    title: 'Drain (synthetic)',
    worksiteId: 's1',
    worksiteLabel: 'Harbour Lane',
    country: 'BE',
    plannedOn: DAY,
    answered: false,
    startConfirmed: false,
    findingsSigned: false,
    ...over,
  });
  const steps = (over: Partial<PipelineWorks>) =>
    readyCheck(inputs({ pipelineWorks: [works(over)] })).items.map((item) => item.steps);

  it('names on the planned day each step with no day recorded, in one gap', () => {
    const check = readyCheck(inputs({ pipelineWorks: [works()] }));
    expect(check.items).toMatchObject([
      {
        subject: 'order',
        id: 'p1',
        kind: 'gap',
        code: 'pipeline-steps',
        steps: ['answers', 'confirmation', 'findings'],
        plannedOn: DAY,
        confirmBy: confirmStartBy(DAY),
      },
    ]);
    expect(check.readySites).toEqual([]);
    expect(steps({ answered: true, findingsSigned: true })).toEqual([['confirmation']]);
    expect(steps({ answered: true, startConfirmed: true, findingsSigned: true })).toEqual([]);
  });

  it('asks for the phone call from its last day on, before the works start', () => {
    // The first planned day whose last day to phone is the checked day, and the next one after.
    let due = shiftDays(DAY, 1);
    while (confirmStartBy(due) < DAY) due = shiftDays(due, 1);
    let later = due;
    while (confirmStartBy(later) <= DAY) later = shiftDays(later, 1);
    const check = readyCheck(inputs({ pipelineWorks: [works({ plannedOn: due })] }));
    expect(check.items.map((item) => item.steps)).toEqual([['confirmation']]);
    // The site itself is ready for the checked day.
    expect(check.readySites).toEqual(['Harbour Lane']);
    expect(steps({ plannedOn: later })).toEqual([]);
    expect(steps({ plannedOn: due, startConfirmed: true })).toEqual([]);
  });

  it('gives nothing for a site outside Belgium', () => {
    expect(steps({ country: 'FR' })).toEqual([]);
  });
});

describe('readyCheck, a direct subcontractor in Flanders (BC36)', () => {
  const check = (over: Partial<ReadyChainCheck> = {}): ReadyChainCheck => ({
    partyId: 'c1',
    name: 'Roofing (synthetic)',
    worksiteIds: ['s1'],
    statementReceived: false,
    documentsSettled: false,
    ...over,
  });
  const declared = (state: 'required' | 'unknown' | 'not-applicable', id = 's1') =>
    site(id, 'Harbour Lane', 'd1', [evaluation({ obligation: 'declaration-of-works', state })]);
  const items = (over: Partial<ReadyInputs>) =>
    readyCheck(inputs(over)).items.filter((item) => item.code === 'chain-check');

  it('asks for the statement and the documents where the declaration of works is required', () => {
    const over = { chainChecks: [check()], compliance: compliance([declared('required')]) };
    expect(items(over)).toMatchObject([
      {
        subject: 'site',
        id: 's1',
        kind: 'unknown',
        label: 'Roofing (synthetic)',
        parts: ['statement', 'documents'],
      },
    ]);
    expect(readyCheck(inputs(over)).readySites).toEqual([]);
    expect(items({ ...over, chainChecks: [check({ statementReceived: true })] })).toMatchObject([
      { parts: ['documents'] },
    ]);
  });

  it('asks for the statement alone where the declaration is unknown or not applicable', () => {
    for (const state of ['unknown', 'not-applicable'] as const) {
      const over = { compliance: compliance([declared(state)]) };
      expect(items({ ...over, chainChecks: [check()] })).toMatchObject([{ parts: ['statement'] }]);
      expect(items({ ...over, chainChecks: [check({ statementReceived: true })] })).toEqual([]);
    }
  });

  it('names a company once for two planned sites, on the one that asks for the documents', () => {
    expect(
      items({
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane'),
          shift('w1', 'Ana (synthetic)', 's2', 'Mill Road'),
        ],
        worksites: [worksite('s1', 'Harbour Lane'), worksite('s2', 'Mill Road')],
        compliance: compliance([declared('not-applicable'), declared('required', 's2')]),
        chainChecks: [check({ worksiteIds: ['s1', 's2'] })],
      }),
    ).toMatchObject([{ id: 's2', name: 'Mill Road', parts: ['statement', 'documents'] }]);
  });

  it('gives nothing without the list, as while switched off', () => {
    expect(items({ compliance: compliance([declared('required')]) })).toEqual([]);
  });
});

describe('readyCheck, the asbestos question (BC48)', () => {
  const order = { workOrderId: 'w1', title: 'Roof', worksiteId: 's1', worksiteLabel: 'Harbour' };

  it('is open while nobody answered, and stays open in doubt; never a gap', () => {
    const check = readyCheck(
      inputs({
        asbestos: [
          { ...order, doubt: false },
          { ...order, workOrderId: 'w2', doubt: true },
        ],
      }),
    );
    expect(check.items.filter((item) => item.code.startsWith('asbestos'))).toMatchObject([
      { subject: 'order', id: 'w1', site: 'Harbour', kind: 'unknown', code: 'asbestos-open' },
      { subject: 'order', id: 'w2', kind: 'unknown', code: 'asbestos-doubt' },
    ]);
    expect(check.readySites).toEqual([]);
  });
});

describe('readyCheck, the network operator in Brussels (BC56)', () => {
  const order = {
    workOrderId: 'w1',
    title: 'Roof',
    worksiteId: 's1',
    worksiteLabel: 'Harbour',
    region: 'brussels',
    devices: ['heat-pump', 'solar'],
  } as const;

  it('asks before the placing for panels and before the service for the rest', () => {
    const check = readyCheck(inputs({ untoldDevices: [order] }));
    expect(check.items).toMatchObject([
      { kind: 'unknown', id: 'w1', code: 'operator-before-placing', devices: ['solar'] },
      { kind: 'unknown', id: 'w1', code: 'operator-before-service', devices: ['heat-pump'] },
    ]);
    expect(check.readySites).toEqual([]);
  });

  it('says that it does not know on a site without a region', () => {
    expect(readyCheck(inputs({ untoldDevices: [{ ...order, region: null }] })).items).toMatchObject(
      [{ code: 'operator-region-unknown', devices: ['heat-pump', 'solar'] }],
    );
  });
});

// BC49, ADR 0114: products with diisocyanates on a planned site, against the recorded trainings.
describe('readyCheck for diisocyanates', () => {
  const training = (validUntil: string | null) => ({
    requirements: [],
    qualifications: [
      {
        id: 'q1',
        workerId: 'w1',
        kind: 'diisocyanate-training' as const,
        label: null,
        issuer: null,
        reference: null,
        obtainedOn: '2022-01-10',
        validUntil,
        exemptionReason: null,
        exemptionGround: null,
        trainingLevel: 'general' as const,
        withdrawnOn: null,
        version: 1,
      },
    ],
  });
  const product = (name: string, diisocyanates: 'yes' | 'unknown', worksiteId = 's1') => ({
    worksiteId,
    name,
    diisocyanates,
  });

  it('is an open note per worker without a training valid that day, never a gap', () => {
    const products = [product('Foam', 'yes'), product('Glue', 'yes')];
    const lacking = readyCheck(inputs({ products, safety: training('2026-01-09') }));
    expect(lacking.items).toMatchObject([
      {
        code: 'diisocyanate-training',
        kind: 'unknown',
        subject: 'worker',
        site: 'Harbour Lane',
        label: 'Foam, Glue',
      },
    ]);
    expect(readyCheck(inputs({ products, safety: training(null) })).items).toEqual([]);
  });

  it('says nothing for another site’s products, or without the safety records', () => {
    const elsewhere = [product('Foam', 'yes', 's2')];
    expect(
      readyCheck(inputs({ products: elsewhere, safety: training('2026-01-09') })).items,
    ).toEqual([]);
    expect(readyCheck(inputs({ products: [product('Foam', 'yes')] })).items).toEqual([]);
  });

  it('names the products nobody answered the question for, once per site', () => {
    const check = readyCheck(inputs({ products: [product('Glue', 'unknown')] }));
    expect(check.items).toMatchObject([
      { code: 'diisocyanates-unknown', kind: 'unknown', subject: 'site', label: 'Glue' },
    ]);
  });
});

describe('work planned while the customer can still withdraw (BC79)', () => {
  const contract = {
    quotationId: 'q1',
    projectLabel: 'Bathroom (synthetic)',
    worksiteIds: ['s1'],
    signedOn: DAY,
    withdrawalInfoOn: DAY,
    earlyStartAskedOn: null,
  };

  it('is one line for the site until the request is recorded', () => {
    const check = readyCheck(inputs({ withdrawals: [contract] }));
    expect(check.items).toEqual([
      expect.objectContaining({ code: 'early-start', id: 's1', quotationId: 'q1' }),
    ]);
    expect(check.readySites).toEqual([]);
    expect(
      readyCheck(inputs({ withdrawals: [{ ...contract, earlyStartAskedOn: DAY }] })).items,
    ).toEqual([]);
    const uninformed = { ...contract, earlyStartAskedOn: DAY, withdrawalInfoOn: null };
    expect(readyCheck(inputs({ withdrawals: [uninformed] })).items).toMatchObject([
      { code: 'early-start-uninformed', quotationId: 'q1' },
    ]);
    const long = { ...uninformed, signedOn: shiftDays(DAY, -60) };
    expect(readyCheck(inputs({ withdrawals: [long] })).items).toMatchObject([
      { code: 'early-start-never-informed', quotationId: 'q1' },
    ]);
  });
});
// BC80, ADR 0149: who gives first aid on a temporary or mobile site.
describe('readyCheck for first aid', () => {
  const record = (over: object = {}) => ({
    id: 'q1',
    workerId: 'w1',
    kind: 'first-aid' as const,
    label: null,
    issuer: null,
    reference: null,
    obtainedOn: '2026-01-10',
    validUntil: null,
    exemptionReason: null,
    exemptionGround: null,
    withdrawnOn: null,
    version: 1,
    ...over,
  });
  const safety = (qualifications: ReturnType<typeof record>[] = []) => ({
    requirements: [],
    qualifications,
    temporaryMobile: [{ worksiteId: 's1', answer: 'yes' as const }],
  });
  const codes = (over: Partial<ReadyInputs>): string[] =>
    readyCheck(inputs({ firstAid: [], safety: safety(), ...over })).items.map(({ code }) => code);

  it('asks when nobody planned holds a valid record, and never as a gap', () => {
    expect(codes({})).toEqual(['first-aid-open']);
    expect(codes({ safety: safety([record({ validUntil: shiftDays(DAY, -1) })]) })).toEqual([
      'first-aid-open',
    ]);
    expect(codes({ safety: safety([record()]) })).toEqual([]);
  });

  // Codex, art. I.5-9: a refresher every year, or every two years after a risk assessment.
  it('lets a record without an end date answer for one year only', () => {
    const on = (obtainedOn: string, validUntil: string | null = null) =>
      codes({ safety: safety([record({ obtainedOn, validUntil })]) });
    expect(on(addYears(DAY, -1))).toEqual([]);
    expect(on(shiftDays(addYears(DAY, -1), -1))).toEqual(['first-aid-open']);
    expect(on(addYears(DAY, -2), DAY)).toEqual([]);
  });

  it('is answered by somebody else’s first-aider from that day on, not by “our company”', () => {
    const by = (provider: string, from: string | null = null) => ({
      firstAid: [{ worksiteId: 's1', by: provider, from }],
    });
    expect(codes(by('main-contractor'))).toEqual([]);
    expect(codes(by('main-contractor', shiftDays(DAY, 1)))).toEqual(['first-aid-open']);
    expect(codes(by('own'))).toEqual(['first-aid-open']);
  });

  it('is silent where the site is not recorded as temporary or mobile', () => {
    expect(codes({ safety: { requirements: [], qualifications: [] } })).toEqual([]);
  });
});

describe('readyCheck, risky work (BC102, ADR 0237)', () => {
  const order = { workOrderId: 'w1', title: 'Wall', worksiteId: 's1', worksiteLabel: 'Harbour' };

  it('asks one question per order and kind of work, never a gap', () => {
    const { items } = readyCheck(
      inputs({
        risks: [
          { ...order, kind: 'demolition', nobodyPlanned: true },
          {
            ...order,
            kind: 'scaffold',
            nobodyPlanned: false,
            inspection: { reason: 'weather', day: '2027-02-04' },
          },
        ],
      }),
    );
    expect(items.filter(({ id }) => id === 'w1')).toMatchObject([
      { subject: 'order', kind: 'unknown', code: 'risk-supervisor', risk: 'demolition' },
      { code: 'scaffold-inspection', reason: 'weather', endedOn: '2027-02-04' },
    ]);
  });
});

describe('readyCheck, dust instruction (BC94, ADR 0238)', () => {
  const plain = readyCheck(inputs());
  const site = inputs().shifts[0]?.worksiteId ?? '';
  const worker = inputs().shifts[0]?.workerId ?? '';
  const found = (date: string, obtainedOn: string | null, kind: 'dust' | 'demolition' = 'dust') =>
    readyCheck(
      inputs({
        date,
        shifts: inputs().shifts.map((shift) => ({ ...shift, date })),
        risks: [
          { workOrderId: 'w1', title: 'Floor', worksiteId: site, worksiteLabel: 'Harbour', kind },
        ],
        safety: {
          qualifications:
            obtainedOn === null
              ? []
              : [{ workerId: worker, kind: 'dust-instruction', obtainedOn, validUntil: null }],
          requirements: [],
        },
      }),
    ).items.filter(({ code, id }) => code === 'dust-instruction' && id === worker);

  it('asks from the day a year has passed, and for nobody without a ticked order', () => {
    expect(found('2027-01-11', '2026-01-12')).toEqual([]);
    expect(found('2027-01-12', '2026-01-12')).toMatchObject([
      { subject: 'worker', kind: 'unknown', endedOn: '2026-01-12' },
    ]);
    expect(found('2027-01-11', null)).toHaveLength(1);
    expect(found('2027-01-11', null)[0]?.endedOn).toBeUndefined();
    expect(found('2027-01-11', null, 'demolition')).toEqual([]);
    expect(plain.items.some(({ code }) => code === 'dust-instruction')).toBe(false);
  });
});

describe('readyCheck, site power (BC112, ADR 0247)', () => {
  it('asks for a check that is missing or more than a year old, as a question', () => {
    const items = (power?: ReadyInputs['power']) =>
      readyCheck(inputs({ power })).items.filter(({ code }) => code.startsWith('power-'));
    expect(items()).toEqual([]);
    expect(items([{ worksiteId: 's9', checkedOn: null }])).toEqual([]);
    expect(items([{ worksiteId: 's1', checkedOn: null }])).toMatchObject([
      { kind: 'unknown', code: 'power-unchecked' },
    ]);
    expect(items([{ worksiteId: 's1', checkedOn: '2024-01-05' }])).toMatchObject([
      { kind: 'unknown', code: 'power-check-past' },
    ]);
  });
});

describe('readyCheck, own asbestos removal (BC48, ADR 0198)', () => {
  const order = {
    workOrderId: 'w1',
    title: 'Roof',
    worksiteId: 's1',
    worksiteLabel: 'Harbour',
    method: 'simple',
    noticeSentOn: null,
    noticeStartOn: null,
    agreedOn: null,
  } as const;
  const codes = (over: Partial<ReadyInputs>): string[] =>
    readyCheck(inputs(over))
      .items.filter((item) => item.code.startsWith('asbestos'))
      .map((item) => `${item.kind} ${item.subject} ${item.code}`);

  it('asks for the notice, a written agreement and news of another start', () => {
    expect(codes({ removals: [order] })).toEqual(['unknown order asbestos-notice']);
    const { date } = inputs({});
    const sent = { ...order, noticeSentOn: shiftDays(date, -14), noticeStartOn: date };
    expect(codes({ removals: [sent] })).toEqual(['unknown order asbestos-notice-short']);
    expect(codes({ removals: [{ ...sent, agreedOn: date }] })).toEqual([]);
    const moved = { ...sent, noticeStartOn: shiftDays(date, 1) };
    expect(codes({ removals: [moved] })).toEqual(['unknown order asbestos-notice-moved']);
    expect(readyCheck(inputs({ removals: [moved] })).readySites).toEqual([]);
  });

  it('asks for the training that the strictest work of the day needs', () => {
    const { date, shifts } = inputs({});
    const [workerId] = shifts.map((shift) => shift.workerId);
    const told = { ...order, noticeSentOn: shiftDays(date, -15), noticeStartOn: date };
    const record = (kind: 'asbestos-simple-training' | 'asbestos-training', ago: number) => ({
      workerId: workerId ?? '',
      kind,
      obtainedOn: shiftDays(date, -ago),
      validUntil: null,
    });
    const with_ = (
      qualifications: ReturnType<typeof record>[],
      method: 'simple' | 'other' = 'simple',
    ): string[] =>
      codes({
        shifts: shifts.slice(0, 1).map((shift) => ({ ...shift, worksiteId: 's1' })),
        removals: [told, { ...told, workOrderId: 'w2', method }],
        safety: { qualifications, requirements: [] },
      });
    expect(with_([])).toEqual(['unknown worker asbestos-training']);
    expect(with_([record('asbestos-simple-training', 10)])).toEqual([]);
    expect(with_([record('asbestos-simple-training', 10)], 'other')).toEqual([
      'unknown worker asbestos-training',
    ]);
    expect(with_([record('asbestos-training', 400)], 'other')).toEqual([
      'unknown worker asbestos-refresher',
    ]);
  });
});

describe('readyCheck, papers beside an engagement (BC11 and BC36, ADR 0202)', () => {
  const codes = (over: Partial<ReadyInputs>) =>
    readyCheck(inputs(over)).items.map(({ code, endedOn, askedOn }) => ({
      code,
      endedOn,
      askedOn,
    }));
  const permit = (validUntil: string | null) =>
    document({ workerId: 'w1', kind: 'work-permit', validUntil });
  const ended = shiftDays(DAY, -1);

  it('names an own worker without a Dimona reference, on a site abroad too', () => {
    expect(codes({ dimonaMissing: ['w1'] }).map(({ code }) => code)).toEqual(['dimona-missing']);
    expect(codes({ dimonaMissing: ['w2'] })).toEqual([]);
    const abroad = { ...worksite('s1', 'Harbour Lane'), countryCode: 'NL' };
    expect(
      codes({ dimonaMissing: ['w1'], worksites: [abroad] }).some(
        ({ code }) => code === 'dimona-missing',
      ),
    ).toBe(true);
  });

  it('asks for a look at a health decision without saying what it is (ADR 0210)', () => {
    expect(readyCheck(inputs({ fitnessLook: ['w1'] })).items).toEqual([
      expect.objectContaining({ id: 'w1', kind: 'unknown', code: 'fitness-look' }),
    ]);
    expect(codes({ fitnessLook: ['w2'] })).toEqual([]);
  });

  it('names a permit that ended, with the day its renewal was asked for', () => {
    const documents = [permit(shiftDays(DAY, -400)), permit(ended)];
    expect(codes({ documents, permitRenewals: [] })).toEqual([
      { code: 'work-permit-ended', endedOn: ended, askedOn: undefined },
    ]);
    const askedOn = shiftDays(DAY, -70);
    const renewal = (temporaryUntil: string | null) => [
      { workerId: 'w1', askedOn, temporaryUntil },
    ];
    for (const until of [null, ended])
      expect(codes({ documents, permitRenewals: renewal(until) })).toEqual([
        { code: 'work-permit-ended', endedOn: ended, askedOn },
      ]);
    expect(codes({ documents, permitRenewals: renewal(DAY) })).toEqual([]);
  });

  it('says nothing while the choice is off, without a permit, or while one is valid that day', () => {
    expect(codes({ documents: [permit(ended)] })).toEqual([]);
    expect(codes({ documents: [], permitRenewals: [] })).toEqual([]);
    expect(codes({ documents: [permit(ended), permit(DAY)], permitRenewals: [] })).toEqual([]);
    expect(codes({ documents: [permit(null)], permitRenewals: [] })).toEqual([]);
  });
});
