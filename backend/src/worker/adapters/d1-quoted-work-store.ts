import type { QuotedLine, QuotedWork, QuotedWorkStore } from '../../application/quoted-work';

interface Row extends Omit<QuotedLine, 'prevention'> {
  readonly revisionId: string;
  readonly title: string;
  readonly version: number;
  readonly acceptedAt: string;
  readonly prevention: number;
}

export class D1QuotedWorkStore implements QuotedWorkStore {
  constructor(private readonly db: D1Database) {}

  async accepted(projectId: string): Promise<QuotedWork[]> {
    // No price, cost or tax is selected, so none can leave by mistake.
    const { results } = await this.db
      .prepare(
        `SELECT r.id AS revisionId, r.title, r.number AS version, r.decided_at AS acceptedAt,
           l.kind, l.description, l.quantity_thousandths AS quantityThousandths, l.unit, l.prevention
         FROM quotations q
         JOIN quotation_revisions r ON r.id = (SELECT a.id FROM quotation_revisions a
           WHERE a.quotation_id = q.id AND a.state = 'accepted' ORDER BY a.number DESC LIMIT 1)
         JOIN quotation_lines l ON l.revision_id = r.id
         WHERE q.project_id = ?
         ORDER BY r.decided_at, r.id, l.position`,
      )
      .bind(projectId)
      .all<Row>();
    const quotations = new Map<string, QuotedWork & { lines: QuotedLine[] }>();
    for (const { revisionId, title, version, acceptedAt, prevention, ...rest } of results) {
      const line: QuotedLine = { ...rest, prevention: prevention === 1 };
      const known = quotations.get(revisionId);
      if (known === undefined)
        quotations.set(revisionId, { title, version, acceptedAt, lines: [line] });
      else known.lines.push(line);
    }
    return [...quotations.values()];
  }
}
