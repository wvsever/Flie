import type {
  AssignmentView,
  EmployerPatch,
  ProjectPatch,
  SiteStore,
  WorkerPatch,
  WorksitePatch,
} from '../../application/site-ports';
import type { LocalDate } from '../../domain/dates';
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
} from '../../domain/sites';

const MAX_LIST = 1000;

interface EmployerRow {
  id: string;
  display_name: string;
  own_company: number;
  temporary_agency: number;
  state: RecordState;
  version: number;
}
interface WorkerRow {
  id: string;
  display_name: string;
  user_id: string | null;
  active: number;
  erased_at: string | null;
  version: number;
}
interface EngagementRow {
  id: string;
  worker_id: string;
  employer_id: string;
  starts_on: string;
  ends_on: string | null;
  posting_status: 'unknown' | 'domestic' | 'posted' | 'exempt';
  posting_note: string | null;
  worker_category: WorkerCategory;
  version: number;
}
interface ProjectRow {
  id: string;
  label: string;
  contract_value_excl_vat_cents: number | null;
  contract_role: ContractRole | null;
  subcontracting_levels: number | null;
  prior_notice: number | null;
  state: RecordState;
  version: number;
}
interface WorksiteRow {
  id: string;
  project_id: string | null;
  label: string;
  address: string;
  timezone: string;
  latitude: number | null;
  longitude: number | null;
  official_attendance_url: string | null;
  region: SiteRegion | null;
  country: string;
  state: RecordState;
  version: number;
}
interface AssignmentRow {
  id: string;
  worker_id: string;
  worksite_id: string;
  site_role: SiteRole;
  starts_on: string;
  ends_on: string | null;
  version: number;
  worker_name?: string;
}

const toEmployer = (r: EmployerRow): Employer => ({
  id: r.id,
  displayName: r.display_name,
  ownCompany: r.own_company === 1,
  temporaryAgency: r.temporary_agency === 1,
  state: r.state,
  version: r.version,
});
const toWorker = (r: WorkerRow): Worker => ({
  id: r.id,
  displayName: r.display_name,
  userId: r.user_id,
  active: r.active === 1,
  erased: r.erased_at !== null,
  version: r.version,
});
const toEngagement = (r: EngagementRow): Engagement => ({
  id: r.id,
  workerId: r.worker_id,
  employerId: r.employer_id,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  postingStatus: r.posting_status,
  postingNote: r.posting_note,
  workerCategory: r.worker_category,
  version: r.version,
});
const toProject = (r: ProjectRow): Project => ({
  id: r.id,
  label: r.label,
  contractValueExclVatCents: r.contract_value_excl_vat_cents,
  contractRole: r.contract_role,
  subcontractingLevels: r.subcontracting_levels,
  priorNotice: r.prior_notice === null ? null : r.prior_notice === 1,
  state: r.state,
  version: r.version,
});
const toWorksite = (r: WorksiteRow): Worksite => ({
  id: r.id,
  projectId: r.project_id,
  label: r.label,
  address: r.address,
  timezone: r.timezone,
  latitude: r.latitude,
  longitude: r.longitude,
  officialAttendanceUrl: r.official_attendance_url,
  region: r.region,
  country: r.country,
  state: r.state,
  version: r.version,
});
const toAssignment = (r: AssignmentRow): Assignment => ({
  id: r.id,
  workerId: r.worker_id,
  worksiteId: r.worksite_id,
  siteRole: r.site_role,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  version: r.version,
});

type Table = 'employers' | 'workers' | 'engagements' | 'projects' | 'worksites' | 'assignments';

