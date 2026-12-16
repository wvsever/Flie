import type { LocalDate } from '../domain/dates';
import type {
  Assignment,
  ContractRole,
  Employer,
  Engagement,
  Project,
  RecordState,
  SiteRegion,
  SiteRole,
  Worker,
  WorkerCategory,
  Worksite,
} from '../domain/sites';

export interface AssignmentView extends Assignment {
  readonly workerName: string;
}

export type EmployerPatch = {
  readonly displayName?: string;
  readonly state?: RecordState;
  readonly temporaryAgency?: boolean;
};
export type WorkerPatch = {
  readonly displayName?: string;
  readonly userId?: string | null;
  readonly active?: boolean;
};
export type ProjectPatch = {
  readonly label?: string;
  readonly contractValueExclVatCents?: number | null;
  readonly contractRole?: ContractRole | null;
  readonly subcontractingLevels?: number | null;
  readonly priorNotice?: boolean | null;
  readonly state?: RecordState;
};
export type WorksitePatch = {
  readonly label?: string;
  readonly address?: string;
  readonly timezone?: string;
  readonly projectId?: string | null;
  readonly latitude?: number | null;
  readonly longitude?: number | null;
  readonly officialAttendanceUrl?: string | null;
  readonly region?: SiteRegion | null;
  readonly country?: string;
  readonly state?: RecordState;
};

/**
 * Persistence for employers, workers, engagements, projects, worksites and
 * assignments. Updates take an expected version and return false when the
 * record changed concurrently. Every change writes an audit event in the same
 * batch. Nothing is deleted.
 */
export interface SiteStore {
  listEmployers(): Promise<Employer[]>;
  getEmployer(id: string): Promise<Employer | null>;
  createEmployer(actorId: string, employer: Employer, now: string): Promise<void>;
  updateEmployer(
    actorId: string,
    id: string,
    patch: EmployerPatch,
    version: number,
    now: string,
  ): Promise<boolean>;

  listWorkers(): Promise<Worker[]>;
  getWorker(id: string): Promise<Worker | null>;
  findWorkerByUser(userId: string): Promise<Worker | null>;
  createWorker(actorId: string, worker: Worker, engagement: Engagement, now: string): Promise<void>;
  /** Returns 'conflict' when the user is already linked to another worker. */
  updateWorker(
    actorId: string,
    id: string,
    patch: WorkerPatch,
    version: number,
    now: string,
  ): Promise<boolean | 'conflict'>;

  listEngagements(workerId?: string): Promise<Engagement[]>;
  /**
   * The given workers, all their engagements and the employers of those engagements, read by id
   * so that no list limit applies (BC4's site dossier, ADR 0031).
   */
  crewRecords(workerIds: readonly string[]): Promise<{
    readonly workers: Worker[];
    readonly engagements: Engagement[];
    readonly employers: Employer[];
  }>;
  getEngagement(id: string): Promise<Engagement | null>;
  createEngagement(actorId: string, engagement: Engagement, now: string): Promise<void>;
  endEngagement(
    actorId: string,
    id: string,
    endsOn: LocalDate,
    version: number,
    now: string,
  ): Promise<boolean>;
  /** Records an engagement's posting status (BC4, ADR 0031); false on a stale version. */
  setEngagementPosting(
    actorId: string,
    id: string,
    posting: { readonly status: string; readonly note: string | null },
    version: number,
    now: string,
  ): Promise<boolean>;
  /** Manual or not (BC29, ADR 0050 amendment); false when the stored version no longer matches. */
  setEngagementCategory(
    actorId: string,
    id: string,
    category: WorkerCategory,
    version: number,
    now: string,
  ): Promise<boolean>;

  listProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | null>;
  createProject(actorId: string, project: Project, now: string): Promise<void>;
  updateProject(
    actorId: string,
    id: string,
    patch: ProjectPatch,
    version: number,
    now: string,
  ): Promise<boolean>;

  /** All worksites, or only those with the given ids. */
  listWorksites(ids?: readonly string[]): Promise<Worksite[]>;
  getWorksite(id: string): Promise<Worksite | null>;
  createWorksite(actorId: string, worksite: Worksite, now: string): Promise<void>;
  updateWorksite(
    actorId: string,
    id: string,
    patch: WorksitePatch,
    version: number,
    now: string,
  ): Promise<boolean>;

  listAssignmentsForWorksite(worksiteId: string): Promise<AssignmentView[]>;
  listAssignmentsForWorker(workerId: string): Promise<Assignment[]>;
  getAssignment(id: string): Promise<Assignment | null>;
  createAssignment(actorId: string, assignment: Assignment, now: string): Promise<void>;
  endAssignment(
    actorId: string,
    id: string,
    endsOn: LocalDate,
    version: number,
    now: string,
  ): Promise<boolean>;

  /**
   * Assignments that cover the date, of active workers with an engagement covering it, with the
   * worker's name; only the given worker's when one is named (ADR 0025 fourth amendment).
   */
  listAssignmentsOn(date: LocalDate, workerId?: string): Promise<AssignmentView[]>;

  /** Worksites where the member's worker has an assignment with the given role on the date. */
  worksiteIdsForUser(userId: string, date: LocalDate, role?: SiteRole): Promise<string[]>;
}
