import { describe, expect, it } from 'vitest';
import { covers, isActiveOn, isLocalDate, localDateIn, overlaps } from '../../src/domain/dates';
import {
  checkEnd,
  checkNewAssignment,
  checkNewEngagement,
  isEffectiveOn,
  isSelectable,
  validCoordinates,
  type Assignment,
  type Employer,
  type Engagement,
  type Project,
  type Worker,
  type Worksite,
} from '../../src/domain/sites';

describe('local dates', () => {
  it.each(['2026-02-28', '2028-02-29', '2026-12-31'])('accepts %s', (date) => {
    expect(isLocalDate(date)).toBe(true);
  });

  it.each(['2026-02-29', '2026-13-01', '2026-1-01', '26-01-01', '2026-01-01T00:00', 20260101])(
    'rejects %j',
    (date) => {
      expect(isLocalDate(date)).toBe(false);
    },
  );

  it('takes the calendar date in the company time zone, not UTC', () => {
    // 23:30 UTC on 31 March 2027 is already 1 April in Brussels (summer time).
    expect(localDateIn(new Date('2027-03-31T23:30:00Z'), 'Europe/Brussels')).toBe('2027-04-01');
    expect(localDateIn(new Date('2027-03-31T23:30:00Z'), 'UTC')).toBe('2027-03-31');
    // Winter: 22:59 UTC on 31 December is still 31 December in Brussels.
    expect(localDateIn(new Date('2026-12-31T22:59:00Z'), 'Europe/Brussels')).toBe('2026-12-31');
  });

  it('treats ranges as inclusive with open ends', () => {
    const range = { startsOn: '2026-03-01', endsOn: '2026-03-31' };
    expect(isActiveOn(range, '2026-03-01')).toBe(true);
    expect(isActiveOn(range, '2026-03-31')).toBe(true);
    expect(isActiveOn(range, '2026-04-01')).toBe(false);
    expect(isActiveOn({ startsOn: '2026-03-01', endsOn: null }, '2099-01-01')).toBe(true);
  });

  it('detects overlaps and containment, including a shared last day', () => {
    const march = { startsOn: '2026-03-01', endsOn: '2026-03-31' };
    expect(overlaps(march, { startsOn: '2026-03-31', endsOn: null })).toBe(true);
    expect(overlaps(march, { startsOn: '2026-04-01', endsOn: null })).toBe(false);
    expect(covers({ startsOn: '2026-01-01', endsOn: null }, march)).toBe(true);
    expect(covers(march, { startsOn: '2026-03-15', endsOn: null })).toBe(false);
  });
});

const worker: Worker = {
  id: 'w',
  displayName: 'Robin',
  userId: null,
  active: true,
  erased: false,
  version: 1,
};
const site: Worksite = {
  id: 's',
  projectId: 'p',
  label: 'Site',
  address: '',
  timezone: 'Europe/Brussels',
  latitude: null,
  longitude: null,
  officialAttendanceUrl: null,
  region: null,
  country: 'BE',
  state: 'active',
  version: 1,
};
const project: Project = {
  id: 'p',
  label: 'Project',
  contractValueExclVatCents: null,
  contractRole: null,
  subcontractingLevels: null,
  priorNotice: null,
  state: 'active',
  version: 1,
};
const engagement: Engagement = {
  id: 'e',
  workerId: 'w',
  employerId: 'x',
  startsOn: '2026-01-01',
  endsOn: null,
  version: 1,
};
const employer: Employer = {
  id: 'x',
  displayName: 'Employer',
  ownCompany: false,
  temporaryAgency: false,
  state: 'active',
  version: 1,
};
const range = { startsOn: '2026-03-01', endsOn: null };

function assign(overrides: Partial<Parameters<typeof checkNewAssignment>[0]> = {}) {
  return checkNewAssignment({
    range,
    worker,
    worksite: site,
    project,
    engagements: [engagement],
    existing: [],
    ...overrides,
  });
}

describe('new assignments', () => {
  it('accepts an engaged, active worker on an active site', () => {
    expect(assign()).toBeNull();
  });

  it.each([
    ['invalid-range', { range: { startsOn: '2026-03-02', endsOn: '2026-03-01' } }],
    ['worker-inactive', { worker: { ...worker, active: false } }],
    ['site-archived', { worksite: { ...site, state: 'archived' as const } }],
    ['project-archived', { project: { ...project, state: 'archived' as const } }],
    ['no-engagement', { engagements: [] }],
    ['no-engagement', { engagements: [{ ...engagement, endsOn: '2026-06-30' }] }],
  ])('refuses with %s', (reason, overrides) => {
    expect(assign(overrides)).toBe(reason);
  });

  it('refuses an overlapping assignment to the same site but allows another site', () => {
    const existing: Assignment = {
      id: 'a',
      workerId: 'w',
      worksiteId: 's',
      siteRole: 'crew',
      startsOn: '2026-02-01',
      endsOn: null,
      version: 1,
    };
    expect(assign({ existing: [existing] })).toBe('overlapping-assignment');
    expect(assign({ existing: [{ ...existing, worksiteId: 'other' }] })).toBeNull();
    expect(assign({ existing: [{ ...existing, endsOn: '2026-02-28' }] })).toBeNull();
  });
});

describe('engagements and ending', () => {
  it('allows one engagement per day and refuses archived employers', () => {
    expect(checkNewEngagement(range, employer, [engagement])).toBe('overlapping-engagement');
    expect(
      checkNewEngagement(range, employer, [{ ...engagement, endsOn: '2026-02-28' }]),
    ).toBeNull();
    expect(checkNewEngagement(range, { ...employer, state: 'archived' }, [])).toBe(
      'employer-archived',
    );
  });

  it('only moves an end date earlier and never before the start', () => {
    expect(checkEnd({ startsOn: '2026-01-01', endsOn: null }, '2026-02-01')).toBeNull();
    expect(checkEnd({ startsOn: '2026-01-01', endsOn: '2026-01-31' }, '2026-02-01')).toBe(
      'already-ended',
    );
    expect(checkEnd({ startsOn: '2026-01-01', endsOn: null }, '2025-12-31')).toBe(
      'end-before-start',
    );
  });

  it('makes an assignment ineffective once the engagement has ended', () => {
    const assignment: Assignment = {
      id: 'a',
      workerId: 'w',
      worksiteId: 's',
      siteRole: 'crew',
      startsOn: '2026-01-01',
      endsOn: null,
      version: 1,
    };
    expect(isEffectiveOn(assignment, '2026-05-01', worker, [engagement])).toBe(true);
    expect(
      isEffectiveOn(assignment, '2026-05-01', worker, [{ ...engagement, endsOn: '2026-04-30' }]),
    ).toBe(false);
    expect(
      isEffectiveOn(assignment, '2026-05-01', { ...worker, active: false }, [engagement]),
    ).toBe(false);
  });
});

describe('site selection and coordinates', () => {
  it('offers only active sites in active projects', () => {
    expect(isSelectable(site, project)).toBe(true);
    expect(isSelectable(site, null)).toBe(true);
    expect(isSelectable({ ...site, state: 'archived' }, project)).toBe(false);
    expect(isSelectable(site, { ...project, state: 'archived' })).toBe(false);
  });

  it('accepts both coordinates or neither, within range', () => {
    expect(validCoordinates(null, null)).toBe(true);
    expect(validCoordinates(51.05, 3.72)).toBe(true);
    expect(validCoordinates(51.05, null)).toBe(false);
    expect(validCoordinates(91, 0)).toBe(false);
    expect(validCoordinates(Number.NaN, 0)).toBe(false);
  });
});