/** camelCase patch field -> snake_case column, per table. Only these columns can ever be updated. */
const COLUMNS: Readonly<Record<Table, Readonly<Record<string, string>>>> = {
  employers: { displayName: 'display_name', state: 'state', temporaryAgency: 'temporary_agency' },
  workers: { displayName: 'display_name', userId: 'user_id', active: 'active' },
  engagements: {
    endsOn: 'ends_on',
    postingStatus: 'posting_status',
    postingNote: 'posting_note',
    workerCategory: 'worker_category',
    limosaSeenOn: 'limosa_seen_on',
  },
  projects: {
    label: 'label',
    contractValueExclVatCents: 'contract_value_excl_vat_cents',
    contractRole: 'contract_role',
    subcontractingLevels: 'subcontracting_levels',
    priorNotice: 'prior_notice',
    state: 'state',
  },
  worksites: {
    label: 'label',
    address: 'address',
    timezone: 'timezone',
    projectId: 'project_id',
    latitude: 'latitude',
    longitude: 'longitude',
    officialAttendanceUrl: 'official_attendance_url',
    region: 'region',
    country: 'country',
    state: 'state',
  },
  assignments: { endsOn: 'ends_on' },
};

const RESOURCE: Readonly<Record<Table, string>> = {
  employers: 'employer',
  workers: 'worker',
  engagements: 'engagement',
  projects: 'project',
  worksites: 'worksite',
  assignments: 'assignment',
};

