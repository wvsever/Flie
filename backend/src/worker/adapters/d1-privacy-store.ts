import type { PersonalDataExport, PrivacyStore } from '../../application/privacy-ports';

/** NULL ids never match, so a person without a login or worker record simply has empty sections. */
const NONE = '00000000-0000-0000-0000-000000000000';

/**
 * Explicit column lists with camelCase names: the export contains exactly
 * these columns, never a token hash or another person's details beyond the
 * names needed to read a record.
 */
const SECTIONS: readonly {
  readonly name: string;
  readonly sql: string;
  readonly by: 'user' | 'worker' | 'both';
}[] = [
  {
    name: 'member',
    by: 'user',
    sql: `SELECT id, display_name AS displayName, role, status, oidc_issuer AS signInIssuer,
            created_at AS createdAt, updated_at AS updatedAt, deactivated_at AS deactivatedAt
          FROM users WHERE id = ?1`,
  },
  {
    name: 'sessions',
    by: 'user',
    sql: `SELECT created_at AS createdAt, expires_at AS expiresAt, revoked_at AS revokedAt
          FROM sessions WHERE user_id = ?1 ORDER BY created_at`,
  },
  {
    name: 'worker',
    by: 'worker',
    sql: `SELECT id, display_name AS displayName, active, created_at AS createdAt, updated_at AS updatedAt
          FROM workers WHERE id = ?1`,
  },
  {
    name: 'engagements',
    by: 'worker',
    sql: `SELECT e.id, m.display_name AS employer, e.starts_on AS startsOn, e.ends_on AS endsOn
          FROM engagements e JOIN employers m ON m.id = e.employer_id WHERE e.worker_id = ?1 ORDER BY e.starts_on`,
  },
  {
    name: 'assignments',
    by: 'worker',
    sql: `SELECT a.id, s.label AS worksite, a.site_role AS siteRole, a.starts_on AS startsOn, a.ends_on AS endsOn
          FROM assignments a JOIN worksites s ON s.id = a.worksite_id WHERE a.worker_id = ?1 ORDER BY a.starts_on`,
  },
  {
    name: 'timeEvents',
    by: 'worker',
    sql: `SELECT e.id, e.sequence, e.event_type AS type, e.occurred_at AS occurredAt, e.received_at AS receivedAt,
            s.label AS worksite, e.source
          FROM time_events e LEFT JOIN worksites s ON s.id = e.worksite_id WHERE e.worker_id = ?1 ORDER BY e.sequence`,
  },
  {
    name: 'siteLinks',
    by: 'worker',
    sql: `SELECT c.id, c.event_id AS eventId, s.label AS worksite, c.reason, c.created_at AS createdAt
          FROM time_corrections c JOIN time_events e ON e.id = c.event_id LEFT JOIN worksites s ON s.id = c.worksite_id
          WHERE e.worker_id = ?1 ORDER BY c.created_at`,
  },
  {
    name: 'timeAdjustments',
    by: 'worker',
    sql: `SELECT a.id, a.kind, a.event_type AS type, a.occurred_at AS occurredAt, s.label AS worksite,
            a.target_event_id AS targetEventId, a.reason, u.display_name AS madeBy, a.created_at AS createdAt
          FROM time_adjustments a LEFT JOIN worksites s ON s.id = a.worksite_id LEFT JOIN users u ON u.id = a.actor_user_id
          WHERE a.worker_id = ?1 ORDER BY a.created_at`,
  },
  {
    name: 'timesheets',
    by: 'worker',
    sql: `SELECT week_start AS weekStart, state, revision, submitted_at AS submittedAt, approved_at AS approvedAt,
            snapshot, updated_at AS updatedAt
          FROM timesheets WHERE worker_id = ?1 ORDER BY week_start`,
  },
  {
    name: 'timesheetApprovals',
    by: 'worker',
    sql: `SELECT a.id, a.week_start AS weekStart, a.sequence, a.revision, a.snapshot, ua.display_name AS approvedBy,
            a.approved_at AS approvedAt, ur.display_name AS reopenedBy, a.reopened_at AS reopenedAt, a.reopen_reason AS reopenReason
          FROM timesheet_approvals a LEFT JOIN users ua ON ua.id = a.approved_by LEFT JOIN users ur ON ur.id = a.reopened_by
          WHERE a.worker_id = ?1 ORDER BY a.week_start, a.sequence`,
  },
  {
    name: 'workOrders',
    by: 'worker',
    sql: `SELECT o.id, s.label AS worksite, o.title, o.description, o.planned_on AS plannedOn, o.state,
            o.completion_note AS completionNote, o.created_at AS createdAt, o.updated_at AS updatedAt
          FROM work_orders o JOIN worksites s ON s.id = o.worksite_id WHERE o.assignee_worker_id = ?1 ORDER BY o.planned_on`,
  },
  {
    name: 'photos',
    by: 'user',
    sql: `SELECT id, work_order_id AS workOrderId, content_type AS contentType, size_bytes AS sizeBytes, sha256,
            state, created_at AS createdAt,
            '/api/v1/work-orders/' || work_order_id || '/photos/' || id AS download
          FROM work_order_photos WHERE uploader_user_id = ?1 ORDER BY created_at`,
  },
  {
    name: 'shifts',
    by: 'worker',
    sql: `SELECT h.id, s.label AS worksite, h.shift_date AS date, h.starts_at AS startsAt, h.ends_at AS endsAt, h.note
          FROM shifts h JOIN worksites s ON s.id = h.worksite_id WHERE h.worker_id = ?1 ORDER BY h.shift_date, h.starts_at`,
  },
  {
    name: 'absences',
    by: 'worker',
    sql: `SELECT id, absence_date AS date, starts_at AS startsAt, ends_at AS endsAt, reason
          FROM absences WHERE worker_id = ?1 ORDER BY absence_date, starts_at`,
  },
  {
    name: 'auditEvents',
    by: 'both',
    sql: `SELECT id, CASE WHEN actor_user_id = ?1 THEN 'by this person' ELSE 'about this person' END AS relation,
            action, resource_type AS resourceType, resource_id AS resourceId, occurred_at AS occurredAt
          FROM audit_events
          WHERE actor_user_id = ?1 OR resource_id IN (?1, ?2) OR resource_id LIKE ?2 || '/%'
          ORDER BY occurred_at LIMIT 10000`,
  },
];

