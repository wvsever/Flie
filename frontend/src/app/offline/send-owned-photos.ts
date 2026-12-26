import type { PhotoQueue } from './photo-queue';

/**
 * Uploads the waiting photos of these records. `retry` when one got no answer or was asked to
 * wait; a refused photo stays on the phone, with its reason, until somebody removes it.
 */
export async function sendOwnedPhotos(
  queue: PhotoQueue,
  owners: ReadonlySet<string>,
): Promise<'sent' | 'retry' | 'none'> {
  let sent = false;
  for (const item of queue.mine()) {
    if (item.owner === undefined || item.state !== 'waiting' || !owners.has(item.owner)) continue;
    if (await queue.upload(item.id)) sent = true;
    else if (queue.mine().some(({ id, state }) => id === item.id && state === 'waiting'))
      return 'retry';
  }
  return sent ? 'sent' : 'none';
}
