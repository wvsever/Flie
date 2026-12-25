import { TestBed } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { shiftDays } from '../shared/today';
import { recoveryYearOf } from '../shared/working-time';
import { RecoveryWorksheet } from './recovery-worksheet';
import {
  aboveAverage,
  countedUntil,
  firstRecorded,
  parseHours,
  recordedMs,
  restLeft,
  weeksBetween,
} from './recovery-worksheet-rules';

// BC22, ADR 0182: a worksheet beside the recovery year; synthetic data.
const H = 3_600_000;
const week = (monday: string, hours: number[], workerId = 'an') => ({
  monday,
  rows: [{ workerId, workerName: 'An (demo)', dailyMs: hours.map((h) => h * H) }],
});

describe('the sums of the worksheet', () => {
  it('reads hours as people type them, and nothing else', () => {
    expect(['12', '12,5', '12.5', ' 12:30 ', '0'].map(parseHours)).toEqual([
      12 * H,
      12.5 * H,
      12.5 * H,
      12.5 * H,
      0,
    ]);
    expect(['', '-1', '12:60', 'x', '1,234', '12345'].map(parseHours)).toEqual(
      Array.from({ length: 6 }, () => null),
    );
  });

  it('takes 8 hours off per full rest day, and never goes below nothing', () => {
    expect(restLeft(30 * H, 5 * H, 1)).toEqual({ leftMs: 17 * H, days: 2, remainderMs: H });
    expect(restLeft(10 * H, 0, 2)).toEqual({ leftMs: 0, days: 0, remainderMs: 0 });
  });

  it('counts to the last complete Sunday, or to the end of a period that is over', () => {
    // 24 December 2026 is a Thursday.
    expect(countedUntil('2026-04-01', '2027-03-31', '2026-12-24')).toBe('2026-12-20');
    expect(countedUntil('2026-04-01', '2027-03-31', '2026-12-27')).toBe('2026-12-20');
    expect(countedUntil('2026-04-01', '2027-03-31', '2026-12-28')).toBe('2026-12-27');
    expect(countedUntil('2026-12-22', '2027-03-31', '2026-12-24')).toBeNull();
    expect(countedUntil('2026-04-01', '2027-03-31', '2027-05-01')).toBe('2027-03-31');
  });

  it('adds up one worker’s days between the dates only', () => {
    const weeks = [
      week('2026-03-30', [8, 8, 8, 8, 8, 0, 0]),
      week('2026-04-06', [9, 0, 0, 0, 0, 0, 0]),
      week('2026-04-06', [5, 0, 0, 0, 0, 0, 0], 'bo'),
    ];
    expect(recordedMs(weeks, 'an', '2026-04-01', '2026-04-12')).toBe(33 * H);
    expect(firstRecorded(weeks, 'an', '2026-04-01')).toBe('2026-04-01');
    expect(firstRecorded(weeks, 'cy', '2026-04-01')).toBeNull();
  });

  it('gives the employment service’s example: 383 hours in six weeks is 143 above', () => {
    expect(weeksBetween('2026-04-06', '2026-05-17')).toBe(6);
    const input = { recordedMs: 383 * H, leftOutMs: 0, averageMs: 40 * H, weeks: 6 };
    expect(aboveAverage(input)).toBe(143 * H);
    expect(aboveAverage({ ...input, recordedMs: 200 * H, leftOutMs: 10 * H })).toBe(-50 * H);
  });
});

describe('RecoveryWorksheet', () => {
  it('starts from what Flie recorded, answers what is typed and forgets it for another worker', async () => {
    const fixture = TestBed.createComponent(RecoveryWorksheet);
    const line = { workerId: 'an', workerName: 'An (demo)', overMs: 180 * H, agreedMs: 4 * H };
    fixture.componentRef.setInput('lines', [
      { ...line, given: 2, planned: 1 },
      { ...line, workerId: 'bo', workerName: 'Bo (demo)', overMs: 0, given: 0, planned: 0 },
    ]);
    // Eighteen weeks of 50 hours from Monday 17 August.
    fixture.componentRef.setInput(
      'weeks',
      Array.from({ length: 18 }, (_, n) =>
        week(shiftDays('2026-08-17', 7 * n), [10, 10, 10, 10, 10, 0, 0]),
      ),
    );
    fixture.componentRef.setInput('period', recoveryYearOf('2026-12-24', false));
    fixture.componentRef.setInput('today', '2026-12-24');
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const type = async (name: string, value: string, event = 'input'): Promise<void> => {
      const field = root.querySelector<HTMLInputElement>(`#field-worksheet-${name}`);
      if (field === null) throw new Error(`no ${name}`);
      field.value = value;
      field.dispatchEvent(new Event(event));
      await settle(fixture);
    };
    const text = (selector: string): string =>
      (root.querySelector(selector)?.textContent ?? '').replace(/\s+/g, ' ').trim();
    expect(root.querySelector('[data-rest-left]')).toBeNull();

    await type('worker', 'an', 'change');
    expect(text('[data-rest-left]')).toContain('180:00. That is 22 full days of 8 hours and 4:00');
    await type('no-rest', '4');
    await type('days', '2');
    expect(text('[data-rest-left]')).toContain('160:00. That is 20 full days');
    await type('above', 'many');
    expect(text('[data-rest-left]')).toContain('Fill in every field');

    // From 1 April the empty weeks before August pull the figure down; the hint says why.
    expect(text('#field-worksheet-start-hint')).toContain('17 Aug 2026');
    expect(text('[data-limit]')).toContain('not above the average');
    await type('start', '2026-08-17');
    expect(text('[data-recorded]')).toContain('900:00');
    expect(text('[data-limit]')).toContain('On 20 Dec 2026: 180:00 above the average');
    expect(root.querySelector('[data-reached]')).not.toBeNull();
    await type('leftOut', '100');
    expect(text('[data-limit]')).toContain('80:00 above the average');
    expect(root.querySelector('[data-reached]')).toBeNull();
    await type('absent', '16');
    expect(text('[data-strict]')).toContain('96:00 above the average');

    await type('worker', 'bo', 'change');
    expect(root.querySelector<HTMLInputElement>('#field-worksheet-leftOut')?.value).toBe('0');
    expect(root.querySelector<HTMLInputElement>('#field-worksheet-above')?.value).toBe('0:00');
    fixture.destroy();
  });
});
