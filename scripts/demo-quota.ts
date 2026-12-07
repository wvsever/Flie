/** Account-wide UTC-day analytics guard for optional demo work. No Cloudflare writes. */
import { appendFileSync } from 'node:fs';

interface MetricRow {
  sum: { requests?: number; rowsRead?: number; rowsWritten?: number };
  dimensions?: { actionType?: string };
}

interface Analytics {
  data?: {
    viewer?: {
      accounts?: {
        workersInvocationsAdaptive: MetricRow[];
        d1AnalyticsAdaptiveGroups: MetricRow[];
        kvOperationsAdaptiveGroups: MetricRow[];
      }[];
    };
  };
  errors?: unknown[];
}

const query = `query DemoBudget($account: string!, $day: Date!, $start: string!, $end: string!) {
  viewer {
    accounts(filter: { accountTag: $account }) {
      workersInvocationsAdaptive(limit: 10000, filter: { datetime_geq: $start, datetime_leq: $end }) {
        sum { requests }
      }
      d1AnalyticsAdaptiveGroups(limit: 10000, filter: { date_geq: $day, date_leq: $day }) {
        sum { rowsRead rowsWritten }
      }
      kvOperationsAdaptiveGroups(limit: 10000, filter: { date_geq: $day, date_leq: $day }) {
        sum { requests }
        dimensions { actionType }
      }
    }
  }
}`;

function total(rows: MetricRow[], key: keyof MetricRow['sum']): number {
  if (!Array.isArray(rows) || rows.length >= 10000) throw new Error('Incomplete analytics');
  return rows.reduce((sum, row) => {
    const value = row.sum[key];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0)
      throw new Error('Invalid analytics');
    return sum + value;
  }, 0);
}

async function measure(): Promise<boolean> {
  const account = process.env['CLOUDFLARE_ACCOUNT_ID'];
  const token = process.env['CLOUDFLARE_ANALYTICS_TOKEN'] || process.env['CLOUDFLARE_API_TOKEN'];
  if (!account || !token) throw new Error('Analytics credentials unavailable');
  const end = new Date().toISOString();
  const day = end.slice(0, 10);
  const response = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables: { account, day, start: `${day}T00:00:00Z`, end } }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('Analytics unavailable');
  const result = (await response.json()) as Analytics;
  const rows = result.data?.viewer?.accounts?.[0];
  if (!rows || result.errors?.length) throw new Error('Analytics unavailable');
  const kv = rows.kvOperationsAdaptiveGroups;
  if (!Array.isArray(kv) || kv.length >= 10000) throw new Error('Incomplete KV analytics');
  const usage = {
    requests: total(rows.workersInvocationsAdaptive, 'requests'),
    rowsRead: total(rows.d1AnalyticsAdaptiveGroups, 'rowsRead'),
    rowsWritten: total(rows.d1AnalyticsAdaptiveGroups, 'rowsWritten'),
    kvReads: total(kv.filter((row) => row.dimensions?.actionType === 'read'), 'requests'),
    // Conservatively count all non-read operations towards the write threshold.
    kvWrites: total(kv.filter((row) => row.dimensions?.actionType !== 'read'), 'requests'),
  };
  console.log('UTC-day account usage:', JSON.stringify(usage));
  return (
    usage.requests < 10000 &&
    usage.rowsRead < 500000 &&
    usage.rowsWritten < 20000 &&
    usage.kvReads < 10000 &&
    usage.kvWrites < 200
  );
}

let allowRefresh = false;
let allowSmoke = true;
try {
  allowRefresh = await measure();
  allowSmoke = allowRefresh;
  if (!allowRefresh) console.warn('::warning::Demo budget threshold reached; skipping optional work.');
} catch {
  // Analytics can lag or require a separate read-only token. Never reset data blind.
  // The essential smoke test is small and bounded; health/deployment remain independent.
  console.warn('::warning::Cloudflare analytics unavailable; skipping data refresh, allowing bounded smoke only.');
}
const output = process.env['GITHUB_OUTPUT'];
if (output) appendFileSync(output, `refresh=${String(allowRefresh)}\nsmoke=${String(allowSmoke)}\n`);
