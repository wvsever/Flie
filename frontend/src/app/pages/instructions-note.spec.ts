import type { CrewEmployers, Employer } from '../api/models';
import { instructionProjects, instructionsNote, plannedInstructions } from './instructions-note';

// BC26, ADR 0047 amendment of 7 December 2026: the art. 31 note, worked out in the browser.
const member = (employerName: string, kind: 'own' | 'agency' | 'other') => ({
  employerId: `e-${employerName}`,
  employerName,
  ownCompany: kind === 'own',
  temporaryAgency: kind === 'agency',
});

const read = (crew: CrewEmployers['crew'], instructionsClauseRecorded = false): CrewEmployers => ({
  date: '2026-06-01',
  crew,
  instructionsClauseRecorded,
});

describe('the instructions note on a crew message', () => {
  it('counts another company’s workers and names each employer once', () => {
    expect(
      instructionsNote(
        read([
          member('Example Plastering', 'other'),
          member('Flie Demo', 'own'),
          member('Example Plastering', 'other'),
          member('Example Electrics', 'other'),
        ]),
      ),
    ).toEqual({ workers: 3, employers: ['Example Plastering', 'Example Electrics'] });
  });

  it('says nothing for own or agency workers, once the clause is recorded, or unread', () => {
    expect(
      instructionsNote(read([member('Flie Demo', 'own'), member('Example Agency', 'agency')])),
    ).toBeNull();
    expect(instructionsNote(read([member('Example Plastering', 'other')], true))).toBeNull();
    expect(instructionsNote(read([]))).toBeNull();
    expect(instructionsNote(null)).toBeNull();
  });
});

// BC26, ADR 0047 amendment of 23 December 2026: the same note for the office's week plan.
describe('the instructions note on the plan', () => {
  const employer = (id: string, ownCompany = false, temporaryAgency = false): Employer => ({
    id,
    displayName: `${id} (demo)`,
    ownCompany,
    temporaryAgency,
    state: 'active',
    version: 1,
  });
  const EMPLOYERS = [employer('own', true), employer('agency', false, true), employer('plaster')];
  const worker = (id: string, employerId: string) => ({
    id,
    engagements: [
      {
        id: `e-${id}`,
        workerId: id,
        employerId,
        startsOn: '2026-01-01',
        endsOn: null,
        postingStatus: 'domestic' as const,
        postingNote: null,
        version: 1,
      },
    ],
  });
  const WORKERS = [
    worker('ana', 'plaster'),
    worker('ben', 'plaster'),
    worker('cas', 'own'),
    worker('dia', 'agency'),
  ];
  const SITES = [
    { id: 'mill', projectId: 'p-mill' },
    { id: 'loose', projectId: null },
  ];
  const shift = (workerId: string, date: string, worksiteId = 'mill') => ({
    workerId,
    workerName: workerId,
    worksiteId,
    worksiteLabel: worksiteId,
    date,
  });
  const WEEK = [
    shift('ana', '2026-12-08'),
    shift('ana', '2026-12-10'),
    shift('ben', '2026-12-09'),
    shift('cas', '2026-12-07'),
    shift('dia', '2026-12-07'),
  ];
  const party = (id: string, parentId: string | null, clause = false) => ({
    id,
    parentId,
    ownCompany: id === 'own',
    instructionsClause: clause,
  });
  const find = (chain: ReturnType<typeof party>[] | null, shifts = WEEK) =>
    plannedInstructions(
      shifts,
      WORKERS,
      EMPLOYERS,
      SITES,
      new Map(chain === null ? [] : [['p-mill', chain]]),
    );

  it('groups another company’s workers per site and employer, not own or agency workers', () => {
    expect(find([party('client', null), party('own', 'client'), party('sub', 'own')])).toEqual([
      {
        key: 'mill|plaster',
        worksiteLabel: 'mill',
        employerName: 'plaster (demo)',
        workers: 2,
        from: '2026-12-08',
        to: '2026-12-10',
      },
    ]);
    expect(instructionProjects(WEEK, WORKERS, EMPLOYERS, SITES)).toEqual(['p-mill']);
  });

  it('is silent with a clause on the company’s own contract or with a chain not read', () => {
    expect(find([party('own', 'client', true)])).toEqual([]);
    expect(find([party('own', 'client'), party('sub', 'own', true)])).toEqual([]);
    expect(find(null)).toEqual([]);
    // A clause between two other companies says nothing about this one.
    expect(find([party('own', 'client'), party('x', 'sub', true)])).toHaveLength(1);
    expect(find([party('sub', 'client', true)])).toHaveLength(1);
  });

  it('shows a site without a project, which can hold no clause', () => {
    expect(find(null, [shift('ana', '2026-12-08', 'loose')])).toHaveLength(1);
    expect(
      instructionProjects([shift('ana', '2026-12-08', 'loose')], WORKERS, EMPLOYERS, SITES),
    ).toEqual([]);
  });
});
