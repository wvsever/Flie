import type { AppendResult, SiteLink, TimeStore } from '../../application/time-ports';
import type { Adjustment, EventType, TimeEvent } from '../../domain/time';

interface EventRow {
  id: string;
  worker_id: string;
  sequence: number;
  event_type: EventType;
  occurred_at: string;
  received_at: string;
  worksite_id: string | null;
  recorded_by: string;
}

interface LinkRow {
  id: string;
  event_id: string;
  worksite_id: string;
  actor_user_id: string;
  reason: string;
  created_at: string;
}

const toEvent = (r: EventRow): TimeEvent => ({
  id: r.id,
  workerId: r.worker_id,
  sequence: r.sequence,
  type: r.event_type,
  occurredAt: r.occurred_at,
  receivedAt: r.received_at,
  worksiteId: r.worksite_id,
  recordedBy: r.recorded_by,
});

const toLink = (r: LinkRow): SiteLink => ({
  id: r.id,
  eventId: r.event_id,
  worksiteId: r.worksite_id,
  actorUserId: r.actor_user_id,
  reason: r.reason,
  createdAt: r.created_at,
});

interface AdjustmentRow {
  id: string;
  worker_id: string;
  kind: 'add' | 'void';
  event_type: EventType | null;
  occurred_at: string;
  worksite_id: string | null;
  target_event_id: string | null;
  reason: string;
  actor_user_id: string;
  created_at: string;
}

const toAdjustment = (r: AdjustmentRow): Adjustment => ({
  id: r.id,
  workerId: r.worker_id,
  kind: r.kind,
  eventType: r.event_type,
  occurredAt: r.occurred_at,
  worksiteId: r.worksite_id,
  targetEventId: r.target_event_id,
  reason: r.reason,
  actorUserId: r.actor_user_id,
  createdAt: r.created_at,
});

const MAX_EVENTS = 500;

function uniqueViolation(error: unknown): string | null {
  if (!(error instanceof Error) || !error.message.includes('UNIQUE')) return null;
  return error.message;
}

