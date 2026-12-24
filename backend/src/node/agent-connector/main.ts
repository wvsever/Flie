/**
 * The program that connects a company's own AI agent to Flie (ADR 0071, step 3), over standard
 * input and output. Built into one file by `npm run build:agent -w backend`; see
 * docs/agent-connector.md.
 *
 * FLIE_URL is the address of the company's Flie, FLIE_AGENT_KEY the key from Settings, Agents.
 */
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { FlieApi, readSettings, SettingsError } from './flie-api';
import { createConnector } from '../../agent-mcp/tools';

try {
  const api = new FlieApi(readSettings(process.env));
  serveStdio(() => createConnector(api), {
    // Standard output carries the protocol, so everything else goes to standard error.
    onerror: () => {
      console.error('flie-agent: a message could not be read or answered.');
    },
  });
} catch (error) {
  console.error(
    `flie-agent: ${error instanceof SettingsError ? error.message : 'could not start.'}`,
  );
  process.exitCode = 1;
}
