/** The last segment of an RFC 9457 problem type, e.g. `badRequest`; never the problem's values. */
export function problemCode(body: unknown, status: number): string {
  const type =
    typeof body === 'object' && body !== null && 'type' in body && typeof body.type === 'string'
      ? body.type
      : '';
  const code = /[:/]([A-Za-z][A-Za-z0-9-]{0,63})$/.exec(type)?.[1];
  return code ?? `http-${String(status)}`;
}
