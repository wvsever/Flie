/** Read-only demo Worker CPU quantiles; independent of the quota decision. */
interface CpuRow {
  sum: { requests: number; errors: number };
  quantiles: { cpuTimeP50: number; cpuTimeP99: number };
}

interface CpuAnalytics {
  data?: { viewer?: { accounts?: { workersInvocationsAdaptive: CpuRow[] }[] } };
  errors?: unknown[];
}

const query = `query DemoCpu($account: string!, $start: Time!, $end: Time!) {
  viewer {
    accounts(filter: { accountTag: $account }) {
      workersInvocationsAdaptive(
        limit: 1
        filter: { scriptName: "flie-demo", datetime_geq: $start, datetime_leq: $end }
      ) {
        sum { requests errors }
        quantiles { cpuTimeP50 cpuTimeP99 }
      }
    }
  }
}`;

try {
  const account = process.env['CLOUDFLARE_ACCOUNT_ID'];
  const token = process.env['CLOUDFLARE_ANALYTICS_TOKEN'] || process.env['CLOUDFLARE_API_TOKEN'];
  if (!account || !token) throw new Error('Missing analytics credentials');
  const end = new Date();
  const start = new Date(end.getTime() - 24 * 60 * 60 * 1000);
  const response = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      query,
      variables: { account, start: start.toISOString(), end: end.toISOString() },
    }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error('Analytics unavailable');
  const result = (await response.json()) as CpuAnalytics;
  const row = result.data?.viewer?.accounts?.[0]?.workersInvocationsAdaptive[0];
  if (result.errors?.length || !row || row.sum.requests === 0) {
    throw new Error('No CPU samples available');
  }
  const { requests, errors } = row.sum;
  const { cpuTimeP50, cpuTimeP99 } = row.quantiles;
  if (![requests, errors, cpuTimeP50, cpuTimeP99].every((n) => Number.isFinite(n) && n >= 0)) {
    throw new Error('Invalid CPU samples');
  }
  console.log(
    'Demo Worker CPU (rolling 24h):',
    JSON.stringify({
      requests,
      errors,
      cpuP50Microseconds: cpuTimeP50,
      cpuP99Microseconds: cpuTimeP99,
    }),
  );
} catch {
  console.warn('::warning::Demo CPU analytics unavailable; quota guard is unchanged.');
}

export {};