export class D1TimeStore implements TimeStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async getEvent(id: string): Promise<TimeEvent | null> {
    const row = await this.db
      .prepare('SELECT * FROM time_events WHERE id = ?')
      .bind(id)
      .first<EventRow>();
    return row === null ? null : toEvent(row);
  }

  async lastEvent(workerId: string): Promise<TimeEvent | null> {
    const row = await this.db
      .prepare('SELECT * FROM time_events WHERE worker_id = ? ORDER BY sequence DESC LIMIT 1')
      .bind(workerId)
      .first<EventRow>();
    return row === null ? null : toEvent(row);
  }

  async lastStart(workerId: string): Promise<TimeEvent | null> {
    const row = await this.db
      .prepare(
        "SELECT * FROM time_events WHERE worker_id = ? AND event_type = 'start' ORDER BY sequence DESC LIMIT 1",
      )
      .bind(workerId)
      .first<EventRow>();
    return row === null ? null : toEvent(row);
  }

  async eventsSince(workerId: string, sinceIso: string): Promise<TimeEvent[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM time_events WHERE worker_id = ? AND occurred_at >= ? ORDER BY sequence LIMIT ?',
      )
      .bind(workerId, sinceIso, MAX_EVENTS)
      .all<EventRow>();
    return rows.results.map(toEvent);
  }

  async eventsBetween(workerId: string, fromIso: string, toIso: string): Promise<TimeEvent[]> {
    // Keep the newest events if the cap is reached, so the current state is never computed from a truncated tail.
    const rows = await this.db
      .prepare(
        'SELECT * FROM time_events WHERE worker_id = ? AND occurred_at >= ? AND occurred_at < ? ORDER BY sequence DESC LIMIT ?',
      )
      .bind(workerId, fromIso, toIso, MAX_EVENTS)
      .all<EventRow>();
    return rows.results.map(toEvent).reverse();
  }

  async appendEvent(e: TimeEvent): Promise<AppendResult> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            e.id,
            e.workerId,
            e.sequence,
            e.type,
            e.occurredAt,
            e.receivedAt,
            e.worksiteId,
            e.recordedBy,
          ),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, ?, 'time-event', ?, ?, '{}')`,
          )
          .bind(this.newId(), e.recordedBy, `time.${e.type}`, e.id, e.receivedAt),
      ]);
      return 'appended';
    } catch (error: unknown) {
      const message = uniqueViolation(error);
      if (message === null) throw error;
      return message.includes('time_events.id') ? 'duplicate-id' : 'sequence-taken';
    }
  }

  async adjustmentsBetween(
    workerId: string,
    fromIso: string,
    toIso: string,
  ): Promise<Adjustment[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM time_adjustments WHERE worker_id = ? AND occurred_at >= ? AND occurred_at < ? ORDER BY occurred_at LIMIT ?',
      )
      .bind(workerId, fromIso, toIso, MAX_EVENTS)
      .all<AdjustmentRow>();
    return rows.results.map(toAdjustment);
  }

  async getAdjustment(id: string): Promise<Adjustment | null> {
    const row = await this.db
      .prepare('SELECT * FROM time_adjustments WHERE id = ?')
      .bind(id)
      .first<AdjustmentRow>();
    return row === null ? null : toAdjustment(row);
  }

  async addAdjustment(a: Adjustment): Promise<'added' | 'duplicate-id' | 'already-voided'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, worksite_id, target_event_id, reason, actor_user_id, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            a.id,
            a.workerId,
            a.kind,
            a.eventType,
            a.occurredAt,
            a.worksiteId,
            a.targetEventId,
            a.reason,
            a.actorUserId,
            a.createdAt,
          ),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, ?, 'worker-time', ?, ?, json_object('reason', ?, 'occurredAt', ?))`,
          )
          .bind(
            this.newId(),
            a.actorUserId,
            `time.${a.kind === 'add' ? 'added' : 'voided'}`,
            a.workerId,
            a.createdAt,
            a.reason,
            a.occurredAt,
          ),
      ]);
      return 'added';
    } catch (error: unknown) {
      const message = uniqueViolation(error);
      if (message === null) throw error;
      return message.includes('time_adjustments.id') ? 'duplicate-id' : 'already-voided';
    }
  }

  async getSiteLink(id: string): Promise<SiteLink | null> {
    const row = await this.db
      .prepare("SELECT * FROM time_corrections WHERE id = ? AND kind = 'link-site'")
      .bind(id)
      .first<LinkRow>();
    return row === null ? null : toLink(row);
  }

  async siteLinksFor(eventIds: readonly string[]): Promise<SiteLink[]> {
    if (eventIds.length === 0) return [];
    const ids = eventIds.slice(0, 90);
    const rows = await this.db
      .prepare(
        `SELECT * FROM time_corrections WHERE kind = 'link-site' AND event_id IN (${ids.map(() => '?').join(', ')})`,
      )
      .bind(...ids)
      .all<LinkRow>();
    return rows.results.map(toLink);
  }

  async addSiteLink(link: SiteLink): Promise<'added' | 'duplicate-id' | 'already-linked'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO time_corrections (id, event_id, kind, worksite_id, actor_user_id, reason, created_at)
             VALUES (?, ?, 'link-site', ?, ?, ?, ?)`,
          )
          .bind(
            link.id,
            link.eventId,
            link.worksiteId,
            link.actorUserId,
            link.reason,
            link.createdAt,
          ),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, 'time.site-linked', 'time-event', ?, ?, json_object('worksiteId', ?))`,
          )
          .bind(this.newId(), link.actorUserId, link.eventId, link.createdAt, link.worksiteId),
      ]);
      return 'added';
    } catch (error: unknown) {
      const message = uniqueViolation(error);
      if (message === null) throw error;
      return message.includes('time_corrections.id') ? 'duplicate-id' : 'already-linked';
    }
  }
}
