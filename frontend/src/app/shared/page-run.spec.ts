import { TestBed } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { PageRun } from './page-run';

describe('PageRun', () => {
  it('reads once more when asked while a reading runs, so a reconnect is not missed', async () => {
    const waiting: (() => void)[] = [];
    let reads = 0;
    const run = new PageRun(TestBed.inject(I18n), () => {
      reads += 1;
      return new Promise((resolve) => waiting.push(resolve));
    });
    const first = run.refresh();
    await Promise.resolve();
    expect(reads).toBe(1);
    // The signal comes back twice while the first reading still waits for its answer.
    await run.refresh();
    await run.refresh();
    expect(reads).toBe(1);
    waiting.shift()?.();
    await vi.waitFor(() => {
      expect(reads).toBe(2);
    });
    expect(run.busy()).toBe(true);
    waiting.shift()?.();
    await first;
    expect(reads).toBe(2);
    expect(run.busy()).toBe(false);
  });

  it('does not start a second action while one runs', async () => {
    const run = new PageRun(TestBed.inject(I18n), () => Promise.resolve());
    let finish: () => void = () => undefined;
    const first = run.do(() => new Promise<void>((resolve) => (finish = resolve)));
    expect(await run.do(() => Promise.resolve())).toBe(false);
    finish();
    expect(await first).toBe(true);
  });
});
