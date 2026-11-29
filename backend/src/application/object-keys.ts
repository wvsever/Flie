/**
 * Object keys are random and carry no personal data, so a leaked key reveals
 * nothing about the worker, site or content it belongs to.
 */
const PREFIX_PATTERN = /^[a-z][a-z0-9-]{0,31}$/;

export function newObjectKey(
  prefix: string,
  randomUuid: () => string = () => crypto.randomUUID(),
): string {
  if (!PREFIX_PATTERN.test(prefix)) {
    throw new RangeError(`Invalid object key prefix: ${prefix}`);
  }
  return `${prefix}/${randomUuid()}`;
}
