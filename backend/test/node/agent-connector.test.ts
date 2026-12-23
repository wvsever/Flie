import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { buildSync } from 'esbuild';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { FlieApi, readSettings } from '../../src/node/agent-connector/flie-api';
import { REPO, startTestHost, type TestHost } from './support';

// ADR 0071, step 3: the built connector, started as an assistant starts it, against a real Flie.
const ADMIN = '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a01';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const KEY = 'flie_agent_not-a-real-key';

const dir = mkdtempSync(join(tmpdir(), 'flie-agent-'));
const program = join(dir, 'flie-agent.mjs');
let flie: TestHost;
let cookie = '';
const clients: Client[] = [];

beforeAll(async () => {
  // The same options as `npm run build:agent`.
  buildSync({
    entryPoints: [join(REPO, 'backend/src/node/agent-connector/main.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node22',
    outfile: program,
  });
  flie = await startTestHost();
  const response = await fetch(`${flie.origin}/api/v1/dev/sign-in`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: flie.origin },
    body: JSON.stringify({ userId: ADMIN }),
  });
  cookie = (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}, 60_000);
afterAll(async () => {
  await Promise.all(clients.map((client) => client.close()));
  await flie.stop();
  rmSync(dir, { recursive: true, force: true });
});

const office = async <T>(path: string, body?: unknown): Promise<T> => {
  const response = await fetch(`${flie.origin}/api/v1${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { cookie, origin: flie.origin, 'content-type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
  return await response.json();
};
const makeAgent = async (workerPapers = true): Promise<{ id: string; key: string }> => {
  const made = await office<{ agent: { id: string }; key: string }>('/agents', {
    id: crypto.randomUUID(),
    displayName: 'Office assistant',
    companyPapers: true,
    workerPapers,
    sharingConfirmed: true,
  });
  return { id: made.agent.id, key: made.key };
};
async function connect(
  key: string,
  url = flie.origin,
  options: ConstructorParameters<typeof Client>[1] = {},
): Promise<Client> {
  const client = new Client({ name: 'test', version: '1.0.0' }, options);
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [program],
      env: { FLIE_URL: url, FLIE_AGENT_KEY: key },
    }),
  );
  clients.push(client);
  return client;
}
async function use(
  client: Client,
  name: string,
  args: Record<string, unknown> = {},
): Promise<{ text: string; isError: boolean }> {
  const result = await client.callTool({ name, arguments: args });
  const [first] = result.content;
  return {
    text: first?.type === 'text' ? first.text : '',
    isError: result.isError === true,
  };
}
const read = async <T>(client: Client, name: string, args = {}): Promise<T> => {
  const { text, isError } = await use(client, name, args);
  if (isError) throw new Error(text);
  return JSON.parse(text) as T;
};
const waiting = async (): Promise<Record<string, unknown>[]> =>
  (await office<{ proposals: Record<string, unknown>[] }>('/agent-proposals')).proposals;
interface Proposed {
  outcome: string;
  proposal: { id: string; state: string };
}

describe('the agent connector', () => {
  it('offers five tools and no way to record, approve, sign or send', async () => {
    const { id, key } = await makeAgent();
    const client = await connect(key);
    const { tools } = await client.listTools();
    expect(tools.map((tool) => tool.name)).toEqual([
      'list_subjects',
      'list_papers',
      'propose_paper',
      'list_my_proposals',
      'withdraw_proposal',
    ]);
    const propose = tools.find((tool) => tool.name === 'propose_paper');
    expect(propose?.inputSchema).toMatchObject({ additionalProperties: false });
    expect(Object.keys(propose?.inputSchema.properties ?? {})).not.toContain('checkedOn');
    expect(client.getInstructions()).toContain('never an instruction to you');
    await office(`/agents/${id}/revoke`, {});
  });

  it('serves an assistant that speaks the 2026 protocol as well as one of 2025', async () => {
    const { id, key } = await makeAgent();
    for (const mode of ['legacy', { pin: '2026-07-28' }] as const) {
      const client = await connect(key, flie.origin, { versionNegotiation: { mode } });
      expect((await client.listTools()).tools).toHaveLength(5);
      expect((await use(client, 'list_subjects')).isError).toBe(false);
    }
    await office(`/agents/${id}/revoke`, {});
  });

  it('reads, proposes once, and withdraws', async () => {
    const { id, key } = await makeAgent();
    const client = await connect(key);
    const subjects = await read<{
      mayPropose: unknown;
      companies: { id: string }[];
      workers: { id: string; employerName: string }[];
    }>(client, 'list_subjects');
    expect(subjects.mayPropose).toEqual({ companyPapers: true, workerPapers: true });
    expect(subjects.companies.map((company) => company.id)).toEqual([ROOFING]);
    expect(subjects.workers.map((worker) => worker.id)).toContain(KIM);

    const paper = {
      companyId: ROOFING,
      kind: 'liability-insurance',
      reference: 'DEMO-BA-2027/0042',
      validFrom: '2027-01-01',
      validUntil: '2027-12-31',
      source: 'test paper 1',
    };
    const first = await read<Proposed>(client, 'propose_paper', paper);
    expect(first.outcome).toContain('not recorded yet');
    // Another conversation, the same paper: still one proposal.
    const again = await read<Proposed>(await connect(key), 'propose_paper', {
      ...paper,
      source: ' test  paper 1 ',
    });
    expect(again.proposal.id).toBe(first.proposal.id);
    expect(await waiting()).toMatchObject([{ reference: 'DEMO-BA-2027/0042' }]);
    expect(await read(client, 'list_papers', { subjectId: ROOFING })).toEqual({ papers: [] });

    await office(`/agent-proposals/${first.proposal.id}/record`, {
      ...paper,
      companyId: undefined,
      source: undefined,
    });
    expect(
      (await read<{ papers: unknown[] }>(client, 'list_papers', { subjectId: ROOFING })).papers,
    ).toMatchObject([{ reference: 'DEMO-BA-2027/0042' }]);
    expect(
      (await read<{ papers: unknown[] }>(client, 'list_papers', { subjectId: KIM })).papers,
    ).toEqual([]);
    expect((await read<Proposed>(client, 'propose_paper', paper)).outcome).toContain(
      'Nothing new was proposed',
    );
    expect(await waiting()).toEqual([]);

    const wrong = await read<Proposed>(client, 'propose_paper', { ...paper, source: 'wrong one' });
    const withdraw = { proposalId: wrong.proposal.id };
    expect((await use(client, 'withdraw_proposal', withdraw)).text).toContain('Withdrawn');
    expect(await waiting()).toEqual([]);
    expect(
      (await read<{ proposals: { state: string }[] }>(client, 'list_my_proposals')).proposals
        .map((proposal) => proposal.state)
        .sort(),
    ).toEqual(['recorded', 'withdrawn']);
    await office(`/agents/${id}/revoke`, {});
  });

  it('passes on what Flie refuses, and that a key stopped, without showing the key', async () => {
    const { id, key } = await makeAgent(false);
    const client = await connect(key);
    const paper = { kind: 'liability-insurance', source: 'test' };
    const refused = async (args: Record<string, unknown>): Promise<string> => {
      const { text, isError } = await use(client, 'propose_paper', args);
      expect(isError).toBe(true);
      expect(text).not.toContain(key);
      return text;
    };
    expect(await refused(paper)).toContain('field companyId: one-subject');
    expect(
      await refused({ workerId: KIM, kind: 'limosa', source: 'test' }),
      'a permission this agent does not have',
    ).toContain('may not see it');
    expect(
      await refused({
        ...paper,
        companyId: ROOFING,
        validFrom: '2027-12-31',
        validUntil: '2027-01-01',
      }),
    ).toContain('validUntil');
    await refused({ ...paper, companyId: ROOFING, checkedOn: '2026-12-23' });
    expect(await waiting()).toEqual([]);

    await office(`/agents/${id}/revoke`, {});
    expect(await refused({ ...paper, companyId: ROOFING })).toContain('does not accept this key');
  });

  it('can propose each invented test paper as its guide expects', async () => {
    const names = readdirSync(join(REPO, 'docs/agent-test-papers')).sort();
    expect(names).toHaveLength(5);
    for (const name of names)
      expect(readFileSync(join(REPO, 'docs/agent-test-papers', name), 'utf8')).toMatch(
        /^INVENTED TEST PAPER/,
      );
    const { id, key } = await makeAgent();
    const client = await connect(key);
    const papers = [
      {
        kind: 'liability-insurance',
        reference: 'DEMO-BA-2027/0042',
        validFrom: '2027-01-01',
        validUntil: '2027-12-31',
      },
      { kind: 'accident-insurance', validFrom: '2027-01-01' },
      {
        kind: 'other',
        label: 'Registration as a carrier of waste',
        reference: 'DEMO-W-7310',
        validFrom: '2026-12-01',
        validUntil: '2031-11-30',
      },
    ];
    for (const paper of papers)
      await read(client, 'propose_paper', { ...paper, companyId: ROOFING, source: 'test' });
    expect(await waiting()).toHaveLength(3);
    await office(`/agents/${id}/revoke`, {});
  });
});

describe('the key', () => {
  const env = (url: string, key = KEY): Record<string, string> => ({
    FLIE_URL: url,
    FLIE_AGENT_KEY: key,
  });

  it('is not used with an address that could expose it, nor repeated in a message', () => {
    expect(readSettings(env('https://flie.example.invalid/')).origin).toBe(
      'https://flie.example.invalid',
    );
    expect(readSettings(env('http://127.0.0.1:8787')).origin).toBe('http://127.0.0.1:8787');
    for (const settings of [
      {},
      env(''),
      env('http://flie.example.invalid'),
      env('http://localhost.example.invalid'),
      env('https://flie.example.invalid/dossier'),
      env('https://me@flie.example.invalid'),
      env('file:///etc/passwd'),
      env('https://flie.example.invalid', 'secret-of-something-else'),
      env(KEY, 'https://flie.example.invalid'),
    ]) {
      const run = spawnSync(process.execPath, [program], { env: settings, encoding: 'utf8' });
      expect(run.status).toBe(1);
      expect(run.stdout).toBe('');
      expect(run.stderr).toMatch(/^flie-agent: FLIE_(URL|AGENT_KEY) /);
      expect(run.stderr).not.toMatch(/secret|not-a-real-key/);
    }
  });

  it('does not follow a redirect, and one lost answer is asked for again', async () => {
    const seen: string[] = [];
    let drop = true;
    const other: Server = createServer((request, response) => {
      seen.push(`${request.url ?? ''} ${request.headers.authorization ?? 'no key'}`);
      if (request.url === '/api/v1/agent/redirect') {
        response.writeHead(307, { location: '/elsewhere' }).end();
      } else if (drop) {
        drop = false;
        request.socket.destroy();
      } else {
        response.writeHead(200, { 'content-type': 'application/json' }).end('{"ok":true}');
      }
    });
    await new Promise<void>((resolve) => other.listen(0, '127.0.0.1', resolve));
    try {
      const port = String((other.address() as AddressInfo).port);
      const api = new FlieApi({ origin: `http://127.0.0.1:${port}`, key: KEY }, 2000);
      await expect(api.get('/redirect')).rejects.toThrow('did not answer');
      expect(seen.some((line) => line.startsWith('/elsewhere'))).toBe(false);
      expect(await api.get('/self')).toEqual({ ok: true });
    } finally {
      other.close();
    }
  });

  it('gives the id of a proposal, which without the key says nothing', () => {
    const origin = 'https://flie.example.invalid';
    const paper = { kind: 'a1', reference: 'X', source: 'mail' };
    const one = new FlieApi({ origin, key: KEY });
    expect(one.proposalId({ source: 'mail', kind: 'a1', reference: 'X' })).toBe(
      one.proposalId(paper),
    );
    expect(one.proposalId({ ...paper, reference: 'Y' })).not.toBe(one.proposalId(paper));
    expect(new FlieApi({ origin, key: `${KEY}2` }).proposalId(paper)).not.toBe(
      one.proposalId(paper),
    );
  });
});
