import type { PhotoSealer } from '../../application/sealed-photos';
import type { Env } from '../env';
import { RecordCipher } from './record-cipher';

/** What a sealed photo is bound to, beside its id. */
const SCOPE = 'inspection_visit_photos.object';

/** The installation's photo sealer (ADR 0159), or null without a key: then no photo is stored. */
export async function photoSealer(env: Pick<Env, 'OFFICIAL_ID_KEY'>): Promise<PhotoSealer | null> {
  const cipher = await RecordCipher.fromSecret(env.OFFICIAL_ID_KEY);
  return cipher === null
    ? null
    : {
        seal: (photoId, bytes) => cipher.sealFile(SCOPE, photoId, bytes),
        open: async (photoId, sealed) => (await cipher.openFile(SCOPE, photoId, sealed)) ?? null,
      };
}
