import { describe, expect, it } from 'vitest';
import { summarizeHealth } from '../../src/domain/health';

describe('summarizeHealth', () => {
  it('is ok when every component is ok', () => {
    expect(summarizeHealth({ database: 'ok' })).toEqual({
      status: 'ok',
      checks: { database: 'ok' },
    });
  });

  it('is unavailable when any component is unavailable', () => {
    expect(summarizeHealth({ database: 'unavailable' }).status).toBe('unavailable');
  });
});
