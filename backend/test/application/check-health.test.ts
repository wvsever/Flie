import { describe, expect, it, vi } from 'vitest';
import { checkHealth } from '../../src/application/check-health';
import { newObjectKey } from '../../src/application/object-keys';

describe('checkHealth', () => {
  it('reports ok when the database probe succeeds', async () => {
    const report = await checkHealth({ database: { ping: () => Promise.resolve() } });
    expect(report).toEqual({ status: 'ok', checks: { database: 'ok' } });
  });

  it('reports unavailable and forwards the failure when the probe throws', async () => {
    const failure = new Error('no such table: company_settings');
    const onProbeFailure = vi.fn();
    const report = await checkHealth({
      database: { ping: () => Promise.reject(failure) },
      onProbeFailure,
    });
    expect(report).toEqual({ status: 'unavailable', checks: { database: 'unavailable' } });
    expect(onProbeFailure).toHaveBeenCalledWith('database', failure);
  });
});

describe('newObjectKey', () => {
  it('combines a safe prefix with a random identifier', () => {
    expect(newObjectKey('photos', () => '6f1c2b8e-0d8e-4b55-9a51-1f3a4c2d9e10')).toBe(
      'photos/6f1c2b8e-0d8e-4b55-9a51-1f3a4c2d9e10',
    );
  });

  it('produces distinct keys by default', () => {
    expect(newObjectKey('photos')).not.toBe(newObjectKey('photos'));
  });

  it.each(['', 'Photos', '../etc', 'a/b', 'x'.repeat(33)])('rejects the prefix %j', (prefix) => {
    expect(() => newObjectKey(prefix)).toThrow(RangeError);
  });
});
