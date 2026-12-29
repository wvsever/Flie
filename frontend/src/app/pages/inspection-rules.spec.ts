import { covered, evidence, type InspectionDossier } from './inspection-rules';

const FROM = '2026-03-02';
const TO = '2026-03-08';
const OWN = { employerId: 'own', name: 'Own company', ownCompany: true, active: true };
const SUB = { employerId: 'sub', name: 'Roofer', ownCompany: false, active: true };
const person = (
  id: string,
  employerId: string,
  postingStatus: 'unknown' | 'domestic' | 'posted' | 'exempt',
  over: { active?: boolean; startsOn?: string } = {},
) => ({
  workerId: id,
  name: id,
  active: over.active ?? true,
  engagements: [
    { employerId, startsOn: over.startsOn ?? '2025-01-01', endsOn: null, postingStatus },
  ],
});
const base: InspectionDossier = {
  worksiteId: 's1',
  inspector: 'social',
  from: FROM,
  to: TO,
  madeAt: '2026-03-09T08:00:00.000Z',
  site: { label: 'Harbour', address: '' },
  people: [],
  employers: [OWN, SUB],
  qualifications: [],
  riskAssessments: [],
  equipment: null,
  social: { sessions: [], documents: [], declarations: [] },
  wellBeing: null,
};
const states = (dossier: InspectionDossier) =>
  Object.fromEntries(
    evidence(dossier).map((line) => [`${line.who ?? 'site'} ${line.item}`, line.state]),
  );

describe('covered', () => {
  it.each([
    ['nothing', [], 'not-recorded'],
    ['open-ended', [{ from: '2025-01-01', until: null }], 'recorded'],
    ['ended before', [{ from: '2025-01-01', until: '2026-03-01' }], 'not-recorded'],
    ['ends inside', [{ from: '2025-01-01', until: '2026-03-04' }], 'partly'],
    ['starts inside', [{ from: '2026-03-03', until: null }], 'partly'],
    [
      'two that follow on, in any order',
      [
        { from: '2026-03-05', until: TO },
        { from: FROM, until: '2026-03-04' },
      ],
      'recorded',
    ],
    [
      'two with a day between',
      [
        { from: FROM, until: '2026-03-04' },
        { from: '2026-03-06', until: null },
      ],
      'partly',
    ],
  ] as const)('%s', (_name, ranges, expected) => {
    expect(covered(ranges, FROM, TO)).toBe(expected);
  });
});

