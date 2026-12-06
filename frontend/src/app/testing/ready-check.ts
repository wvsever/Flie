/** Synthetic answers for the ready-to-start check's tests (BC11); no real people or sites. */
import type {
  ComplianceEvaluation,
  ComplianceOverview,
  DossierDocument,
  PostingStatus,
  SiteCompliance,
  Worker,
  Worksite,
} from '../api/models';
import type { PlannedShift, ReadyCheckAnswer } from '../pages/ready-check-rules';

export const DAY = '2026-12-04';

export const worker = (
  id: string,
  name: string,
  posting: PostingStatus,
  over: Partial<Worker> = {},
): Worker => ({
  id,
  displayName: name,
  userId: null,
  active: true,
  erased: false,
  version: 1,
  engagements: [
    {
      id: `g-${id}`,
      workerId: id,
      employerId: 'e1',
      startsOn: '2026-01-01',
      endsOn: null,
      postingStatus: posting,
      postingNote: null,
      version: 1,
    },
  ],
  ...over,
});

export const document = (over: Partial<DossierDocument>): DossierDocument => ({
  id: crypto.randomUUID(),
  workerId: null,
  employerId: null,
  kind: 'a1',
  label: null,
  reference: null,
  issuingCountry: null,
  validFrom: '2026-01-01',
  validUntil: null,
  note: null,
  checkedOn: null,
  checkedBy: null,
  withdrawnOn: null,
  version: 1,
  ...over,
});

export const worksite = (id: string, label: string, over: Partial<Worksite> = {}): Worksite => ({
  id,
  projectId: null,
  label,
  address: 'Example Street 1, 1000 Example City',
  timezone: 'Europe/Brussels',
  latitude: null,
  longitude: null,
  officialAttendanceUrl: null,
  region: 'flanders',
  country: 'BE',
  state: 'active',
  version: 1,
  ...over,
});

export const evaluation = (over: Partial<ComplianceEvaluation>): ComplianceEvaluation => ({
  obligation: 'attendance-ciaw',
  ruleVersion: 1,
  party: 'company',
  state: 'not-applicable',
  reason: 'below-threshold',
  nextAction: null,
  ...over,
});

export const site = (
  worksiteId: string,
  label: string,
  declarationId: string | null,
  evaluations: readonly ComplianceEvaluation[] = [],
): SiteCompliance => ({
  worksiteId,
  worksiteLabel: label,
  projectId: null,
  projectLabel: null,
  inputs: {
    declarationId,
    declarationVersion: declarationId === null ? null : 1,
    activity: declarationId === null ? null : 'construction',
    amountExclVatCents: null,
    subcontractingLevels: null,
    ciaoStartDate: null,
  },
  evaluations,
  people: [],
  kept: [],
});

export const compliance = (sites: readonly SiteCompliance[]): ComplianceOverview => ({
  date: DAY,
  evaluatedAt: `${DAY}T06:00:00Z`,
  rules: [],
  sites,
  contractValueShown: true,
});

export const shift = (
  workerId: string,
  workerName: string,
  worksiteId: string,
  worksiteLabel: string,
  date = DAY,
): PlannedShift => ({ workerId, workerName, worksiteId, worksiteLabel, date });

/** An answer of `GET /ready-check`, as the server would scope it. */
export const readyAnswer = (over: Partial<ReadyCheckAnswer> = {}): ReadyCheckAnswer => ({
  date: DAY,
  plan: 'draft',
  unpublished: false,
  shifts: [],
  workers: [],
  documents: [],
  worksites: [],
  permits: [],
  safety: { qualifications: [], requirements: [] },
  ...over,
});
