/**
 * Small key-value storage on the device, backed by IndexedDB. Browser storage
 * is not a vault: it keeps drafts and caches for convenience and offline use,
 * scoped by account, and is cleared on sign-out.
 */
export interface DeviceStore {
  /** False when the browser refused storage (private mode, policy, quota). */
  readonly persistent: boolean;
  get<T>(key: string): Promise<T | undefined>;
  set(key: string, value: unknown): Promise<void>;
  delete(key: string): Promise<void>;
  /** Keys starting with a prefix, in key order. */
  keys(prefix: string): Promise<string[]>;
}

/** In-memory fallback, also used by unit tests. Lost when the page closes. */
export class MemoryDeviceStore implements DeviceStore {
  readonly persistent: boolean;
  private readonly data = new Map<string, unknown>();

  constructor(persistent = false) {
    this.persistent = persistent;
  }

  get<T>(key: string): Promise<T | undefined> {
    return Promise.resolve(structuredClone(this.data.get(key)) as T | undefined);
  }

  set(key: string, value: unknown): Promise<void> {
    this.data.set(key, structuredClone(value));
    return Promise.resolve();
  }

  delete(key: string): Promise<void> {
    this.data.delete(key);
    return Promise.resolve();
  }

  keys(prefix: string): Promise<string[]> {
    return Promise.resolve([...this.data.keys()].filter((key) => key.startsWith(prefix)).sort());
  }
}

const DB_NAME = 'flie';
const STORE = 'device';

function request<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => {
      resolve(req.result);
    };
    req.onerror = () => {
      reject(req.error ?? new Error('IndexedDB request failed'));
    };
  });
}

export class IndexedDbDeviceStore implements DeviceStore {
  readonly persistent = true;

  private constructor(private readonly db: IDBDatabase) {}

  static async open(): Promise<IndexedDbDeviceStore> {
    const open = indexedDB.open(DB_NAME, 1);
    open.onupgradeneeded = () => {
      open.result.createObjectStore(STORE);
    };
    return new IndexedDbDeviceStore(await request(open));
  }

  private store(mode: IDBTransactionMode): IDBObjectStore {
    return this.db.transaction(STORE, mode).objectStore(STORE);
  }

  async get<T>(key: string): Promise<T | undefined> {
    return (await request(this.store('readonly').get(key))) as T | undefined;
  }

  async set(key: string, value: unknown): Promise<void> {
    await request(this.store('readwrite').put(value, key));
  }

  async delete(key: string): Promise<void> {
    await request(this.store('readwrite').delete(key));
  }

  async keys(prefix: string): Promise<string[]> {
    const range = IDBKeyRange.bound(prefix, `${prefix}￿`);
    const keys = await request(this.store('readonly').getAllKeys(range));
    return keys.map(String).sort();
  }
}

/** Opens IndexedDB, or falls back to memory and reports that nothing survives a restart. */
export async function openDeviceStore(): Promise<DeviceStore> {
  try {
    if (typeof indexedDB === 'undefined') return new MemoryDeviceStore();
    return await IndexedDbDeviceStore.open();
  } catch {
    return new MemoryDeviceStore();
  }
}