describe('evidence', () => {
  it('names the days with a registration the service did not confirm', () => {
    const sent = (
      workerId: string,
      registrationDate: string,
      state: 'received' | 'rejected' | 'outcome-unknown',
    ) => ({
      workerId,
      provider: 'ciao' as const,
      action: 'in' as const,
      occurredAt: `${registrationDate}T06:00:00.000Z`,
      registrationDate,
      state,
      receiptReference: state === 'received' ? 'R' : null,
      problems: [],
    });
    const lines = evidence({
      ...base,
      people: [person('a', 'own', 'domestic'), person('b', 'own', 'domestic')],
      social: {
        sessions: [],
        documents: [],
        declarations: [],
        registrations: [
          sent('a', '2026-03-03', 'rejected'),
          // Refused first and received after: nothing is open for that day.
          sent('a', '2026-03-04', 'rejected'),
          sent('a', '2026-03-04', 'received'),
          sent('a', '2026-03-05', 'outcome-unknown'),
          sent('b', '2026-03-03', 'received'),
        ],
      },
    }).filter((line) => line.item === 'registration');
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatchObject({ who: 'a', state: 'partly' });
    expect(lines[0]?.days.map((days) => days.from)).toEqual(['2026-03-03', '2026-03-05']);
  });

  it('asks Limosa and A1 of a posted worker only, for the days they were engaged', () => {
    const result = states({
      ...base,
      people: [
        person('posted', 'sub', 'posted', { startsOn: '2026-03-04' }),
        person('home', 'own', 'unknown'),
        person('open', 'sub', 'unknown'),
      ],
      social: {
        sessions: [
          { workerId: 'home', startedAt: '', endedAt: null, workedMs: 0, breakMs: 0 },
          { workerId: 'open', startedAt: '', endedAt: 'x', workedMs: 0, breakMs: 0 },
        ],
        documents: [
          {
            workerId: 'posted',
            employerId: null,
            kind: 'limosa',
            reference: 'SYNTH-L',
            validFrom: '2026-03-04',
            validUntil: null,
          },
        ],
        declarations: [{ reference: 'SYNTH-D', startsOn: '2026-03-04', endsOn: null }],
      },
    });
    expect(result).toMatchObject({
      'site declaration': 'partly',
      'site risk-assessment': 'not-recorded',
      'posted limosa': 'recorded',
      'posted a1': 'not-recorded',
      'posted time': 'not-recorded',
      'home time': 'partly',
      'open time': 'recorded',
      'open posting': 'not-recorded',
      'Roofer accident-insurance': 'not-recorded',
    });
    // The company's own employee is not a question, and nobody is said to need a permit.
    expect(Object.keys(result)).not.toContain('home posting');
    expect(Object.keys(result).some((key) => key.includes('work-permit'))).toBe(false);
  });

  it('does not say "not recorded" for papers it did not read', () => {
    const result = states({
      ...base,
      employers: [{ ...SUB, active: false }],
      people: [person('gone', 'sub', 'posted', { active: false })],
    });
    expect(result).toMatchObject({
      'Roofer accident-insurance': 'not-read',
      'gone limosa': 'not-read',
      'gone a1': 'not-read',
    });
  });

  it('shows each equipment’s latest inspection, and says when none is recorded', () => {
    const inspection = {
      id: 'i1',
      kind: 'lifting' as const,
      equipment: 'Crane',
      identifier: 'S-1',
      worksiteId: 's1',
      inspectedOn: '2026-02-01',
      inspectedBy: 'Example Inspections',
      result: 'remarks' as const,
      reference: null,
      nextOn: '2026-03-04',
    };
    const equipment = (list: InspectionDossier['equipment']) =>
      evidence({ ...base, equipment: list }).filter((line) => line.item === 'equipment');
    expect(equipment(null)).toEqual([]);
    expect(equipment([]).map((line) => line.state)).toEqual(['not-recorded']);
    expect(
      equipment([
        inspection,
        { ...inspection, id: 'i0', equipment: 'crane', inspectedOn: '2025-11-01', nextOn: null },
        { ...inspection, id: 'i2', equipment: 'Lift', inspectedOn: '2026-03-05', nextOn: null },
      ]).map((line) => [line.detail[0], line.state, line.result]),
    ).toEqual([
      ['Crane', 'partly', 'remarks'],
      ['Lift', 'recorded', 'remarks'],
    ]);
  });

  it('lists the safety kinds the site asks for, and an exemption', () => {
    const wellBeing = {
      toolboxTalks: [],
      prevention: [
        {
          kind: 'external-service' as const,
          reference: null,
          organisation: 'Example Service (demo)',
          startsOn: '2020-01-01',
          endsOn: null,
        },
        {
          kind: 'action-plan' as const,
          reference: 'SYNTH-AP',
          organisation: null,
          startsOn: '2020-01-01',
          endsOn: FROM,
        },
      ],
      temporaryMobile: 'no' as const,
      requiredKinds: ['crane' as const],
      noticeSentOn: null,
      noticeReference: null,
      coordinatorAppointedOn: '2026-01-05',
      coordinatorCompany: 'Example (demo)',
    };
    const dossier: InspectionDossier = {
      ...base,
      inspector: 'well-being',
      social: null,
      wellBeing,
      people: [person('kim', 'own', 'domestic')],
      qualifications: [
        {
          workerId: 'kim',
          kind: 'crane',
          reference: null,
          obtainedOn: '2025-01-01',
          validUntil: null,
          exempt: true,
        },
      ],
    };
    expect(states(dossier)).toEqual({
      'site notice': 'not-recorded',
      'site coordinator': 'recorded',
      'site prevention.global-plan': 'not-recorded',
      'site prevention.action-plan': 'partly',
      'site prevention.external-service': 'recorded',
      'site risk-assessment': 'not-recorded',
      'site toolbox-talk': 'not-recorded',
      'kim engagement': 'recorded',
      'kim safety.crane': 'recorded',
    });
    expect(evidence(dossier).at(-1)?.exempt).toBe(true);
    const unknown = {
      ...dossier,
      wellBeing: { ...wellBeing, temporaryMobile: 'unknown' as const },
    };
    expect(states(unknown)['kim safety.basic-safety']).toBe('not-recorded');
  });
});

describe('hazardous products in the dossier (BC49, ADR 0114)', () => {
  const people = [person('home', 'own', 'domestic')];
  const foam = {
    name: 'Foam',
    diisocyanates: 'yes',
    sheetOn: '2025-05-01',
    hasSheet: true,
  } as const;

  it('lists each product by its sheet, and says when no product is recorded', () => {
    expect(states({ ...base, products: [] })['site product-sheet']).toBe('not-recorded');
    const lines = evidence({
      ...base,
      products: [foam, { ...foam, name: 'Glue', sheetOn: null, hasSheet: false }],
    }).filter((line) => line.item === 'product-sheet');
    expect(lines.map((line) => [line.detail, line.state, line.days.length])).toEqual([
      [['Foam'], 'recorded', 1],
      [['Glue'], 'not-recorded', 0],
    ]);
    expect(Object.keys(states(base))).not.toContain('site product-sheet');
  });

  it('asks the diisocyanate training only while such a product is recorded', () => {
    const key = 'home safety.diisocyanate-training';
    expect(states({ ...base, people, products: [foam] })[key]).toBe('not-recorded');
    expect(
      states({ ...base, people, products: [{ ...foam, diisocyanates: 'unknown' }] })[key],
    ).toBeUndefined();
  });
});
