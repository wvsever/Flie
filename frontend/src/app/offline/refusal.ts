import { ApiError } from '../api/api';

/** The outbox keeps a refusal's reason, or `http-<status>` when the server gave none. */
export function refusalError(reason: string | null): ApiError {
  const status = /^http-(\d{3})$/.exec(reason ?? '')?.[1];
  return status === undefined
    ? new ApiError(409, reason, null)
    : new ApiError(Number(status), null, null);
}