export class D1PrivacyStore implements PrivacyStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async resolve(
    userId: string | null,
    workerId: string | null,
  ): Promise<{ userId: string | null; workerId: string | null } | null> {
    if (workerId !== null) {
      const rows = await this.db
        .prepare('SELECT id, user_id FROM workers WHERE id = ?')
        .bind(workerId)
        .all<{ id: string; user_id: string | null }>();
      const row = rows.results[0];
      return row === undefined ? null : { userId: row.user_id, workerId: row.id };
    }
    if (userId === null) return null;
    const users = await this.db.prepare('SELECT id FROM users WHERE id = ?').bind(userId).all();
    if (users.results.length === 0) return null;
    const workers = await this.db
      .prepare('SELECT id FROM workers WHERE user_id = ?')
      .bind(userId)
      .all<{ id: string }>();
    return { userId, workerId: workers.results[0]?.id ?? null };
  }

  async collect(
    userId: string | null,
    workerId: string | null,
  ): Promise<PersonalDataExport['sections']> {
    const results = await this.db.batch(
      SECTIONS.map((section) => {
        const statement = this.db.prepare(section.sql);
        // D1 wants exactly the parameters a query uses: user and worker sections use ?1, the audit section both.
        if (section.by === 'user') return statement.bind(userId ?? NONE);
        if (section.by === 'worker') return statement.bind(workerId ?? NONE);
        return statement.bind(userId ?? NONE, workerId ?? NONE);
      }),
    );
    return Object.fromEntries(
      SECTIONS.map((section, index) => [
        section.name,
        (results[index]?.results ?? []) as Record<string, unknown>[],
      ]),
    );
  }

  async recordExport(
    actorId: string,
    userId: string | null,
    workerId: string | null,
    at: string,
  ): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, 'privacy.export', 'person', ?, ?, json_object('userId', ?, 'workerId', ?))`,
      )
      .bind(this.newId(), actorId, workerId ?? userId ?? '', at, userId, workerId)
      .run();
  }
}
