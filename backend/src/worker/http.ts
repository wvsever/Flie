/** JSON and RFC 9457 problem responses with the headers every API reply carries. */
const API_HEADERS: Readonly<Record<string, string>> = {
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
};

export function jsonResponse(
  body: unknown,
  status: number,
  requestId: string,
  extraHeaders: Readonly<Record<string, string>> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...API_HEADERS,
      ...extraHeaders,
      'content-type': 'application/json; charset=utf-8',
      'x-request-id': requestId,
    },
  });
}

export interface ProblemDetails {
  readonly status: number;
  readonly title: string;
  readonly type?: string;
  readonly detail?: string;
  /** Extension members, e.g. a machine-readable reason or the invalid field. */
  readonly extensions?: Readonly<Record<string, string | readonly string[]>>;
}

export function problemResponse(
  problem: ProblemDetails,
  requestId: string,
  extraHeaders: Readonly<Record<string, string>> = {},
): Response {
  const body = {
    type: problem.type ?? 'about:blank',
    title: problem.title,
    status: problem.status,
    ...(problem.detail === undefined ? {} : { detail: problem.detail }),
    ...problem.extensions,
    requestId,
  };
  const response = jsonResponse(body, problem.status, requestId, extraHeaders);
  response.headers.set('content-type', 'application/problem+json; charset=utf-8');
  return response;
}

export interface Problem {
  readonly status: number;
  readonly title: string;
}

const MAX_JSON_BYTES = 16 * 1024;
/** For a whole list of lines saved in one request, such as a quotation or a claim's statement. */
export const MAX_LINES_JSON_BYTES = 256 * 1024;

export type JsonBody =
  | { readonly ok: true; readonly value: unknown }
  | { readonly ok: false; readonly response: Problem & { detail: string } };

/** Reads a small JSON request body. Rejects other media types and oversized bodies. */
export async function readJson(request: Request, maxBytes = MAX_JSON_BYTES): Promise<JsonBody> {
  const type = request.headers.get('content-type') ?? '';
  if (!type.toLowerCase().startsWith('application/json')) {
    return {
      ok: false,
      response: { status: 415, title: 'Unsupported Media Type', detail: 'Send application/json.' },
    };
  }
  const declared = Number(request.headers.get('content-length') ?? '0');
  if (declared > maxBytes) {
    return {
      ok: false,
      response: {
        status: 413,
        title: 'Content Too Large',
        detail: 'The request body is too large.',
      },
    };
  }
  const text = await request.text();
  if (text.length > maxBytes) {
    return {
      ok: false,
      response: {
        status: 413,
        title: 'Content Too Large',
        detail: 'The request body is too large.',
      },
    };
  }
  try {
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch {
    return {
      ok: false,
      response: {
        status: 400,
        title: 'Bad Request',
        detail: 'The request body is not valid JSON.',
      },
    };
  }
}
