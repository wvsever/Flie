import type { ObjectStore, PutObjectOptions, StoredObject } from '../../application/ports';

/**
 * Photo objects in Workers KV, for a public demo on the free plan without a payment method
 * (ADR 0016). KV holds values up to 25 MiB, far above the 2 MiB photo limit. Only the demo
 * company's generated photos are written, by the deployment tooling; a demo refuses uploads.
 * The content type is kept as metadata; the photo record in D1 stays the source of truth.
 */
export class KvObjectStore implements ObjectStore {
  constructor(private readonly kv: KVNamespace) {}

  async put(
    key: string,
    body: ArrayBuffer | Uint8Array | string,
    options: PutObjectOptions,
  ): Promise<void> {
    await this.kv.put(key, body, { metadata: { contentType: options.contentType } });
  }

  async get(key: string): Promise<StoredObject | null> {
    const { value, metadata } = await this.kv.getWithMetadata<{ contentType?: string }>(
      key,
      'arrayBuffer',
    );
    if (value === null) return null;
    return {
      key,
      size: value.byteLength,
      contentType: metadata?.contentType,
      body: new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(new Uint8Array(value));
          controller.close();
        },
      }),
    };
  }

  async delete(key: string): Promise<void> {
    await this.kv.delete(key);
  }
}