export class D1SiteStore implements SiteStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: string,
    table: Table,
    id: string,
    now: string,
    onlyIfChanged: boolean,
  ): D1PreparedStatement {
    const sql = `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
       SELECT ?, ?, ?, ?, ?, ?, '{}'${onlyIfChanged ? ' WHERE changes() = 1' : ''}`;
    return this.db.prepare(sql).bind(this.newId(), actorId, action, RESOURCE[table], id, now);
  }

  private async update(
    actorId: string,
    table: Table,
    id: string,
    patch: Readonly<Record<string, unknown>>,
    version: number,
    now: string,
    action = `${RESOURCE[table]}.updated`,
  ): Promise<boolean> {
    const assignments: string[] = [];
    const values: unknown[] = [];
    for (const [field, value] of Object.entries(patch)) {
      const column = COLUMNS[table][field];
      if (column === undefined || value === undefined) continue;
      assignments.push(`${column} = ?`);
      values.push(typeof value === 'boolean' ? (value ? 1 : 0) : value);
    }
    assignments.push('version = version + 1', 'updated_at = ?');
    const [result] = await this.db.batch([
      this.db
        .prepare(`UPDATE ${table} SET ${assignments.join(', ')} WHERE id = ? AND version = ?`)
        .bind(...values, now, id, version),
      this.audit(actorId, action, table, id, now, true),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  private async insert(
    actorId: string,
    table: Table,
    row: Readonly<Record<string, unknown>>,
    now: string,
  ): Promise<void> {
    const columns = [...Object.keys(row), 'created_at', 'updated_at'];
    const values = [...Object.values(row), now, now];
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`,
        )
        .bind(...values),
      this.audit(actorId, `${RESOURCE[table]}.created`, table, String(row['id']), now, false),
    ]);
  }

  private async one<T>(sql: string, ...values: unknown[]): Promise<T | null> {
    return this.db
      .prepare(sql)
      .bind(...values)
      .first<T>();
  }

  private async many<T>(sql: string, ...values: unknown[]): Promise<T[]> {
    return (
      await this.db
        .prepare(sql)
        .bind(...values)
        .all<T>()
    ).results;
  }

  // Employers
  async listEmployers(): Promise<Employer[]> {
    return (
      await this.many<EmployerRow>(
        'SELECT * FROM employers ORDER BY own_company DESC, display_name COLLATE NOCASE LIMIT ?',
        MAX_LIST,
      )
    ).map(toEmployer);
  }
  async getEmployer(id: string): Promise<Employer | null> {
    const row = await this.one<EmployerRow>('SELECT * FROM employers WHERE id = ?', id);
    return row === null ? null : toEmployer(row);
  }
  createEmployer(actorId: string, e: Employer, now: string): Promise<void> {
    return this.insert(
      actorId,
      'employers',
      {
        id: e.id,
        display_name: e.displayName,
        own_company: e.ownCompany ? 1 : 0,
        temporary_agency: e.temporaryAgency ? 1 : 0,
        state: e.state,
      },
      now,
    );
  }
  updateEmployer(
    actorId: string,
    id: string,
    patch: EmployerPatch,
    version: number,
    now: string,
  ): Promise<boolean> {
    return this.update(actorId, 'employers', id, patch, version, now);
  }

  // Workers
  async listWorkers(): Promise<Worker[]> {
    return (
      await this.many<WorkerRow>(
        'SELECT * FROM workers ORDER BY active DESC, display_name COLLATE NOCASE LIMIT ?',
        MAX_LIST,
      )
    ).map(toWorker);
  }
  async getWorker(id: string): Promise<Worker | null> {
    const row = await this.one<WorkerRow>('SELECT * FROM workers WHERE id = ?', id);
    return row === null ? null : toWorker(row);
  }
  async findWorkerByUser(userId: string): Promise<Worker | null> {
    const row = await this.one<WorkerRow>('SELECT * FROM workers WHERE user_id = ?', userId);
    return row === null ? null : toWorker(row);
  }
  async createWorker(actorId: string, w: Worker, e: Engagement, now: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          'INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
        )
        .bind(w.id, w.displayName, w.userId, w.active ? 1 : 0, now, now),
      this.db
        .prepare(
          'INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        )
        .bind(e.id, e.workerId, e.employerId, e.startsOn, e.endsOn, now, now),
      this.audit(actorId, 'worker.created', 'workers', w.id, now, false),
    ]);
  }
  async updateWorker(
    actorId: string,
    id: string,
    patch: WorkerPatch,
    version: number,
    now: string,
  ): Promise<boolean | 'conflict'> {
    try {
      return await this.update(actorId, 'workers', id, patch, version, now);
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|FOREIGN KEY/.test(error.message)) return 'conflict';
      throw error;
    }
  }

  // Engagements
  async listEngagements(workerId?: string): Promise<Engagement[]> {
    const rows =
      workerId === undefined
        ? await this.many<EngagementRow>(
            'SELECT * FROM engagements ORDER BY starts_on LIMIT ?',
            MAX_LIST * 4,
          )
        : await this.many<EngagementRow>(
            'SELECT * FROM engagements WHERE worker_id = ? ORDER BY starts_on',
            workerId,
          );
    return rows.map(toEngagement);
  }
  async crewRecords(workerIds: readonly string[]): Promise<{
    workers: Worker[];
    engagements: Engagement[];
    employers: Employer[];
  }> {
    if (workerIds.length === 0) return { workers: [], engagements: [], employers: [] };
    const ids = JSON.stringify(workerIds);
    const [workers, engagements, employers] = await Promise.all([
      this.many<WorkerRow>(
        'SELECT * FROM workers WHERE id IN (SELECT value FROM json_each(?))',
        ids,
      ),
      this.many<EngagementRow>(
        'SELECT * FROM engagements WHERE worker_id IN (SELECT value FROM json_each(?)) ORDER BY starts_on',
        ids,
      ),
      this.many<EmployerRow>(
        `SELECT * FROM employers WHERE id IN
           (SELECT employer_id FROM engagements WHERE worker_id IN (SELECT value FROM json_each(?)))`,
        ids,
      ),
    ]);
    return {
      workers: workers.map(toWorker),
      engagements: engagements.map(toEngagement),
      employers: employers.map(toEmployer),
    };
  }
  async getEngagement(id: string): Promise<Engagement | null> {
    const row = await this.one<EngagementRow>('SELECT * FROM engagements WHERE id = ?', id);
    return row === null ? null : toEngagement(row);
  }
  createEngagement(actorId: string, e: Engagement, now: string): Promise<void> {
    return this.insert(
      actorId,
      'engagements',
      {
        id: e.id,
        worker_id: e.workerId,
        employer_id: e.employerId,
        starts_on: e.startsOn,
        ends_on: e.endsOn,
      },
      now,
    );
  }
  endEngagement(
    actorId: string,
    id: string,
    endsOn: LocalDate,
    version: number,
    now: string,
  ): Promise<boolean> {
    return this.update(actorId, 'engagements', id, { endsOn }, version, now);
  }
  setEngagementPosting(
    actorId: string,
    id: string,
    posting: { readonly status: string; readonly note: string | null },
    version: number,
    now: string,
  ): Promise<boolean> {
    return this.update(
      actorId,
      'engagements',
      id,
      {
        postingStatus: posting.status,
        postingNote: posting.note,
        // The day a Limosa receipt was seen belongs to a posting (ADR 0031 amendment).
        ...(posting.status === 'posted' ? {} : { limosaSeenOn: null }),
      },
      version,
      now,
    );
  }

  setEngagementCategory(
    actorId: string,
    id: string,
    category: WorkerCategory,
    version: number,
    now: string,
  ): Promise<boolean> {
    // Its own audit action (BC29, ADR 0050 amendment), without the value, as the posting status.
    return this.update(
      actorId,
      'engagements',
      id,
      { workerCategory: category },
      version,
      now,
      'engagement.worker-category.set',
    );
  }

  // Projects
  async listProjects(): Promise<Project[]> {
    return (
      await this.many<ProjectRow>(
        "SELECT * FROM projects ORDER BY state = 'archived', label COLLATE NOCASE LIMIT ?",
        MAX_LIST,
      )
    ).map(toProject);
  }
  async getProject(id: string): Promise<Project | null> {
    const row = await this.one<ProjectRow>('SELECT * FROM projects WHERE id = ?', id);
    return row === null ? null : toProject(row);
  }
  createProject(actorId: string, p: Project, now: string): Promise<void> {
    return this.insert(
      actorId,
      'projects',
      {
        id: p.id,
        label: p.label,
        contract_value_excl_vat_cents: p.contractValueExclVatCents,
        contract_role: p.contractRole,
        subcontracting_levels: p.subcontractingLevels,
        prior_notice: p.priorNotice === null ? null : p.priorNotice ? 1 : 0,
        state: p.state,
      },
      now,
    );
  }
  updateProject(
    actorId: string,
    id: string,
    patch: ProjectPatch,
    version: number,
    now: string,
  ): Promise<boolean> {
    return this.update(actorId, 'projects', id, patch, version, now);
  }

  // Worksites
  async listWorksites(ids?: readonly string[]): Promise<Worksite[]> {
    if (ids === undefined) {
      return (
        await this.many<WorksiteRow>(
          "SELECT * FROM worksites ORDER BY state = 'archived', label COLLATE NOCASE LIMIT ?",
          MAX_LIST,
        )
      ).map(toWorksite);
    }
    if (ids.length === 0) return [];
    // Bound parameters only; the id list is capped well below D1's parameter limit.
    const capped = ids.slice(0, 90);
    const rows = await this.many<WorksiteRow>(
      `SELECT * FROM worksites WHERE id IN (${capped.map(() => '?').join(', ')}) ORDER BY label COLLATE NOCASE`,
      ...capped,
    );
    return rows.map(toWorksite);
  }
  async getWorksite(id: string): Promise<Worksite | null> {
    const row = await this.one<WorksiteRow>('SELECT * FROM worksites WHERE id = ?', id);
    return row === null ? null : toWorksite(row);
  }
  createWorksite(actorId: string, w: Worksite, now: string): Promise<void> {
    return this.insert(
      actorId,
      'worksites',
      {
        id: w.id,
        project_id: w.projectId,
        label: w.label,
        address: w.address,
        timezone: w.timezone,
        latitude: w.latitude,
        longitude: w.longitude,
        official_attendance_url: w.officialAttendanceUrl,
        region: w.region,
        country: w.country,
        state: w.state,
      },
      now,
    );
  }
  updateWorksite(
    actorId: string,
    id: string,
    patch: WorksitePatch,
    version: number,
    now: string,
  ): Promise<boolean> {
    return this.update(actorId, 'worksites', id, patch, version, now);
  }

  // Assignments
  async listAssignmentsForWorksite(worksiteId: string): Promise<AssignmentView[]> {
    const rows = await this.many<AssignmentRow & { worker_name: string }>(
      `SELECT a.*, w.display_name AS worker_name FROM assignments a JOIN workers w ON w.id = a.worker_id
       WHERE a.worksite_id = ? ORDER BY a.ends_on IS NOT NULL, a.site_role DESC, w.display_name COLLATE NOCASE LIMIT ?`,
      worksiteId,
      MAX_LIST,
    );
    return rows.map((row) => ({ ...toAssignment(row), workerName: row.worker_name }));
  }
  async listAssignmentsForWorker(workerId: string): Promise<Assignment[]> {
    return (
      await this.many<AssignmentRow>(
        'SELECT * FROM assignments WHERE worker_id = ? ORDER BY starts_on LIMIT ?',
        workerId,
        MAX_LIST,
      )
    ).map(toAssignment);
  }
  async getAssignment(id: string): Promise<Assignment | null> {
    const row = await this.one<AssignmentRow>('SELECT * FROM assignments WHERE id = ?', id);
    return row === null ? null : toAssignment(row);
  }
  createAssignment(actorId: string, a: Assignment, now: string): Promise<void> {
    return this.insert(
      actorId,
      'assignments',
      {
        id: a.id,
        worker_id: a.workerId,
        worksite_id: a.worksiteId,
        site_role: a.siteRole,
        starts_on: a.startsOn,
        ends_on: a.endsOn,
      },
      now,
    );
  }
  endAssignment(
    actorId: string,
    id: string,
    endsOn: LocalDate,
    version: number,
    now: string,
  ): Promise<boolean> {
    return this.update(actorId, 'assignments', id, { endsOn }, version, now);
  }

  async listAssignmentsOn(date: LocalDate, workerId?: string): Promise<AssignmentView[]> {
    // The same people worksiteIdsForUser counts as on a site: an active worker, engaged that day.
    const rows = await this.many<AssignmentRow & { worker_name: string }>(
      `SELECT a.*, w.display_name AS worker_name FROM assignments a
       JOIN workers w ON w.id = a.worker_id
       WHERE w.active = 1 AND (?2 IS NULL OR a.worker_id = ?2)
         AND a.starts_on <= ?1 AND (a.ends_on IS NULL OR a.ends_on >= ?1)
         AND EXISTS (SELECT 1 FROM engagements e WHERE e.worker_id = w.id
           AND e.starts_on <= ?1 AND (e.ends_on IS NULL OR e.ends_on >= ?1))
       ORDER BY a.site_role DESC, w.display_name COLLATE NOCASE, a.id LIMIT ?3`,
      date,
      workerId ?? null,
      MAX_LIST,
    );
    return rows.map((row) => ({ ...toAssignment(row), workerName: row.worker_name }));
  }

  async worksiteIdsForUser(userId: string, date: LocalDate, role?: SiteRole): Promise<string[]> {
    const rows = await this.many<{ worksite_id: string }>(
      `SELECT DISTINCT a.worksite_id FROM assignments a
       JOIN workers w ON w.id = a.worker_id
       JOIN engagements e ON e.worker_id = w.id AND e.starts_on <= ?1 AND (e.ends_on IS NULL OR e.ends_on >= ?1)
       WHERE w.user_id = ?2 AND w.active = 1
         AND a.starts_on <= ?1 AND (a.ends_on IS NULL OR a.ends_on >= ?1)
         AND (?3 IS NULL OR a.site_role = ?3)
       LIMIT 90`,
      date,
      userId,
      role ?? null,
    );
    return rows.map((row) => row.worksite_id);
  }
}
