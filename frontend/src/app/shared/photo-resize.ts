/** The longest side after resizing: enough to read a label or a defect, small enough for a weak signal. */
export const PHOTO_MAX_SIDE = 1600;

/**
 * Shrinks a camera photo on the device with native browser APIs, as WebP where
 * the browser can encode it and JPEG otherwise. Throws when the browser cannot
 * read the image (for example a format it does not support).
 */
export async function resizeForUpload(file: Blob, maxSide = PHOTO_MAX_SIDE): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  try {
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (context === null) throw new Error('no-canvas');
    context.drawImage(bitmap, 0, 0, width, height);
    const webp = await toBlob(canvas, 'image/webp', 0.8);
    // Browsers that cannot encode WebP silently return PNG; JPEG is smaller for photos then.
    return webp?.type === 'image/webp'
      ? webp
      : ((await toBlob(canvas, 'image/jpeg', 0.82)) ?? fail());
  } finally {
    bitmap.close();
  }
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob(resolve, type, quality);
  });
}

function fail(): never {
  throw new Error('encode-failed');
}
