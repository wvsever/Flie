import type { MessageKey } from '../i18n/messages';
import { resizeForUpload } from './photo-resize';

/** 5 MiB, the most the server takes for a document. */
export const DOCUMENT_MAX_BYTES = 5 * 1024 * 1024;
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/** A PDF as it is, and a photo made smaller only when Flie would refuse it; or why not. */
export async function preparedDocument(file: File): Promise<Blob | MessageKey> {
  const keep = file.type === 'application/pdf' || PHOTO_TYPES.includes(file.type);
  if (file.size === 0) return 'products.refused.size';
  if (keep && file.size <= DOCUMENT_MAX_BYTES) return file;
  if (file.type === 'application/pdf') return 'products.refused.size';
  if (!file.type.startsWith('image/')) return 'documents.wrongType';
  try {
    return await resizeForUpload(file, 3200);
  } catch {
    return 'photos.unreadable';
  }
}
