import type { ObjectStore, PutObjectOptions, StoredObject } from '../../application/ports';

export class R2ObjectStore implements ObjectStore {
  constructor(private readonly bucket: R2Bucket) {}

  async put(
    key: string,
    body: ArrayBuffer | Uint8Array | string,
    options: PutObjectOptions,
  ): Promise<void> {
    await this.bucket.put(key, body, { httpMetadata: { contentType: options.contentType } });
  }

  async get(key: string): Promise<StoredObject | null> {
    const object = await this.bucket.get(key);
    if (object === null) {
      return null;
    }
    return {
      key: object.key,
      size: object.size,
      contentType: object.httpMetadata?.contentType,
      body: object.body as ReadableStream<Uint8Array>,
    };
  }

  async delete(key: string): Promise<void> {
    await this.bucket.delete(key);
  }
}
