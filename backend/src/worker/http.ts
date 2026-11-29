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

export interface Problem {
  readonly status: number;
  readonly title: string;
  readonly type?: string;
  readonly detail?: string;
}

export function problemResponse(
  problem: Problem,
  requestId: string,
  extraHeaders: Readonly<Record<string, string>> = {},
): Response {
  const body = {
    type: problem.type ?? 'about:blank',
    title: problem.title,
    status: problem.status,
    ...(problem.detail === undefined ? {} : { detail: problem.detail }),
    requestId,
  };
  const response = jsonResponse(body, problem.status, requestId, extraHeaders);
  response.headers.set('content-type', 'application/problem+json; charset=utf-8');
  return response;
}
