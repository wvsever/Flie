interface MetricRow {
  sum: { requests?: number; rowsRead?: number; rowsWritten?: number };
  dimensions?: { actionType?: string };
}

export interface Analytics {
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

function total(rows: MetricRow[], key: keyof MetricRow['sum']): number {
  if (!Array.isArray(rows) || rows.length >= 10000) throw new Error('Incomplete analytics');
  return rows.reduce((sum, row) => {
    const value = row.sum[key];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
      throw new Error('Invalid analytics');
    }
    return sum + value;
  }, 0);
}

export function evaluateDemoBudget(result: Analytics): {
  usage: Record<string, number>;
  allowed: boolean;
} {
  const rows = result.data?.viewer?.accounts?.[0];
  if (!rows || result.errors?.length) throw new Error('Analytics unavailable');
  const kv = rows.kvOperationsAdaptiveGroups;
  if (!Array.isArray(kv) || kv.length >= 10000) throw new Error('Incomplete KV analytics');
  const reads = kv.filter((row) => row.dimensions?.actionType === 'read');
  const writes = kv.filter((row) => row.dimensions?.actionType !== 'read');
  const usage = {
    requests: total(rows.workersInvocationsAdaptive, 'requests'),
    rowsRead: total(rows.d1AnalyticsAdaptiveGroups, 'rowsRead'),
    rowsWritten: total(rows.d1AnalyticsAdaptiveGroups, 'rowsWritten'),
    kvReads: total(reads, 'requests'),
    // Conservatively count all non-read operations towards the write threshold.
    kvWrites: total(writes, 'requests'),
  };
  const allowed =
    usage.requests < 10000 &&
    usage.rowsRead < 500000 &&
    usage.rowsWritten < 20000 &&
    usage.kvReads < 10000 &&
    usage.kvWrites < 200;
  return { usage, allowed };
}
