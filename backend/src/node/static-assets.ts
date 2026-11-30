/**
 * Serves the built Angular app the way the Worker's static assets do in wrangler.jsonc
 * (REL2, ADR 0022): files from one directory, the app's index.html for any other path
 * (single-page-application fallback), and the response headers from its `_headers` file,
 * which carries the Content-Security-Policy and other security headers.
 *
 * It implements only the `fetch` of the Worker's ASSETS binding. The `_headers` subset it reads
 * is the one Flie's file uses: a path or a pattern with `*`, then indented `Name: value` lines.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';

const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

interface HeaderRule {
  readonly pattern: RegExp;
  readonly headers: readonly (readonly [string, string])[];
}

export function parseHeadersFile(text: string): HeaderRule[] {
  const rules: { pattern: RegExp; headers: [string, string][] }[] = [];
  for (const line of text.split('\n')) {
    if (line.trim() === '' || line.trimStart().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      const escaped = line
        .trim()
        .split('*')
        .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
        .join('.*');
      rules.push({ pattern: new RegExp(`^${escaped}$`), headers: [] });
      continue;
    }
    const separator = line.indexOf(':');
    const rule = rules.at(-1);
    if (separator > 0 && rule !== undefined)
      rule.headers.push([line.slice(0, separator).trim(), line.slice(separator + 1).trim()]);
  }
  return rules;
}

export class StaticAssets {
  readonly #root: string;
  readonly #rules: readonly HeaderRule[];

  constructor(directory: string) {
    this.#root = resolve(directory);
    const headersFile = join(this.#root, '_headers');
    this.#rules = existsSync(headersFile)
      ? parseHeadersFile(readFileSync(headersFile, 'utf8'))
      : [];
  }

  /** A file inside the root for this URL path, or null; never a dotfile or `_headers`. */
  #file(pathname: string): string | null {
    let decoded: string;
    try {
      decoded = decodeURIComponent(pathname);
    } catch {
      return null;
    }
    if (decoded.includes('\0') || decoded.split('/').some((part) => part.startsWith('.')))
      return null;
    if (decoded === '/_headers') return null;
    const candidate = resolve(this.#root, `.${decoded}`);
    if (candidate !== this.#root && !candidate.startsWith(this.#root + sep)) return null;
    const file =
      existsSync(candidate) && statSync(candidate).isDirectory()
        ? join(candidate, 'index.html')
        : candidate;
    return existsSync(file) && statSync(file).isFile() ? file : null;
  }

  fetch(input: Request | string | URL): Promise<Response> {
    const request = input instanceof Request ? input : new Request(input);
    if (request.method !== 'GET' && request.method !== 'HEAD')
      return Promise.resolve(new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } }));
    const pathname = new URL(request.url).pathname;
    const file = this.#file(pathname) ?? this.#file('/index.html');
    if (file === null) return Promise.resolve(new Response('Not Found', { status: 404 }));
    const headers = new Headers({
      'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
    });
    for (const rule of this.#rules)
      if (rule.pattern.test(pathname))
        for (const [name, value] of rule.headers) headers.set(name, value);
    const body = request.method === 'HEAD' ? null : readFileSync(file);
    return Promise.resolve(new Response(body, { status: 200, headers }));
  }

  asBinding(): Fetcher {
    return this as unknown as Fetcher;
  }
}
