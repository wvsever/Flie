/**
 * The public demo's company (ADR 0016, amended): a snapshot of the realistic demo company
 * that `node scripts/demo-data.ts --snapshot` builds through the app, replayed on any later
 * day with every date moved forward by whole weeks.
 *
 * The snapshot is SQL text. Its first line records the day it was built, the company time
 * zone, every table it covers and every calendar day a timestamp falls on. Its statements are
 * `INSERT … SELECT … FROM (VALUES …)` whose expressions move dates themselves: date columns by
 * `{{DAYS}}` days, timestamps by a per-day number of seconds looked up in a small table the
 * reset creates and drops in the same batch. The per-day lookup keeps local clock times the
 * same across a summer-time change. The work happens in the database, so the Worker only
 * splits text and computes about seventy offsets, which fits a free plan's CPU time.
 *
 * Revisions are counts of records, not timestamps, so approvals stay valid when moved.
 * This module has no imports, so the deployment script can use it from Node too.
 */

export const SNAPSHOT_SEPARATOR = '\n--;;\n';
export const SHIFT_TABLE = 'demo_shift';
const MARKER = '-- flie-demo-snapshot ';
const DAY_MS = 86_400_000;

export interface SnapshotHeader {
  /** The day the snapshot was built, in the company time zone. */
  readonly reference: string;
  readonly timezone: string;
  readonly tables: readonly string[];
  /** Every calendar day (UTC) a timestamp in the snapshot falls on. */
  readonly dates: readonly string[];
}

export interface Snapshot {
  readonly header: SnapshotHeader;
  readonly statements: readonly string[];
}

export function parseSnapshot(text: string): Snapshot {
  const [first = '', ...rest] = text.split(SNAPSHOT_SEPARATOR);
  const newline = first.indexOf('\n');
  const headerLine = newline === -1 ? first : first.slice(0, newline);
  if (!headerLine.startsWith(MARKER)) throw new Error('not a demo snapshot');
  const fields = new Map(
    headerLine
      .slice(MARKER.length)
      .split(' ')
      .map((pair) => {
        const at = pair.indexOf('=');
        return [pair.slice(0, at), pair.slice(at + 1)] as const;
      }),
  );
  const list = (name: string): string[] => (fields.get(name) ?? '').split(',').filter(Boolean);
  const header: SnapshotHeader = {
    reference: fields.get('reference') ?? '',
    timezone: fields.get('timezone') ?? 'UTC',
    tables: list('tables'),
    dates: list('dates'),
  };
  const firstStatement = newline === -1 ? '' : first.slice(newline + 1).trim();
  const statements = [firstStatement, ...rest].map((s) => s.trim()).filter((s) => s !== '');
  return { header, statements };
}

/**
 * Zones that follow the EU summer-time rule, with their standard offset in minutes. Computing
 * the rule directly avoids loading time-zone data on a cold start, which can cost more CPU
 * than a free plan's cron run has. Other zones use Intl.
 */
const EU_ZONES: Readonly<Record<string, number>> = {
  'Europe/Brussels': 60,
  'Europe/Amsterdam': 60,
  'Europe/Luxembourg': 60,
  'Europe/Paris': 60,
  'Europe/Berlin': 60,
};

function lastSundayUtc(year: number, month: number): number {
  const lastDay = new Date(Date.UTC(year, month + 1, 0));
  return Date.UTC(year, month, lastDay.getUTCDate() - lastDay.getUTCDay(), 1);
}

/** The EU rule: summer time from 01:00 UTC on the last Sunday of March to that of October. */
function euOffsetMinutes(ms: number, standard: number): number {
  const year = new Date(ms).getUTCFullYear();
  const summer = ms >= lastSundayUtc(year, 2) && ms < lastSundayUtc(year, 9);
  return standard + (summer ? 60 : 0);
}

/** Creating a formatter costs far more than using one, so keep one per time zone. */
const formats = new Map<string, Intl.DateTimeFormat>();

export function localParts(ms: number, timezone: string): { date: string; minutes: number } {
  const standard = EU_ZONES[timezone];
  if (standard !== undefined) {
    const local = new Date(ms + euOffsetMinutes(ms, standard) * 60_000);
    return {
      date: local.toISOString().slice(0, 10),
      minutes: local.getUTCHours() * 60 + local.getUTCMinutes(),
    };
  }
  let format = formats.get(timezone);
  if (format === undefined) {
    format = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    formats.set(timezone, format);
  }
  const p = Object.fromEntries(format.formatToParts(ms).map((x) => [x.type, x.value]));
  return {
    date: `${p['year'] ?? ''}-${p['month'] ?? ''}-${p['day'] ?? ''}`,
    minutes: Number(p['hour']) * 60 + Number(p['minute']),
  };
}

const utcMidnight = (date: string): number => Date.parse(`${date}T00:00:00Z`);
const addDays = (date: string, days: number): string =>
  new Date(utcMidnight(date) + days * DAY_MS).toISOString().slice(0, 10);

/** The zone's offset from UTC at noon UTC on a day, in seconds. */
function offsetSeconds(date: string, timezone: string): number {
  const noon = utcMidnight(date) + 12 * 3_600_000;
  const local = localParts(noon, timezone);
  const asUtc = utcMidnight(local.date) + local.minutes * 60_000;
  return Math.round((asUtc - noon) / 1000);
}

/**
 * Whole weeks from the reference to today, rounded down: weekdays stay weekdays, and nothing
 * the snapshot recorded before its reference day lands after today.
 */
export function shiftDays(reference: string, today: string): number {
  const days = Math.round((utcMidnight(today) - utcMidnight(reference)) / DAY_MS);
  return Math.floor(days / 7) * 7;
}

/** The statements that load the snapshot moved to the week of `nowMs`, in order. */
export function snapshotStatements(text: string, nowMs: number): string[] {
  const { header, statements } = parseSnapshot(text);
  const today = localParts(nowMs, header.timezone).date;
  const days = shiftDays(header.reference, today);
  const shiftRows = header.dates.map((date) => {
    const target = addDays(date, days);
    // Keep the local clock time: correct by the difference in offset between the two days.
    const seconds =
      days * 86_400 + offsetSeconds(date, header.timezone) - offsetSeconds(target, header.timezone);
    return `('${date}', '${seconds >= 0 ? '+' : ''}${String(seconds)} seconds')`;
  });
  const dayModifier = `${days >= 0 ? '+' : ''}${String(days)}`;
  return [
    `DROP TABLE IF EXISTS ${SHIFT_TABLE}`,
    `CREATE TABLE ${SHIFT_TABLE} (d TEXT PRIMARY KEY, m TEXT NOT NULL)`,
    ...(shiftRows.length > 0
      ? [`INSERT INTO ${SHIFT_TABLE} (d, m) VALUES ${shiftRows.join(', ')}`]
      : []),
    ...statements.map((statement) => statement.replaceAll('{{DAYS}}', dayModifier)),
    `DROP TABLE ${SHIFT_TABLE}`,
  ];
}
